import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/exams";
import Common "../types/common";

module {
  public type State = {
    exams : Map.Map<Common.ExamId, Types.Exam>;
    results : Map.Map<Common.ExamResultId, Types.ExamResult>;
    var nextExamId : Nat;
    var nextResultId : Nat;
  };

  public func initState() : State {
    {
      exams = Map.empty<Common.ExamId, Types.Exam>();
      results = Map.empty<Common.ExamResultId, Types.ExamResult>();
      var nextExamId = 1;
      var nextResultId = 1;
    };
  };

  public func createExam(state : State, req : Types.CreateExamRequest, createdBy : Common.UserId) : Types.Exam {
    let id = state.nextExamId;
    state.nextExamId += 1;
    let exam : Types.Exam = {
      id = id;
      name = req.name;
      subject = req.subject;
      classId = req.classId;
      examDate = req.examDate;
      totalMarks = req.totalMarks;
      createdBy = createdBy;
      createdAt = Time.now();
    };
    state.exams.add(id, exam);
    exam;
  };

  public func updateExam(state : State, id : Common.ExamId, req : Types.UpdateExamRequest) : ?Types.Exam {
    switch (state.exams.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Exam = {
          existing with
          name = switch (req.name) { case (?v) v; case null existing.name };
          subject = switch (req.subject) { case (?v) v; case null existing.subject };
          examDate = switch (req.examDate) { case (?v) v; case null existing.examDate };
          totalMarks = switch (req.totalMarks) { case (?v) v; case null existing.totalMarks };
        };
        state.exams.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteExam(state : State, id : Common.ExamId) : Bool {
    switch (state.exams.get(id)) {
      case null false;
      case (?_) {
        state.exams.remove(id);
        true;
      };
    };
  };

  public func listExams(state : State, classId : ?Common.ClassId) : [Types.Exam] {
    state.exams.values().filter(func(e : Types.Exam) : Bool {
      switch (classId) {
        case null true;
        case (?cid) e.classId == cid;
      };
    }).toArray();
  };

  func calcGrade(percentage : Float) : Text {
    if (percentage >= 90.0) "A"
    else if (percentage >= 80.0) "B"
    else if (percentage >= 70.0) "C"
    else if (percentage >= 60.0) "D"
    else "F";
  };

  public func enterMarks(state : State, req : Types.EnterMarksRequest, teacherId : Common.TeacherId, totalMarks : Nat) : Types.ExamResult {
    // If result already exists for this exam+student, update it
    let existing = state.results.values().find(func(r : Types.ExamResult) : Bool {
      r.examId == req.examId and r.studentId == req.studentId
    });

    let percentage : Float = if (totalMarks == 0) 0.0 else req.marksObtained / totalMarks.toFloat() * 100.0;
    let grade = calcGrade(percentage);

    switch (existing) {
      case (?prev) {
        let updated : Types.ExamResult = {
          prev with
          marksObtained = req.marksObtained;
          grade = grade;
          percentage = percentage;
          remarks = req.remarks;
          enteredBy = teacherId;
        };
        state.results.add(prev.id, updated);
        updated;
      };
      case null {
        let id = state.nextResultId;
        state.nextResultId += 1;
        let result : Types.ExamResult = {
          id = id;
          examId = req.examId;
          studentId = req.studentId;
          marksObtained = req.marksObtained;
          grade = grade;
          percentage = percentage;
          remarks = req.remarks;
          enteredBy = teacherId;
          createdAt = Time.now();
        };
        state.results.add(id, result);
        result;
      };
    };
  };

  public func getStudentResults(state : State, studentId : Common.StudentId, examId : ?Common.ExamId) : [Types.ExamResult] {
    state.results.values().filter(func(r : Types.ExamResult) : Bool {
      if (r.studentId != studentId) return false;
      switch (examId) {
        case null true;
        case (?eid) r.examId == eid;
      };
    }).toArray();
  };

  public func listExamResults(state : State, examId : Common.ExamId) : [Types.ExamResult] {
    state.results.values().filter(func(r : Types.ExamResult) : Bool {
      r.examId == examId
    }).toArray();
  };

  public func getExam(state : State, id : Common.ExamId) : ?Types.Exam {
    state.exams.get(id);
  };
};
