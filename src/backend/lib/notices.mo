import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/notices";
import Common "../types/common";

module {
  public type State = {
    notices : Map.Map<Common.NoticeId, Types.Notice>;
    reads : Map.Map<Nat, Types.NoticeRead>;
    var nextNoticeId : Nat;
    var nextReadId : Nat;
  };

  public func initState() : State {
    {
      notices = Map.empty<Common.NoticeId, Types.Notice>();
      reads = Map.empty<Nat, Types.NoticeRead>();
      var nextNoticeId = 1;
      var nextReadId = 1;
    };
  };

  public func createNotice(state : State, req : Types.CreateNoticeRequest, postedBy : Common.UserId) : Types.Notice {
    let id = state.nextNoticeId;
    state.nextNoticeId += 1;
    let notice : Types.Notice = {
      id = id;
      title = req.title;
      content = req.content;
      postedBy = postedBy;
      recipientType = req.recipientType;
      targetClassId = req.targetClassId;
      targetSectionId = req.targetSectionId;
      publishDate = Time.now();
      isActive = true;
    };
    state.notices.add(id, notice);
    notice;
  };

  public func updateNotice(state : State, id : Common.NoticeId, req : Types.UpdateNoticeRequest) : ?Types.Notice {
    switch (state.notices.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Notice = {
          existing with
          title = switch (req.title) { case (?v) v; case null existing.title };
          content = switch (req.content) { case (?v) v; case null existing.content };
          recipientType = switch (req.recipientType) { case (?v) v; case null existing.recipientType };
          targetClassId = switch (req.targetClassId) { case (?v) ?v; case null existing.targetClassId };
          targetSectionId = switch (req.targetSectionId) { case (?v) ?v; case null existing.targetSectionId };
          isActive = switch (req.isActive) { case (?v) v; case null existing.isActive };
        };
        state.notices.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteNotice(state : State, id : Common.NoticeId) : Bool {
    switch (state.notices.get(id)) {
      case null false;
      case (?_) {
        state.notices.remove(id);
        true;
      };
    };
  };

  public func listNotices(state : State, isActive : ?Bool) : [Types.Notice] {
    state.notices.values().filter(func(n : Types.Notice) : Bool {
      switch (isActive) {
        case null true;
        case (?a) n.isActive == a;
      };
    }).toArray();
  };

  public func getNoticesByRole(state : State, role : Common.Role, classId : ?Common.ClassId, sectionId : ?Common.SectionId) : [Types.Notice] {
    state.notices.values().filter(func(n : Types.Notice) : Bool {
      if (not n.isActive) return false;
      switch (n.recipientType) {
        case (#all) true;
        case (#teachersOnly) role == #teacher or role == #admin;
        case (#studentsOnly) role == #student or role == #admin;
        case (#specificClass) {
          switch (n.targetClassId, classId) {
            case (?nc, ?rc) nc == rc;
            case (_, _) false;
          };
        };
        case (#specificSection) {
          let classMatch = switch (n.targetClassId, classId) {
            case (?nc, ?rc) nc == rc;
            case (_, _) false;
          };
          let sectionMatch = switch (n.targetSectionId, sectionId) {
            case (?ns, ?rs) ns == rs;
            case (_, _) false;
          };
          classMatch and sectionMatch;
        };
      };
    }).toArray();
  };

  public func markNoticeRead(state : State, noticeId : Common.NoticeId, studentId : Common.StudentId) : () {
    // Check if already read
    let alreadyRead = state.reads.values().find(func(r : Types.NoticeRead) : Bool {
      r.noticeId == noticeId and r.studentId == studentId
    });
    switch (alreadyRead) {
      case (?_) (); // already marked
      case null {
        let id = state.nextReadId;
        state.nextReadId += 1;
        let read : Types.NoticeRead = {
          id = id;
          noticeId = noticeId;
          studentId = studentId;
          readAt = Time.now();
        };
        state.reads.add(id, read);
      };
    };
  };

  public func getUnreadCount(state : State, studentId : Common.StudentId, role : Common.Role, classId : ?Common.ClassId) : Nat {
    let relevantNotices = getNoticesByRole(state, role, classId, null);
    relevantNotices.filter(func(n : Types.Notice) : Bool {
      // Is this notice unread by this student?
      let readEntry = state.reads.values().find(func(r : Types.NoticeRead) : Bool {
        r.noticeId == n.id and r.studentId == studentId
      });
      readEntry == null;
    }).size();
  };
};
