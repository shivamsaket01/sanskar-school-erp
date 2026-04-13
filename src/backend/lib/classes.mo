import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Types "../types/classes";
import Common "../types/common";

module {
  public type State = {
    classes : Map.Map<Common.ClassId, Types.Class>;
    sections : Map.Map<Common.SectionId, Types.Section>;
    var nextClassId : Nat;
    var nextSectionId : Nat;
  };

  public func initState() : State {
    {
      classes = Map.empty<Common.ClassId, Types.Class>();
      sections = Map.empty<Common.SectionId, Types.Section>();
      var nextClassId = 1;
      var nextSectionId = 1;
    };
  };

  public func createClass(state : State, req : Types.CreateClassRequest) : Types.Class {
    let id = state.nextClassId;
    state.nextClassId += 1;
    let cls : Types.Class = {
      id = id;
      name = req.name;
      description = req.description;
      createdAt = Time.now();
    };
    state.classes.add(id, cls);
    cls;
  };

  public func updateClass(state : State, id : Common.ClassId, req : Types.UpdateClassRequest) : ?Types.Class {
    switch (state.classes.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Class = {
          id = existing.id;
          name = switch (req.name) { case (?v) v; case null existing.name };
          description = switch (req.description) { case (?v) v; case null existing.description };
          createdAt = existing.createdAt;
        };
        state.classes.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteClass(state : State, id : Common.ClassId) : Bool {
    switch (state.classes.get(id)) {
      case null false;
      case (?_) {
        state.classes.remove(id);
        true;
      };
    };
  };

  public func listClasses(state : State) : [Types.Class] {
    state.classes.values().toArray();
  };

  public func getClass(state : State, id : Common.ClassId) : ?Types.Class {
    state.classes.get(id);
  };

  public func createSection(state : State, req : Types.CreateSectionRequest) : Types.Section {
    let id = state.nextSectionId;
    state.nextSectionId += 1;
    let section : Types.Section = {
      id = id;
      classId = req.classId;
      name = req.name;
      capacity = req.capacity;
      createdAt = Time.now();
    };
    state.sections.add(id, section);
    section;
  };

  public func updateSection(state : State, id : Common.SectionId, req : Types.UpdateSectionRequest) : ?Types.Section {
    switch (state.sections.get(id)) {
      case null null;
      case (?existing) {
        let updated : Types.Section = {
          id = existing.id;
          classId = existing.classId;
          name = switch (req.name) { case (?v) v; case null existing.name };
          capacity = switch (req.capacity) { case (?v) v; case null existing.capacity };
          createdAt = existing.createdAt;
        };
        state.sections.add(id, updated);
        ?updated;
      };
    };
  };

  public func deleteSection(state : State, id : Common.SectionId) : Bool {
    switch (state.sections.get(id)) {
      case null false;
      case (?_) {
        state.sections.remove(id);
        true;
      };
    };
  };

  public func listSections(state : State, classId : ?Common.ClassId) : [Types.Section] {
    let all = state.sections.values().toArray();
    switch (classId) {
      case null all;
      case (?cid) all.filter(func(s : Types.Section) : Bool { s.classId == cid });
    };
  };

  public func getSection(state : State, id : Common.SectionId) : ?Types.Section {
    state.sections.get(id);
  };
};
