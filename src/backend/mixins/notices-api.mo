import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import NoticeLib "../lib/notices";
import StudentLib "../lib/students";
import Types "../types/notices";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  noticeState : NoticeLib.State,
  studentState : StudentLib.State,
) {
  public shared ({ caller }) func createNotice(req : Types.CreateNoticeRequest) : async Types.Notice {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    NoticeLib.createNotice(noticeState, req, caller);
  };

  public shared ({ caller }) func updateNotice(id : Common.NoticeId, req : Types.UpdateNoticeRequest) : async ?Types.Notice {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    NoticeLib.updateNotice(noticeState, id, req);
  };

  public shared ({ caller }) func deleteNotice(id : Common.NoticeId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete notices");
    };
    NoticeLib.deleteNotice(noticeState, id);
  };

  public query ({ caller }) func listNotices(isActive : ?Bool) : async [Types.Notice] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    NoticeLib.listNotices(noticeState, isActive);
  };

  public query ({ caller }) func getNoticesByRole() : async [Types.Notice] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Use #all role and no class/section filter — admin/teacher gets all active notices
    NoticeLib.getNoticesByRole(noticeState, #admin, null, null);
  };

  public shared ({ caller }) func markNoticeRead(noticeId : Common.NoticeId) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    // Look up student by caller principal
    let student = StudentLib.getStudentByUserId(studentState, caller);
    let studentId = switch (student) {
      case (?s) s.id;
      case null Runtime.trap("Student record not found for caller");
    };
    NoticeLib.markNoticeRead(noticeState, noticeId, studentId);
  };

  public query ({ caller }) func getUnreadCount() : async Nat {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let student = StudentLib.getStudentByUserId(studentState, caller);
    switch (student) {
      case (?s) NoticeLib.getUnreadCount(noticeState, s.id, #student, ?s.classId);
      case null 0; // Not a student (teacher/admin) — no unread count
    };
  };
};
