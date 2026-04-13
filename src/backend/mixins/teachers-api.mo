import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import TeacherLib "../lib/teachers";
import Types "../types/teachers";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  teacherState : TeacherLib.State,
) {
  public shared ({ caller }) func createTeacher(req : Types.CreateTeacherRequest) : async Types.Teacher {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create teachers");
    };
    TeacherLib.createTeacher(teacherState, req);
  };

  public shared ({ caller }) func updateTeacher(id : Common.TeacherId, req : Types.UpdateTeacherRequest) : async ?Types.Teacher {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update teachers");
    };
    TeacherLib.updateTeacher(teacherState, id, req);
  };

  public shared ({ caller }) func deleteTeacher(id : Common.TeacherId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete teachers");
    };
    TeacherLib.deleteTeacher(teacherState, id);
  };

  public query ({ caller }) func getTeacher(id : Common.TeacherId) : async ?Types.Teacher {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TeacherLib.getTeacher(teacherState, id);
  };

  public query ({ caller }) func listTeachers() : async [Types.Teacher] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TeacherLib.listTeachers(teacherState);
  };

  public shared ({ caller }) func assignTeacherToClass(teacherId : Common.TeacherId, classId : Common.ClassId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign teachers to classes");
    };
    TeacherLib.assignTeacherToClass(teacherState, teacherId, classId);
  };

  public shared ({ caller }) func assignTeacherToSubject(teacherId : Common.TeacherId, subject : Text) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign subjects");
    };
    TeacherLib.assignTeacherToSubject(teacherState, teacherId, subject);
  };

  public query ({ caller }) func getMyTeacherProfile() : async ?Types.Teacher {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    TeacherLib.getTeacherByUserId(teacherState, caller);
  };
};
