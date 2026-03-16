/**
 * Hook for room deep linking - DEPRECATED
 * Deep linking has been removed; this hook now returns a neutral state
 * to maintain backward compatibility during the transition.
 */
export interface RoomDeepLinkState {
  shouldAutoSelect: boolean;
  targetRoomId: string | null;
  error: 'not-found' | 'load-failed' | null;
}

/**
 * @deprecated Deep linking has been removed. This hook now always returns a neutral state.
 * Room selection is managed entirely through UI state.
 */
export function useRoomDeepLink(): RoomDeepLinkState {
  // Always return neutral state - no URL-based room selection
  return {
    shouldAutoSelect: false,
    targetRoomId: null,
    error: null,
  };
}
