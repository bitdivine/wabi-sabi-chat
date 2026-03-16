import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type RoomName = string;
export type Time = bigint;
export interface RoomUpdate {
    id: bigint;
    name: RoomName;
    sender: Principal;
    message: string;
    timestamp: Time;
}
export type RoomId = bigint;
export interface Message {
    content: string;
    sender: Principal;
    timestamp: Time;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    appendMessage(roomId: RoomId, content: string): Promise<RoomUpdate>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createRoom(name: string): Promise<RoomId>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getRoomMessages(roomId: RoomId): Promise<Array<Message>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    listRooms(): Promise<Array<[RoomId, RoomName]>>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
}
