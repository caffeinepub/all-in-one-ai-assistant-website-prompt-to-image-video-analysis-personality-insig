import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import VarArray "mo:core/VarArray";
import Principal "mo:core/Principal";
import Nat "mo:core/Nat";
import Int "mo:core/Int";
import Runtime "mo:core/Runtime";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Order "mo:core/Order";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // User Profile Type
  public type UserProfile = {
    name : Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Message and Image Analysis Types
  type Message = {
    content : Text;
    timestamp : Int;
    analysis : ?TextAnalysis;
  };

  type TextAnalysis = {
    sentiment : Text;
    keywords : [Text];
    summary : Text;
  };

  type ImageMetadata = {
    description : Text;
    timestamp : Int;
    basicMetadata : Text;
    userPrompt : Text;
  };

  // Personality Insights Types
  type PersonalityProfile = {
    openness : Nat;
    conscientiousness : Nat;
    extraversion : Nat;
    agreeableness : Nat;
    neuroticism : Nat;
    summary : Text;
  };

  // General Types
  public type AssistantEntry = {
    question : Text;
    answer : Text;
    timestamp : Int;
  };

  // Storage Maps
  let messages = Map.empty<Principal, [Message]>();
  let images = Map.empty<Principal, [ImageMetadata]>();
  let personalities = Map.empty<Principal, PersonalityProfile>();
  let assistantHistory = Map.empty<Principal, [AssistantEntry]>();

  // User Profile Management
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

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Message and Image Analysis APIs
  public shared ({ caller }) func saveMessage(content : Text, analysis : ?TextAnalysis) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save messages");
    };
    let newMessage : Message = {
      content;
      timestamp = Time.now();
      analysis;
    };
    let userMessages = switch (messages.get(caller)) {
      case (?msgs) { msgs };
      case (null) { [] };
    };
    messages.add(caller, [newMessage].concat(userMessages));
  };

  public query ({ caller }) func getMessages(user : Principal) : async [Message] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own messages");
    };
    switch (messages.get(user)) {
      case (?msgs) { msgs };
      case (null) { [] };
    };
  };

  func compareByTimestampRev(img1 : ImageMetadata, img2 : ImageMetadata) : Order.Order {
    Int.compare(img2.timestamp, img1.timestamp); // Descending order
  };

  public shared ({ caller }) func uploadImage(description : Text, basicMetadata : Text, userPrompt : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can upload images");
    };
    let newImage : ImageMetadata = {
      description;
      timestamp = Time.now();
      basicMetadata;
      userPrompt;
    };
    let userImages = switch (images.get(caller)) {
      case (?imgs) { imgs };
      case (null) { [] };
    };
    images.add(caller, [newImage].concat(userImages));
  };

  public query ({ caller }) func getImagesSorted(user : Principal) : async [ImageMetadata] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own images");
    };
    switch (images.get(user)) {
      case (?imgs) {
        let varArray = imgs.toVarArray<ImageMetadata>();
        varArray.sortInPlace(compareByTimestampRev);
        varArray.toArray();
      };
      case (null) { [] };
    };
  };

  // Personality Insights API
  public shared ({ caller }) func savePersonalityProfile(profile : PersonalityProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save personality profiles");
    };
    personalities.add(caller, profile);
  };

  public query ({ caller }) func getMyPersonalityProfile() : async ?PersonalityProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access personality profiles");
    };
    personalities.get(caller);
  };

  public query ({ caller }) func getPersonalityProfile(user : Principal) : async ?PersonalityProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own personality profile");
    };
    personalities.get(user);
  };

  // General Assistant Q&A API
  public shared ({ caller }) func askAssistant(question : Text, answer : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can use the assistant");
    };
    let entry : AssistantEntry = {
      question;
      answer;
      timestamp = Time.now();
    };
    let userHistory = switch (assistantHistory.get(caller)) {
      case (?hist) { hist };
      case (null) { [] };
    };
    assistantHistory.add(caller, [entry].concat(userHistory));
  };

  public query ({ caller }) func getAssistantHistory(user : Principal) : async [AssistantEntry] {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own assistant history");
    };
    switch (assistantHistory.get(user)) {
      case (?hist) { hist };
      case (null) { [] };
    };
  };
};
