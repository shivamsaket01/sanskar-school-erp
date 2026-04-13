import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/fees";
import Common "../types/common";

module {
  public type State = {
    feeStructures : Map.Map<Common.FeeStructureId, Types.FeeStructure>;
    payments : Map.Map<Common.FeePaymentId, Types.FeePayment>;
    var nextFeeStructureId : Nat;
    var nextPaymentId : Nat;
  };

  public func initState() : State {
    {
      feeStructures = Map.empty<Common.FeeStructureId, Types.FeeStructure>();
      payments = Map.empty<Common.FeePaymentId, Types.FeePayment>();
      var nextFeeStructureId = 1;
      var nextPaymentId = 1;
    };
  };

  public func createFeeStructure(state : State, req : Types.CreateFeeStructureRequest) : Types.FeeStructure {
    let id = state.nextFeeStructureId;
    state.nextFeeStructureId += 1;
    let fs : Types.FeeStructure = {
      id = id;
      classId = req.classId;
      amount = req.amount;
      description = req.description;
      dueDate = req.dueDate;
      academicYear = req.academicYear;
    };
    state.feeStructures.add(id, fs);
    fs;
  };

  public func updateFeeStructure(state : State, id : Common.FeeStructureId, req : Types.UpdateFeeStructureRequest) : ?Types.FeeStructure {
    switch (state.feeStructures.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.FeeStructure = {
          existing with
          amount = switch (req.amount) { case (?v) v; case null existing.amount };
          description = switch (req.description) { case (?v) v; case null existing.description };
          dueDate = switch (req.dueDate) { case (?v) v; case null existing.dueDate };
        };
        state.feeStructures.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteFeeStructure(state : State, id : Common.FeeStructureId) : Bool {
    switch (state.feeStructures.get(id)) {
      case null false;
      case (?_) {
        state.feeStructures.remove(id);
        true;
      };
    };
  };

  public func listFeeStructures(state : State, classId : ?Common.ClassId) : [Types.FeeStructure] {
    state.feeStructures.values().filter(func(fs : Types.FeeStructure) : Bool {
      switch (classId) {
        case null true;
        case (?cid) fs.classId == cid;
      };
    }).toArray();
  };

  func determineStatus(amountPaid : Float, feeAmount : Float) : Types.PaymentStatus {
    if (amountPaid >= feeAmount) #paid
    else if (amountPaid > 0.0) #partial
    else #pending;
  };

  public func recordPayment(state : State, req : Types.RecordPaymentRequest, recordedBy : Common.UserId) : Types.FeePayment {
    let feeAmount = switch (state.feeStructures.get(req.feeStructureId)) {
      case null 0.0;
      case (?fs) fs.amount;
    };

    // Sum existing payments for this student+feeStructure
    let existingTotal = state.payments.values().foldLeft(
      0.0,
      func(acc : Float, p : Types.FeePayment) : Float {
        if (p.studentId == req.studentId and p.feeStructureId == req.feeStructureId) {
          acc + p.amountPaid
        } else acc;
      }
    );
    let totalAfter = existingTotal + req.amountPaid;
    let status = determineStatus(totalAfter, feeAmount);

    let id = state.nextPaymentId;
    state.nextPaymentId += 1;
    let payment : Types.FeePayment = {
      id = id;
      studentId = req.studentId;
      feeStructureId = req.feeStructureId;
      amountPaid = req.amountPaid;
      paymentDate = Time.now();
      paymentMethod = req.paymentMethod;
      status = status;
      notes = req.notes;
      recordedBy = recordedBy;
    };
    state.payments.add(id, payment);
    payment;
  };

  public func getStudentFeeStatus(state : State, studentId : Common.StudentId, academicYear : ?Text) : [Types.StudentFeeStatus] {
    let applicableStructures = state.feeStructures.values().filter(func(fs : Types.FeeStructure) : Bool {
      switch (academicYear) {
        case null true;
        case (?yr) fs.academicYear == yr;
      };
    }).toArray();

    applicableStructures.map<Types.FeeStructure, Types.StudentFeeStatus>(func(fs) {
      let totalPaid = state.payments.values().foldLeft(
        0.0,
        func(acc : Float, p : Types.FeePayment) : Float {
          if (p.studentId == studentId and p.feeStructureId == fs.id) {
            acc + p.amountPaid
          } else acc;
        }
      );
      let balance = if (fs.amount > totalPaid) fs.amount - totalPaid else 0.0;
      let status = determineStatus(totalPaid, fs.amount);
      {
        studentId = studentId;
        feeStructure = fs;
        totalPaid = totalPaid;
        balance = balance;
        status = status;
      };
    });
  };

  public func listPayments(state : State, studentId : ?Common.StudentId, feeStructureId : ?Common.FeeStructureId) : [Types.FeePayment] {
    state.payments.values().filter(func(p : Types.FeePayment) : Bool {
      let sMatch = switch (studentId) {
        case null true;
        case (?sid) p.studentId == sid;
      };
      let fMatch = switch (feeStructureId) {
        case null true;
        case (?fid) p.feeStructureId == fid;
      };
      sMatch and fMatch;
    }).toArray();
  };

  public func getFeeSummary(state : State, academicYear : ?Text) : Types.FeeSummary {
    // All applicable fee structures
    let structures = state.feeStructures.values().filter(func(fs : Types.FeeStructure) : Bool {
      switch (academicYear) {
        case null true;
        case (?yr) fs.academicYear == yr;
      };
    }).toArray();

    // Total fees due = sum of all fee structure amounts
    // We count per student — but without student list, sum all payments
    let totalFeesCollected = state.payments.values().foldLeft(
      0.0,
      func(acc : Float, p : Types.FeePayment) : Float {
        acc + p.amountPaid
      }
    );

    // Count unique student+feeStructure combos that are paid vs pending
    // Simplified: count payment records by status
    let allPayments = state.payments.values().toArray();
    let paidCount = allPayments.filter(func(p : Types.FeePayment) : Bool { p.status == #paid }).size();
    let pendingCount = allPayments.filter(func(p : Types.FeePayment) : Bool { p.status == #pending or p.status == #partial }).size();

    let totalFeesDue = structures.foldLeft(
      0.0,
      func(acc : Float, fs : Types.FeeStructure) : Float { acc + fs.amount }
    );
    let totalPending = if (totalFeesDue > totalFeesCollected) totalFeesDue - totalFeesCollected else 0.0;

    {
      totalFeesDue = totalFeesDue;
      totalFeesCollected = totalFeesCollected;
      totalPending = totalPending;
      paidCount = paidCount;
      pendingCount = pendingCount;
    };
  };
};
