import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import UserLib "lib/users";
import StudentLib "lib/students";
import TeacherLib "lib/teachers";
import ClassLib "lib/classes";
import AttendanceLib "lib/attendance";
import ExamLib "lib/exams";
import FeeLib "lib/fees";
import NoticeLib "lib/notices";
import UsersMixin "mixins/users-api";
import StudentsMixin "mixins/students-api";
import TeachersMixin "mixins/teachers-api";
import ClassesMixin "mixins/classes-api";
import AttendanceMixin "mixins/attendance-api";
import ExamsMixin "mixins/exams-api";
import FeesMixin "mixins/fees-api";
import NoticesMixin "mixins/notices-api";
import AnalyticsMixin "mixins/analytics-api";

actor {
  // Authorization state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Domain state
  let userState = UserLib.initState();
  let studentState = StudentLib.initState();
  let teacherState = TeacherLib.initState();
  let classState = ClassLib.initState();
  let attendanceState = AttendanceLib.initState();
  let examState = ExamLib.initState();
  let feeState = FeeLib.initState();
  let noticeState = NoticeLib.initState();

  // Domain mixins
  include UsersMixin(accessControlState, userState);
  include StudentsMixin(accessControlState, studentState);
  include TeachersMixin(accessControlState, teacherState);
  include ClassesMixin(accessControlState, classState);
  include AttendanceMixin(accessControlState, attendanceState, teacherState, studentState);
  include ExamsMixin(accessControlState, examState, teacherState, studentState);
  include FeesMixin(accessControlState, feeState, studentState);
  include NoticesMixin(accessControlState, noticeState, studentState);
  include AnalyticsMixin(accessControlState, studentState, teacherState, feeState, attendanceState);
};
