import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/students";
import Common "../types/common";

module {
  public type State = {
    students : Map.Map<Common.StudentId, Types.Student>;
    var nextId : Nat;
  };

  public func initState() : State {
    {
      students = Map.empty<Common.StudentId, Types.Student>();
      var nextId = 1;
    };
  };

  public func createStudent(state : State, req : Types.CreateStudentRequest) : Types.Student {
    let id = state.nextId;
    state.nextId += 1;
    let student : Types.Student = {
      id = id;
      userId = req.userId;
      rollNumber = req.rollNumber;
      classId = req.classId;
      sectionId = req.sectionId;
      dateOfBirth = req.dateOfBirth;
      phone = req.phone;
      address = req.address;
      enrollmentDate = Time.now();
      isActive = true;
    };
    state.students.add(id, student);
    student;
  };

  public func updateStudent(state : State, id : Common.StudentId, req : Types.UpdateStudentRequest) : ?Types.Student {
    switch (state.students.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Student = {
          id = existing.id;
          userId = existing.userId;
          rollNumber = switch (req.rollNumber) { case (?v) v; case null existing.rollNumber };
          classId = switch (req.classId) { case (?v) v; case null existing.classId };
          sectionId = switch (req.sectionId) { case (?v) v; case null existing.sectionId };
          dateOfBirth = switch (req.dateOfBirth) { case (?v) v; case null existing.dateOfBirth };
          phone = switch (req.phone) { case (?v) v; case null existing.phone };
          address = switch (req.address) { case (?v) v; case null existing.address };
          enrollmentDate = existing.enrollmentDate;
          isActive = switch (req.isActive) { case (?v) v; case null existing.isActive };
        };
        state.students.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteStudent(state : State, id : Common.StudentId) : Bool {
    switch (state.students.get(id)) {
      case null false;
      case (?_) {
        state.students.remove(id);
        true;
      };
    };
  };

  public func getStudent(state : State, id : Common.StudentId) : ?Types.Student {
    state.students.get(id);
  };

  public func listStudents(state : State, filter : Common.StudentFilter, pagination : Common.PaginationParams) : Types.StudentListResponse {
    let allStudents = state.students.values().toArray();

    // Apply filters
    let filtered = allStudents.filter(func(s : Types.Student) : Bool {
      let nameMatch = switch (filter.searchName) {
        case null true;
        case (?_) true; // name lives on UserRecord not Student — always pass
      };
      let rollMatch = switch (filter.searchRoll) {
        case null true;
        case (?r) s.rollNumber == r;
      };
      let classMatch = switch (filter.classId) {
        case null true;
        case (?cid) s.classId == cid;
      };
      let sectionMatch = switch (filter.sectionId) {
        case null true;
        case (?sid) s.sectionId == sid;
      };
      let activeMatch = switch (filter.isActive) {
        case null true;
        case (?a) s.isActive == a;
      };
      nameMatch and rollMatch and classMatch and sectionMatch and activeMatch;
    });

    let total = filtered.size();
    let page = pagination.page;
    let pageSize = pagination.pageSize;
    let start = page * pageSize;
    let end_ = if (start + pageSize > total) total else start + pageSize;

    let pageStudents = if (start >= total) {
      [];
    } else {
      filtered.sliceToArray(start, end_);
    };

    {
      students = pageStudents;
      total = total;
      page = page;
      pageSize = pageSize;
    };
  };

  public func getStudentByUserId(state : State, userId : Common.UserId) : ?Types.Student {
    state.students.values().find(func(s : Types.Student) : Bool {
      s.userId == userId
    });
  };
};
