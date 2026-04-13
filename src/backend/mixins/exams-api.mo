import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ExamLib "../lib/exams";
import TeacherLib "../lib/teachers";
import StudentLib "../lib/students";
import Types "../types/exams";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  examState : ExamLib.State,
  teacherState : TeacherLib.State,
  studentState : StudentLib.State,
) {
  public shared ({ caller }) func createExam(req : Types.CreateExamRequest) : async Types.Exam {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExamLib.createExam(examState, req, caller);
  };

  public shared ({ caller }) func updateExam(id : Common.ExamId, req : Types.UpdateExamRequest) : async ?Types.Exam {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExamLib.updateExam(examState, id, req);
  };

  public shared ({ caller }) func deleteExam(id : Common.ExamId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete exams");
    };
    ExamLib.deleteExam(examState, id);
  };

  public query ({ caller }) func listExams(classId : ?Common.ClassId) : async [Types.Exam] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExamLib.listExams(examState, classId);
  };

  public shared ({ caller }) func enterMarks(req : Types.EnterMarksRequest) : async Types.ExamResult {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let teacher = TeacherLib.getTeacherByUserId(teacherState, caller);
    let teacherId = switch (teacher) {
      case (?t) t.id;
      case null {
        if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
          Runtime.trap("Unauthorized: Only teachers or admins can enter marks");
        };
        0;
      };
    };
    let exam = switch (ExamLib.getExam(examState, req.examId)) {
      case (?e) e;
      case null Runtime.trap("Exam not found");
    };
    ExamLib.enterMarks(examState, req, teacherId, exam.totalMarks);
  };

  public query ({ caller }) func getStudentResults(studentId : Common.StudentId, examId : ?Common.ExamId) : async [Types.ExamResult] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExamLib.getStudentResults(examState, studentId, examId);
  };

  public query ({ caller }) func listExamResults(examId : Common.ExamId) : async [Types.ExamResult] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ExamLib.listExamResults(examState, examId);
  };

  public query ({ caller }) func getMyResults(examId : ?Common.ExamId) : async [Types.ExamResult] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let student = StudentLib.getStudentByUserId(studentState, caller);
    let studentId = switch (student) {
      case (?s) s.id;
      case null Runtime.trap("Student record not found for caller");
    };
    ExamLib.getStudentResults(examState, studentId, examId);
  };
};
