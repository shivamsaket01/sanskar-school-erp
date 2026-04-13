import Common "common";

module {
  public type ExamId = Common.ExamId;
  public type ExamResultId = Common.ExamResultId;
  public type StudentId = Common.StudentId;
  public type ClassId = Common.ClassId;
  public type UserId = Common.UserId;
  public type TeacherId = Common.TeacherId;
  public type Timestamp = Common.Timestamp;

  public type Exam = {
    id : ExamId;
    name : Text;
    subject : Text;
    classId : ClassId;
    examDate : Text;
    totalMarks : Nat;
    createdBy : UserId;
    createdAt : Timestamp;
  };

  public type ExamResult = {
    id : ExamResultId;
    examId : ExamId;
    studentId : StudentId;
    marksObtained : Float;
    grade : Text;
    percentage : Float;
    remarks : Text;
    enteredBy : TeacherId;
    createdAt : Timestamp;
  };

  public type CreateExamRequest = {
    name : Text;
    subject : Text;
    classId : ClassId;
    examDate : Text;
    totalMarks : Nat;
  };

  public type UpdateExamRequest = {
    name : ?Text;
    subject : ?Text;
    examDate : ?Text;
    totalMarks : ?Nat;
  };

  public type EnterMarksRequest = {
    examId : ExamId;
    studentId : StudentId;
    marksObtained : Float;
    remarks : Text;
  };
};
