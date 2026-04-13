import Map "mo:core/Map";
import Array "mo:core/Array";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/teachers";
import Common "../types/common";

module {
  public type State = {
    teachers : Map.Map<Common.TeacherId, Types.Teacher>;
    var nextId : Nat;
  };

  public func initState() : State {
    {
      teachers = Map.empty<Common.TeacherId, Types.Teacher>();
      var nextId = 1;
    };
  };

  public func createTeacher(state : State, req : Types.CreateTeacherRequest) : Types.Teacher {
    let id = state.nextId;
    state.nextId += 1;
    let teacher : Types.Teacher = {
      id = id;
      userId = req.userId;
      employeeId = req.employeeId;
      qualification = req.qualification;
      subjects = req.subjects;
      assignedClasses = [];
      phone = req.phone;
      joiningDate = Time.now();
      isActive = true;
    };
    state.teachers.add(id, teacher);
    teacher;
  };

  public func updateTeacher(state : State, id : Common.TeacherId, req : Types.UpdateTeacherRequest) : ?Types.Teacher {
    switch (state.teachers.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Teacher = {
          id = existing.id;
          userId = existing.userId;
          employeeId = switch (req.employeeId) { case (?v) v; case null existing.employeeId };
          qualification = switch (req.qualification) { case (?v) v; case null existing.qualification };
          subjects = switch (req.subjects) { case (?v) v; case null existing.subjects };
          assignedClasses = existing.assignedClasses;
          phone = switch (req.phone) { case (?v) v; case null existing.phone };
          joiningDate = existing.joiningDate;
          isActive = switch (req.isActive) { case (?v) v; case null existing.isActive };
        };
        state.teachers.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteTeacher(state : State, id : Common.TeacherId) : Bool {
    switch (state.teachers.get(id)) {
      case null false;
      case (?_) {
        state.teachers.remove(id);
        true;
      };
    };
  };

  public func getTeacher(state : State, id : Common.TeacherId) : ?Types.Teacher {
    state.teachers.get(id);
  };

  public func listTeachers(state : State) : [Types.Teacher] {
    state.teachers.values().toArray();
  };

  public func assignTeacherToClass(state : State, teacherId : Common.TeacherId, classId : Common.ClassId) : Bool {
    switch (state.teachers.get(teacherId)) {
      case null false;
      case (?existing) {
        // Only add if not already assigned
        let alreadyAssigned = existing.assignedClasses.find(func(c : Common.ClassId) : Bool { c == classId });
        switch (alreadyAssigned) {
          case (?_) true; // already there
          case null {
            let updated : Types.Teacher = {
              existing with assignedClasses = existing.assignedClasses.concat([classId]);
            };
            state.teachers.add(teacherId, updated);
            true;
          };
        };
      };
    };
  };

  public func removeTeacherFromClass(state : State, teacherId : Common.TeacherId, classId : Common.ClassId) : Bool {
    switch (state.teachers.get(teacherId)) {
      case null false;
      case (?existing) {
        let updated : Types.Teacher = {
          existing with assignedClasses = existing.assignedClasses.filter(func(c : Common.ClassId) : Bool { c != classId });
        };
        state.teachers.add(teacherId, updated);
        true;
      };
    };
  };

  public func assignTeacherToSubject(state : State, teacherId : Common.TeacherId, subject : Text) : Bool {
    switch (state.teachers.get(teacherId)) {
      case null false;
      case (?existing) {
        let alreadyAssigned = existing.subjects.find(func(s : Text) : Bool { s == subject });
        switch (alreadyAssigned) {
          case (?_) true;
          case null {
            let updated : Types.Teacher = {
              existing with subjects = existing.subjects.concat([subject]);
            };
            state.teachers.add(teacherId, updated);
            true;
          };
        };
      };
    };
  };

  public func getTeacherByUserId(state : State, userId : Common.UserId) : ?Types.Teacher {
    state.teachers.values().find(func(t : Types.Teacher) : Bool {
      t.userId == userId
    });
  };
};
