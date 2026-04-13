import Common "common";

module {
  public type FeeStructureId = Common.FeeStructureId;
  public type FeePaymentId = Common.FeePaymentId;
  public type StudentId = Common.StudentId;
  public type ClassId = Common.ClassId;
  public type UserId = Common.UserId;
  public type Timestamp = Common.Timestamp;

  public type PaymentMethod = {
    #cash;
    #check;
    #online;
  };

  public type PaymentStatus = {
    #paid;
    #pending;
    #partial;
  };

  public type FeeStructure = {
    id : FeeStructureId;
    classId : ClassId;
    amount : Float;
    description : Text;
    dueDate : Text;
    academicYear : Text;
  };

  public type FeePayment = {
    id : FeePaymentId;
    studentId : StudentId;
    feeStructureId : FeeStructureId;
    amountPaid : Float;
    paymentDate : Timestamp;
    paymentMethod : PaymentMethod;
    status : PaymentStatus;
    notes : Text;
    recordedBy : UserId;
  };

  public type CreateFeeStructureRequest = {
    classId : ClassId;
    amount : Float;
    description : Text;
    dueDate : Text;
    academicYear : Text;
  };

  public type UpdateFeeStructureRequest = {
    amount : ?Float;
    description : ?Text;
    dueDate : ?Text;
  };

  public type RecordPaymentRequest = {
    studentId : StudentId;
    feeStructureId : FeeStructureId;
    amountPaid : Float;
    paymentMethod : PaymentMethod;
    notes : Text;
  };

  public type StudentFeeStatus = {
    studentId : StudentId;
    feeStructure : FeeStructure;
    totalPaid : Float;
    balance : Float;
    status : PaymentStatus;
  };

  public type FeeSummary = {
    totalFeesDue : Float;
    totalFeesCollected : Float;
    totalPending : Float;
    paidCount : Nat;
    pendingCount : Nat;
  };
};
