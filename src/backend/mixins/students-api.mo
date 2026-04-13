import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import StudentLib "../lib/students";
import Types "../types/students";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  studentState : StudentLib.State,
) {
  public shared ({ caller }) func createStudent(req : Types.CreateStudentRequest) : async Types.Student {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create students");
    };
    StudentLib.createStudent(studentState, req);
  };

  public shared ({ caller }) func updateStudent(id : Common.StudentId, req : Types.UpdateStudentRequest) : async ?Types.Student {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update students");
    };
    StudentLib.updateStudent(studentState, id, req);
  };

  public shared ({ caller }) func deleteStudent(id : Common.StudentId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete students");
    };
    StudentLib.deleteStudent(studentState, id);
  };

  public query ({ caller }) func getStudent(id : Common.StudentId) : async ?Types.Student {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    StudentLib.getStudent(studentState, id);
  };

  public query ({ caller }) func listStudents(filter : Common.StudentFilter, pagination : Common.PaginationParams) : async Types.StudentListResponse {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    StudentLib.listStudents(studentState, filter, pagination);
  };

  public query ({ caller }) func getMyStudentProfile() : async ?Types.Student {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    StudentLib.getStudentByUserId(studentState, caller);
  };
};
