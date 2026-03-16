import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import Text "mo:core/Text";
import Iter "mo:core/Iter";

actor {
  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  let MAX_NAME_LENGTH = 30;
  let MIN_NAME_LENGTH = 3;

  func isValidNameChar(c : Char) : Bool {
    c.isAlphabetic() or c.isDigit() or c.isWhitespace();
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };

    let trimmedName = profile.name.trim(#char(' '));
    let nameLength = trimmedName.size();

    if (nameLength < MIN_NAME_LENGTH) {
      Runtime.trap("Name must be at least 3 characters long");
    };

    if (nameLength > MAX_NAME_LENGTH) {
      Runtime.trap("Name must be no longer than 30 characters");
    };

    switch (trimmedName.chars().find(func(c) { not isValidNameChar(c) })) {
      case (null) {};
      case (?_) { Runtime.trap("Invalid characters in name") };
    };

    userProfiles.add(caller, { profile with name = trimmedName });
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  // Chat Room Management
  type RoomId = Nat;
  type RoomName = Text;

  type Message = {
    sender : Principal;
    content : Text;
    timestamp : Time.Time;
  };

  type Room = {
    id : RoomId;
    name : RoomName;
    messages : List.List<Message>;
  };

  type RoomUpdate = {
    id : Nat;
    name : RoomName;
    message : Text;
    sender : Principal;
    timestamp : Time.Time;
  };

  var nextRoomId : RoomId = 0;
  let rooms = Map.empty<RoomId, Room>();

  public query ({ caller }) func listRooms() : async [(RoomId, RoomName)] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can list rooms");
    };
    rooms.toArray().map(func((id, room)) { (id, room.name) });
  };

  public shared ({ caller }) func createRoom(name : Text) : async RoomId {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create rooms");
    };

    let roomId = nextRoomId;
    nextRoomId += 1;

    let newRoom : Room = {
      id = roomId;
      name;
      messages = List.empty<Message>();
    };

    rooms.add(roomId, newRoom);
    roomId;
  };

  public query ({ caller }) func getRoomMessages(roomId : RoomId) : async [Message] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can read messages");
    };

    switch (rooms.get(roomId)) {
      case (null) {
        Runtime.trap("Room not found");
      };
      case (?room) { room.messages.toArray() };
    };
  };

  public shared ({ caller }) func appendMessage(roomId : RoomId, content : Text) : async RoomUpdate {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can send messages");
    };

    switch (rooms.get(roomId)) {
      case (null) {
        Runtime.trap("Room not found");
      };
      case (?room) {
        let newMessage : Message = {
          sender = caller;
          content;
          timestamp = Time.now();
        };

        room.messages.add(newMessage);

        {
          id = roomId;
          name = room.name;
          message = content;
          sender = caller;
          timestamp = newMessage.timestamp;
        };
      };
    };
  };
};
