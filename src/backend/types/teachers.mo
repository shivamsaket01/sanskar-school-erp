import Common "common";

module {
  public type TeacherId = Common.TeacherId;
  public type UserId = Common.UserId;
  public type ClassId = Common.ClassId;
  public type Timestamp = Common.Timestamp;

  public type Teacher = {
    id : TeacherId;
    userId : UserId;
    employeeId : Text;
    qualification : Text;
    subjects : [Text];
    assignedClasses : [ClassId];
    phone : Text;
    joiningDate : Timestamp;
    isActive : Bool;
  };

  public type CreateTeacherRequest = {
    userId : UserId;
    employeeId : Text;
    qualification : Text;
    subjects : [Text];
    phone : Text;
  };

  public type UpdateTeacherRequest = {
    employeeId : ?Text;
    qualification : ?Text;
    subjects : ?[Text];
    phone : ?Text;
    isActive : ?Bool;
  };
};
