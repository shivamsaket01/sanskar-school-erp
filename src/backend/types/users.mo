import Common "common";

module {
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;
  public type Role = Common.Role;

  public type UserRecord = Common.UserRecord;

  public type CreateUserRequest = {
    principalId : UserId;
    name : Text;
    email : Text;
    role : Role;
  };

  public type UpdateUserRequest = {
    name : ?Text;
    email : ?Text;
    role : ?Role;
    isActive : ?Bool;
  };

  public type UserProfile = {
    name : Text;
    email : Text;
    role : Role;
  };
};
