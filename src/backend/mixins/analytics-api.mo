import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import AnalyticsLib "../lib/analytics";
import StudentLib "../lib/students";
import TeacherLib "../lib/teachers";
import FeeLib "../lib/fees";
import AttendanceLib "../lib/attendance";
import AnalyticsTypes "../types/analytics";

mixin (
  accessControlState : AccessControl.AccessControlState,
  studentState : StudentLib.State,
  teacherState : TeacherLib.State,
  feeState : FeeLib.State,
  attendanceState : AttendanceLib.State,
) {
  public query ({ caller }) func getDashboardStats() : async AnalyticsTypes.DashboardStats {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    AnalyticsLib.getDashboardStats(studentState, teacherState, feeState, attendanceState);
  };
};
