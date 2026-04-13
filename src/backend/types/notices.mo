import Common "common";

module {
  public type NoticeId = Common.NoticeId;
  public type UserId = Common.UserId;
  public type ClassId = Common.ClassId;
  public type SectionId = Common.SectionId;
  public type StudentId = Common.StudentId;
  public type Timestamp = Common.Timestamp;

  public type RecipientType = {
    #all;
    #teachersOnly;
    #studentsOnly;
    #specificClass;
    #specificSection;
  };

  public type Notice = {
    id : NoticeId;
    title : Text;
    content : Text;
    postedBy : UserId;
    recipientType : RecipientType;
    targetClassId : ?ClassId;
    targetSectionId : ?SectionId;
    publishDate : Timestamp;
    isActive : Bool;
  };

  public type NoticeRead = {
    id : Nat;
    noticeId : NoticeId;
    studentId : StudentId;
    readAt : Timestamp;
  };

  public type CreateNoticeRequest = {
    title : Text;
    content : Text;
    recipientType : RecipientType;
    targetClassId : ?ClassId;
    targetSectionId : ?SectionId;
  };

  public type UpdateNoticeRequest = {
    title : ?Text;
    content : ?Text;
    recipientType : ?RecipientType;
    targetClassId : ?ClassId;
    targetSectionId : ?SectionId;
    isActive : ?Bool;
  };
};
