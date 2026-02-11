import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, Message, ImageMetadata, PersonalityProfile, AssistantEntry, TextAnalysis } from '../backend';
import { Principal } from '@dfinity/principal';

// User Profile
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Messages
export function useSaveMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ content, analysis }: { content: string; analysis: TextAnalysis | null }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveMessage(content, analysis);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}

export function useGetMessages(user?: Principal) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['messages', user?.toString()],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.getMessages(user);
    },
    enabled: !!actor && !actorFetching && !!user,
  });
}

// Images
export function useUploadImage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ description, basicMetadata, userPrompt }: { description: string; basicMetadata: string; userPrompt: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.uploadImage(description, basicMetadata, userPrompt);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['images'] });
    },
  });
}

export function useGetImagesSorted(user?: Principal) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<ImageMetadata[]>({
    queryKey: ['images', user?.toString()],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.getImagesSorted(user);
    },
    enabled: !!actor && !actorFetching && !!user,
  });
}

// Personality
export function useSavePersonalityProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: PersonalityProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.savePersonalityProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['personality'] });
    },
  });
}

export function useGetMyPersonalityProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<PersonalityProfile | null>({
    queryKey: ['personality'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getMyPersonalityProfile();
    },
    enabled: !!actor && !actorFetching,
  });
}

// Assistant
export function useAskAssistant() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ question, answer }: { question: string; answer: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.askAssistant(question, answer);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['assistant'] });
    },
  });
}

export function useGetAssistantHistory(user?: Principal) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<AssistantEntry[]>({
    queryKey: ['assistant', user?.toString()],
    queryFn: async () => {
      if (!actor || !user) return [];
      return actor.getAssistantHistory(user);
    },
    enabled: !!actor && !actorFetching && !!user,
  });
}
