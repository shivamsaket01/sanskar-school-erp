import Iter "mo:core/Iter";
import Int "mo:core/Int";
import StudentLib "students";
import TeacherLib "teachers";
import FeeLib "fees";
import AttendanceLib "attendance";
import AnalyticsTypes "../types/analytics";

module {
  // Returns "YYYY-MM" string from nanosecond timestamp
  func timestampToYearMonth(ts : Int) : Text {
    let secondsSinceEpoch = ts / 1_000_000_000;
    let daysSinceEpoch = secondsSinceEpoch / 86400;

    // Civil calendar algorithm
    let z = daysSinceEpoch + 719468;
    let era = (if (z >= 0) z else z - 146096) / 146097;
    let doe = z - era * 146097;
    let yoe = (doe - doe / 1460 + doe / 36524 - doe / 146096) / 365;
    let y = yoe + era * 400;
    let doy = doe - (365 * yoe + yoe / 4 - yoe / 100);
    let mp = (5 * doy + 2) / 153;
    let month = mp + (if (mp < 10) 3 else -9);
    let year = y + (if (month <= 2) 1 else 0);

    let yearText = year.toText();
    let monthText = if (month < 10) "0" # month.toText() else month.toText();
    yearText # "-" # monthText;
  };

  // Merge a month/amount pair into an accumulator list
  func mergeMonthly(acc : [(Text, Float)], month : Text, amount : Float) : [(Text, Float)] {
    let found = acc.find(func(e : (Text, Float)) : Bool { e.0 == month });
    switch (found) {
      case null acc.concat([(month, amount)]);
      case (?_) acc.map<(Text, Float), (Text, Float)>(func(e) {
        if (e.0 == month) (e.0, e.1 + amount) else e
      });
    };
  };

  public func getDashboardStats(
    studentState : StudentLib.State,
    teacherState : TeacherLib.State,
    feeState : FeeLib.State,
    attendanceState : AttendanceLib.State,
  ) : AnalyticsTypes.DashboardStats {
    // Total active students and teachers
    let allStudents = studentState.students.values().toArray();
    let totalStudents = allStudents.filter(func(s) { s.isActive }).size();

    let allTeachers = teacherState.teachers.values().toArray();
    let totalTeachers = allTeachers.filter(func(t) { t.isActive }).size();

    // Total fees collected
    let totalFeesCollected = feeState.payments.values().foldLeft(
      0.0,
      func(acc : Float, p) { acc + p.amountPaid }
    );

    // School-wide attendance percentage
    let allAttendance = attendanceState.attendance.values().toArray();
    let totalAttendanceRecords = allAttendance.size();
    let presentCount = allAttendance.filter(func(a) { a.status == #present or a.status == #late }).size();
    let attendancePercentage : Float = if (totalAttendanceRecords == 0) 0.0
      else presentCount.toFloat() / totalAttendanceRecords.toFloat() * 100.0;

    // Monthly fee trend: group payments by YYYY-MM
    let allPayments = feeState.payments.values().toArray();
    let monthlyMap = allPayments.foldLeft(
      [] : [(Text, Float)],
      func(acc : [(Text, Float)], p) {
        let month = timestampToYearMonth(p.paymentDate);
        mergeMonthly(acc, month, p.amountPaid);
      }
    );

    let monthlyFeeTrend = monthlyMap.map(func(entry : (Text, Float)) : AnalyticsTypes.MonthlyFeeTrend {
      { month = entry.0; collected = entry.1 }
    });

    // Attendance by class: collect unique classIds then compute per-class percentage
    let classIds = allAttendance.foldLeft(
      [] : [Nat],
      func(acc : [Nat], a) {
        if (acc.filter(func(c : Nat) : Bool { c == a.classId }).size() == 0) {
          acc.concat([a.classId])
        } else acc;
      }
    );

    let attendanceByClass = classIds.map(func(cid : Nat) : AnalyticsTypes.AttendanceByClass {
      let classRecords = allAttendance.filter(func(a) { a.classId == cid });
      let total = classRecords.size();
      let present = classRecords.filter(func(a) { a.status == #present or a.status == #late }).size();
      let pct : Float = if (total == 0) 0.0 else present.toFloat() / total.toFloat() * 100.0;
      {
        classId = cid;
        className = "Class " # cid.toText();
        percentage = pct;
      };
    });

    {
      totalStudents = totalStudents;
      totalTeachers = totalTeachers;
      totalFeesCollected = totalFeesCollected;
      attendancePercentage = attendancePercentage;
      monthlyFeeTrend = monthlyFeeTrend;
      attendanceByClass = attendanceByClass;
    };
  };
};
