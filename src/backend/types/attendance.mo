import Common "common";

module {
  public type AttendanceId = Common.AttendanceId;
  public type StudentId = Common.StudentId;
  public type ClassId = Common.ClassId;
  public type SectionId = Common.SectionId;
  public type TeacherId = Common.TeacherId;
  public type Timestamp = Common.Timestamp;

  public type AttendanceStatus = {
    #present;
    #absent;
    #late;
  };

  public type Attendance = {
    id : AttendanceId;
    studentId : StudentId;
    classId : ClassId;
    sectionId : SectionId;
    date : Text;
    status : AttendanceStatus;
    markedBy : TeacherId;
    createdAt : Timestamp;
  };

  public type MarkAttendanceRequest = {
    studentId : StudentId;
    classId : ClassId;
    sectionId : SectionId;
    date : Text;
    status : AttendanceStatus;
  };

  public type AttendanceReport = {
    studentId : StudentId;
    totalDays : Nat;
    presentDays : Nat;
    absentDays : Nat;
    lateDays : Nat;
    attendancePercentage : Float;
  };
};
