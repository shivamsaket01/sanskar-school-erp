import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import AccessControl "mo:caffeineai-authorization/access-control";
import UserLib "../lib/users";
import Types "../types/users";
import Common "../types/common";

mixin (
  accessControlState : AccessControl.AccessControlState,
  userState : UserLib.State,
) {
  public shared ({ caller }) func createUser(req : Types.CreateUserRequest) : async Types.UserRecord {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can create users");
    };
    UserLib.createUser(userState, req);
  };

  public shared ({ caller }) func updateUser(principalId : Common.UserId, req : Types.UpdateUserRequest) : async ?Types.UserRecord {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update users");
    };
    UserLib.updateUser(userState, principalId, req);
  };

  public shared ({ caller }) func deleteUser(principalId : Common.UserId) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can delete users");
    };
    UserLib.deleteUser(userState, principalId);
  };

  public query ({ caller }) func getUser(principalId : Common.UserId) : async ?Types.UserRecord {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can get user details");
    };
    UserLib.getUser(userState, principalId);
  };

  public query ({ caller }) func listUsers() : async [Types.UserRecord] {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can list users");
    };
    UserLib.listUsers(userState);
  };

  public shared ({ caller }) func assignRole(principalId : Common.UserId, role : Common.Role) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can assign roles");
    };
    UserLib.assignRole(userState, principalId, role);
  };

  public query ({ caller }) func getUserRole() : async Common.Role {
    switch (UserLib.getUserByPrincipal(userState, caller)) {
      case (?u) u.role;
      case null #student; // default to student for unknown principals
    };
  };

  public query ({ caller }) func getMyProfile() : async ?Types.UserRecord {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    UserLib.getUserByPrincipal(userState, caller);
  };

  public shared ({ caller }) func saveMyProfile(name : Text, email : Text) : async Types.UserRecord {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    let role : Common.Role = switch (UserLib.getUserByPrincipal(userState, caller)) {
      case (?u) u.role;
      case null #student;
    };
    UserLib.upsertUser(userState, caller, name, email, role);
  };

  public query ({ caller }) func getCallerUserProfile() : async ?Types.UserProfile {
    switch (UserLib.getUserByPrincipal(userState, caller)) {
      case null null;
      case (?u) ?{ name = u.name; email = u.email; role = u.role };
    };
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : Types.UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized");
    };
    ignore UserLib.upsertUser(userState, caller, profile.name, profile.email, profile.role);
  };

  public query ({ caller }) func getUserProfile(user : Common.UserId) : async ?Types.UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    switch (UserLib.getUserByPrincipal(userState, user)) {
      case null null;
      case (?u) ?{ name = u.name; email = u.email; role = u.role };
    };
  };
};
