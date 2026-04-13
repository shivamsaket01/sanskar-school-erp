module {
  public type UserId = Principal;
  public type Timestamp = Int;
  public type ClassId = Nat;
  public type SectionId = Nat;
  public type StudentId = Nat;
  public type TeacherId = Nat;
  public type ExamId = Nat;
  public type ExamResultId = Nat;
  public type AttendanceId = Nat;
  public type FeeStructureId = Nat;
  public type FeePaymentId = Nat;
  public type NoticeId = Nat;

  public type Role = {
    #admin;
    #teacher;
    #student;
  };

  public type UserRecord = {
    principalId : UserId;
    name : Text;
    email : Text;
    role : Role;
    createdAt : Timestamp;
    isActive : Bool;
  };

  public type PaginationParams = {
    page : Nat;
    pageSize : Nat;
  };

  public type StudentFilter = {
    searchName : ?Text;
    searchRoll : ?Text;
    classId : ?ClassId;
    sectionId : ?SectionId;
    isActive : ?Bool;
  };
};
