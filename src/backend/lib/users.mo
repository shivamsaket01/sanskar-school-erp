import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Time "mo:core/Time";
import Iter "mo:core/Iter";
import Types "../types/users";
import Common "../types/common";

module {
  public type State = {
    users : Map.Map<Common.UserId, Types.UserRecord>;
    var nextId : Nat;
  };

  public func initState() : State {
    {
      users = Map.empty<Common.UserId, Types.UserRecord>();
      var nextId = 0;
    };
  };

  public func createUser(state : State, req : Types.CreateUserRequest) : Types.UserRecord {
    let record : Types.UserRecord = {
      principalId = req.principalId;
      name = req.name;
      email = req.email;
      role = req.role;
      createdAt = Time.now();
      isActive = true;
    };
    state.users.add(req.principalId, record);
    record;
  };

  public func updateUser(state : State, principalId : Common.UserId, req : Types.UpdateUserRequest) : ?Types.UserRecord {
    switch (state.users.get(principalId)) {
      case null null;
      case (?existing) {
        let updated : Types.UserRecord = {
          principalId = existing.principalId;
          name = switch (req.name) { case (?n) n; case null existing.name };
          email = switch (req.email) { case (?e) e; case null existing.email };
          role = switch (req.role) { case (?r) r; case null existing.role };
          createdAt = existing.createdAt;
          isActive = switch (req.isActive) { case (?a) a; case null existing.isActive };
        };
        state.users.add(principalId, updated);
        ?updated;
      };
    };
  };

  public func deleteUser(state : State, principalId : Common.UserId) : Bool {
    switch (state.users.get(principalId)) {
      case null false;
      case (?_) {
        state.users.remove(principalId);
        true;
      };
    };
  };

  public func getUser(state : State, principalId : Common.UserId) : ?Types.UserRecord {
    state.users.get(principalId);
  };

  public func listUsers(state : State) : [Types.UserRecord] {
    state.users.values().toArray();
  };

  public func assignRole(state : State, principalId : Common.UserId, role : Common.Role) : Bool {
    switch (state.users.get(principalId)) {
      case null false;
      case (?existing) {
        let updated : Types.UserRecord = { existing with role = role };
        state.users.add(principalId, updated);
        true;
      };
    };
  };

  public func getUserByPrincipal(state : State, principalId : Common.UserId) : ?Types.UserRecord {
    state.users.get(principalId);
  };

  public func upsertUser(state : State, principalId : Common.UserId, name : Text, email : Text, role : Common.Role) : Types.UserRecord {
    switch (state.users.get(principalId)) {
      case (?existing) {
        let updated : Types.UserRecord = { existing with name = name; email = email };
        state.users.add(principalId, updated);
        updated;
      };
      case null {
        let record : Types.UserRecord = {
          principalId = principalId;
          name = name;
          email = email;
          role = role;
          createdAt = Time.now();
          isActive = true;
        };
        state.users.add(principalId, record);
        record;
      };
    };
  };
};
