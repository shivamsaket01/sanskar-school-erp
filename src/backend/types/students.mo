import Common "common";

module {
  public type StudentId = Common.StudentId;
  public type UserId = Common.UserId;
  public type ClassId = Common.ClassId;
  public type SectionId = Common.SectionId;
  public type Timestamp = Common.Timestamp;

  public type Student = {
    id : StudentId;
    userId : UserId;
    rollNumber : Text;
    classId : ClassId;
    sectionId : SectionId;
    dateOfBirth : Text;
    phone : Text;
    address : Text;
    enrollmentDate : Timestamp;
    isActive : Bool;
  };

  public type CreateStudentRequest = {
    userId : UserId;
    rollNumber : Text;
    classId : ClassId;
    sectionId : SectionId;
    dateOfBirth : Text;
    phone : Text;
    address : Text;
  };

  public type UpdateStudentRequest = {
    rollNumber : ?Text;
    classId : ?ClassId;
    sectionId : ?SectionId;
    dateOfBirth : ?Text;
    phone : ?Text;
    address : ?Text;
    isActive : ?Bool;
  };

  public type StudentListResponse = {
    students : [Student];
    total : Nat;
    page : Nat;
    pageSize : Nat;
  };
};
