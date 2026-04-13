import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import ClassLib "../lib/classes";
import Types "../types/classes";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  classState : ClassLib.State,
) {
  public shared ({ caller }) func createClass(req : Types.CreateClassRequest) : async Types.Class {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create classes");
    };
    ClassLib.createClass(classState, req);
  };

  public shared ({ caller }) func updateClass(id : Common.ClassId, req : Types.UpdateClassRequest) : async ?Types.Class {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update classes");
    };
    ClassLib.updateClass(classState, id, req);
  };

  public shared ({ caller }) func deleteClass(id : Common.ClassId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete classes");
    };
    ClassLib.deleteClass(classState, id);
  };

  public query ({ caller }) func getClass(id : Common.ClassId) : async ?Types.Class {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ClassLib.getClass(classState, id);
  };

  public query ({ caller }) func listClasses() : async [Types.Class] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ClassLib.listClasses(classState);
  };

  public shared ({ caller }) func createSection(req : Types.CreateSectionRequest) : async Types.Section {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create sections");
    };
    ClassLib.createSection(classState, req);
  };

  public shared ({ caller }) func updateSection(id : Common.SectionId, req : Types.UpdateSectionRequest) : async ?Types.Section {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update sections");
    };
    ClassLib.updateSection(classState, id, req);
  };

  public shared ({ caller }) func deleteSection(id : Common.SectionId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete sections");
    };
    ClassLib.deleteSection(classState, id);
  };

  public query ({ caller }) func listSections(classId : ?Common.ClassId) : async [Types.Section] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ClassLib.listSections(classState, classId);
  };
};
