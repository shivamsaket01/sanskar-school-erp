import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import AttendanceLib "../lib/attendance";
import TeacherLib "../lib/teachers";
import StudentLib "../lib/students";
import Types "../types/attendance";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  attendanceState : AttendanceLib.State,
  teacherState : TeacherLib.State,
  studentState : StudentLib.State,
) {
  public shared ({ caller }) func markAttendance(req : Types.MarkAttendanceRequest) : async Types.Attendance {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Must be logged in");
    };
    let teacher = TeacherLib.getTeacherByUserId(teacherState, caller);
    let teacherId = switch (teacher) {
      case (?t) t.id;
      case null {
        if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
          Runtime.trap("Unauthorized: Only teachers or admins can mark attendance");
        };
        0;
      };
    };
    AttendanceLib.markAttendance(attendanceState, req, teacherId);
  };

  public query ({ caller }) func getAttendanceByDate(classId : Common.ClassId, sectionId : Common.SectionId, date : Text) : async [Types.Attendance] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.getAttendanceByDate(attendanceState, classId, sectionId, date);
  };

  public query ({ caller }) func getStudentAttendance(studentId : Common.StudentId, fromDate : ?Text, toDate : ?Text) : async [Types.Attendance] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.getStudentAttendance(attendanceState, studentId, fromDate, toDate);
  };

  public query ({ caller }) func getAttendanceReport(studentId : Common.StudentId, month : ?Text) : async Types.AttendanceReport {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AttendanceLib.getAttendanceReport(attendanceState, studentId, month);
  };

  public query ({ caller }) func getMyAttendance(fromDate : ?Text, toDate : ?Text) : async [Types.Attendance] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let student = StudentLib.getStudentByUserId(studentState, caller);
    let studentId = switch (student) {
      case (?s) s.id;
      case null Runtime.trap("Student record not found for caller");
    };
    AttendanceLib.getStudentAttendance(attendanceState, studentId, fromDate, toDate);
  };
};
