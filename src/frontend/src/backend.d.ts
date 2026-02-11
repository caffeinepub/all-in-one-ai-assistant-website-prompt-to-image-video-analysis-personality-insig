import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ImageMetadata {
    basicMetadata: string;
    description: string;
    userPrompt: string;
    timestamp: bigint;
}
export interface TextAnalysis {
    sentiment: string;
    keywords: Array<string>;
    summary: string;
}
export interface Message {
    content: string;
    timestamp: bigint;
    analysis?: TextAnalysis;
}
export interface AssistantEntry {
    question: string;
    answer: string;
    timestamp: bigint;
}
export interface UserProfile {
    name: string;
}
export interface PersonalityProfile {
    conscientiousness: bigint;
    neuroticism: bigint;
    summary: string;
    agreeableness: bigint;
    extraversion: bigint;
    openness: bigint;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    askAssistant(question: string, answer: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    getAssistantHistory(user: Principal): Promise<Array<AssistantEntry>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getImagesSorted(user: Principal): Promise<Array<ImageMetadata>>;
    getMessages(user: Principal): Promise<Array<Message>>;
    getMyPersonalityProfile(): Promise<PersonalityProfile | null>;
    getPersonalityProfile(user: Principal): Promise<PersonalityProfile | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveMessage(content: string, analysis: TextAnalysis | null): Promise<void>;
    savePersonalityProfile(profile: PersonalityProfile): Promise<void>;
    uploadImage(description: string, basicMetadata: string, userPrompt: string): Promise<void>;
}
