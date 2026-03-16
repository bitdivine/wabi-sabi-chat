import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, RoomId, Message } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.getCallerUserProfile();
      } catch (error: any) {
        // If unauthorized, return null (user needs to create profile)
        if (error?.message?.includes('Unauthorized')) {
          return null;
        }
        throw error;
      }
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
      // Also invalidate rooms to trigger auto-assignment check
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}

// Chat Room Queries
export function useListRooms() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Array<[RoomId, string]>>({
    queryKey: ['rooms'],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await actor.listRooms();
      } catch (error: any) {
        // Check if this is an authorization error
        if (error?.message?.includes('Unauthorized') || error?.message?.includes('Only users can')) {
          const authError = new Error(error.message);
          (authError as any).isAuthError = true;
          throw authError;
        }
        throw error;
      }
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useCreateRoom() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (name: string) => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.createRoom(name);
      } catch (error: any) {
        // Surface authorization errors clearly with the backend message
        if (error?.message?.includes('Unauthorized')) {
          throw new Error(error.message);
        }
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}

export function useGetRoomMessages(roomId: RoomId | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Message[]>({
    queryKey: ['messages', roomId?.toString()],
    queryFn: async () => {
      if (!actor || roomId === null) return [];
      try {
        return await actor.getRoomMessages(roomId);
      } catch (error: any) {
        if (error?.message?.includes('Unauthorized') || error?.message?.includes('Only users can')) {
          const authError = new Error(error.message);
          (authError as any).isAuthError = true;
          throw authError;
        }
        throw error;
      }
    },
    enabled: !!actor && !actorFetching && roomId !== null,
    retry: false,
  });
}

export function useAppendMessage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ roomId, content }: { roomId: RoomId; content: string }) => {
      if (!actor) throw new Error('Actor not available');
      try {
        return await actor.appendMessage(roomId, content);
      } catch (error: any) {
        // Surface authorization errors clearly with the backend message
        if (error?.message?.includes('Unauthorized')) {
          throw new Error(error.message);
        }
        throw error;
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['messages', variables.roomId.toString()] });
      // After successful message, also refresh rooms list to ensure user has access
      queryClient.invalidateQueries({ queryKey: ['rooms'] });
    },
  });
}
