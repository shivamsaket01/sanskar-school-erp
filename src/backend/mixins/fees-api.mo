import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import FeeLib "../lib/fees";
import StudentLib "../lib/students";
import Types "../types/fees";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  feeState : FeeLib.State,
  studentState : StudentLib.State,
) {
  public shared ({ caller }) func createFeeStructure(req : Types.CreateFeeStructureRequest) : async Types.FeeStructure {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can create fee structures");
    };
    FeeLib.createFeeStructure(feeState, req);
  };

  public shared ({ caller }) func updateFeeStructure(id : Common.FeeStructureId, req : Types.UpdateFeeStructureRequest) : async ?Types.FeeStructure {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can update fee structures");
    };
    FeeLib.updateFeeStructure(feeState, id, req);
  };

  public shared ({ caller }) func deleteFeeStructure(id : Common.FeeStructureId) : async Bool {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can delete fee structures");
    };
    FeeLib.deleteFeeStructure(feeState, id);
  };

  public query ({ caller }) func listFeeStructures(classId : ?Common.ClassId) : async [Types.FeeStructure] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FeeLib.listFeeStructures(feeState, classId);
  };

  public shared ({ caller }) func recordPayment(req : Types.RecordPaymentRequest) : async Types.FeePayment {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can record payments");
    };
    FeeLib.recordPayment(feeState, req, caller);
  };

  public query ({ caller }) func getStudentFeeStatus(studentId : Common.StudentId, academicYear : ?Text) : async [Types.StudentFeeStatus] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FeeLib.getStudentFeeStatus(feeState, studentId, academicYear);
  };

  public query ({ caller }) func listPayments(studentId : ?Common.StudentId, feeStructureId : ?Common.FeeStructureId) : async [Types.FeePayment] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    FeeLib.listPayments(feeState, studentId, feeStructureId);
  };

  public query ({ caller }) func getFeeSummary(academicYear : ?Text) : async Types.FeeSummary {
    if (not AccessControl.hasPermission(accessControlState, caller, #admin)) {
      Runtime.trap("Unauthorized: Only admins can view fee summary");
    };
    FeeLib.getFeeSummary(feeState, academicYear);
  };

  public query ({ caller }) func getMyFeeStatus(academicYear : ?Text) : async [Types.StudentFeeStatus] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let student = StudentLib.getStudentByUserId(studentState, caller);
    let studentId = switch (student) {
      case (?s) s.id;
      case null Runtime.trap("Student record not found for caller");
    };
    FeeLib.getStudentFeeStatus(feeState, studentId, academicYear);
  };
};
