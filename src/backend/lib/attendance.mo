import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/attendance";
import Common "../types/common";

module {
  public type State = {
    attendance : Map.Map<Common.AttendanceId, Types.Attendance>;
    var nextId : Nat;
  };

  public func initState() : State {
    {
      attendance = Map.empty<Common.AttendanceId, Types.Attendance>();
      var nextId = 1;
    };
  };

  public func markAttendance(state : State, req : Types.MarkAttendanceRequest, teacherId : Common.TeacherId) : Types.Attendance {
    // Prevent duplicate: check if an attendance record already exists for same student+date
    let duplicate = state.attendance.values().find(func(a : Types.Attendance) : Bool {
      a.studentId == req.studentId and a.date == req.date
    });
    switch (duplicate) {
      case (?existing) {
        // Update existing record status
        let updated : Types.Attendance = {
          existing with
          status = req.status;
          markedBy = teacherId;
        };
        state.attendance.add(existing.id, updated);
        updated;
      };
      case null {
        let id = state.nextId;
        state.nextId += 1;
        let record : Types.Attendance = {
          id = id;
          studentId = req.studentId;
          classId = req.classId;
          sectionId = req.sectionId;
          date = req.date;
          status = req.status;
          markedBy = teacherId;
          createdAt = Time.now();
        };
        state.attendance.add(id, record);
        record;
      };
    };
  };

  public func getAttendanceByDate(state : State, classId : Common.ClassId, sectionId : Common.SectionId, date : Text) : [Types.Attendance] {
    state.attendance.values().filter(func(a : Types.Attendance) : Bool {
      a.classId == classId and a.sectionId == sectionId and a.date == date
    }).toArray();
  };

  public func getStudentAttendance(state : State, studentId : Common.StudentId, fromDate : ?Text, toDate : ?Text) : [Types.Attendance] {
    state.attendance.values().filter(func(a : Types.Attendance) : Bool {
      if (a.studentId != studentId) return false;
      let afterFrom = switch (fromDate) {
        case null true;
        case (?from) a.date >= from;
      };
      let beforeTo = switch (toDate) {
        case null true;
        case (?to) a.date <= to;
      };
      afterFrom and beforeTo;
    }).toArray();
  };

  public func getAttendanceReport(state : State, studentId : Common.StudentId, month : ?Text) : Types.AttendanceReport {
    let records = state.attendance.values().filter(func(a : Types.Attendance) : Bool {
      if (a.studentId != studentId) return false;
      switch (month) {
        case null true;
        // month is "YYYY-MM", date is "YYYY-MM-DD" — check prefix
        case (?m) a.date.size() >= 7 and a.date.startsWith(#text m);
      };
    }).toArray();

    let totalDays = records.size();
    let presentDays = records.filter(func(a : Types.Attendance) : Bool { a.status == #present }).size();
    let absentDays = records.filter(func(a : Types.Attendance) : Bool { a.status == #absent }).size();
    let lateDays = records.filter(func(a : Types.Attendance) : Bool { a.status == #late }).size();
    let attendancePercentage : Float = if (totalDays == 0) {
      0.0;
    } else {
      (totalDays.toFloat() - absentDays.toFloat()) / totalDays.toFloat() * 100.0;
    };

    {
      studentId = studentId;
      totalDays = totalDays;
      presentDays = presentDays;
      absentDays = absentDays;
      lateDays = lateDays;
      attendancePercentage = attendancePercentage;
    };
  };
};
