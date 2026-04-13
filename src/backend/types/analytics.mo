module {
  public type MonthlyFeeTrend = {
    month : Text;
    collected : Float;
  };

  public type AttendanceByClass = {
    classId : Nat;
    className : Text;
    percentage : Float;
  };

  public type DashboardStats = {
    totalStudents : Nat;
    totalTeachers : Nat;
    totalFeesCollected : Float;
    attendancePercentage : Float;
    monthlyFeeTrend : [MonthlyFeeTrend];
    attendanceByClass : [AttendanceByClass];
  };
};
