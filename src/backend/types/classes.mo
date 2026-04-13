import Common "common";

module {
  public type ClassId = Common.ClassId;
  public type SectionId = Common.SectionId;
  public type Timestamp = Common.Timestamp;

  public type Class = {
    id : ClassId;
    name : Text;
    description : Text;
    createdAt : Timestamp;
  };

  public type Section = {
    id : SectionId;
    classId : ClassId;
    name : Text;
    capacity : Nat;
    createdAt : Timestamp;
  };

  public type CreateClassRequest = {
    name : Text;
    description : Text;
  };

  public type UpdateClassRequest = {
    name : ?Text;
    description : ?Text;
  };

  public type CreateSectionRequest = {
    classId : ClassId;
    name : Text;
    capacity : Nat;
  };

  public type UpdateSectionRequest = {
    name : ?Text;
    capacity : ?Nat;
  };
};
