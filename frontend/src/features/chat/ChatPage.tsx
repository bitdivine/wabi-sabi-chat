import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { MessageSquare, Send, Plus, Loader2, RefreshCw, AlertCircle, Leaf } from 'lucide-react';
import { useListRooms, useCreateRoom, useGetRoomMessages, useAppendMessage, useGetCallerUserProfile } from '../../hooks/useQueries';
import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useActor } from '../../hooks/useActor';
import { AuthControl } from '../../components/AuthControl';
import type { RoomId } from '../../backend';
import { JungleRoomPortalCard } from './components/JungleRoomPortalCard';

interface ChatPageProps {
  onProfileClick?: () => void;
}

export function ChatPage({ onProfileClick }: ChatPageProps) {
  const [selectedRoomId, setSelectedRoomId] = useState<RoomId | null>(null);
  const [newRoomName, setNewRoomName] = useState('');
  const [messageContent, setMessageContent] = useState('');

  const { identity } = useInternetIdentity();
  const { actor, isFetching: actorFetching } = useActor();
  const { data: rooms = [], isLoading: roomsLoading, error: roomsError, refetch: refetchRooms } = useListRooms();
  const { data: messages = [], isLoading: messagesLoading, error: messagesError, refetch: refetchMessages } = useGetRoomMessages(selectedRoomId);
  const { data: userProfile } = useGetCallerUserProfile();
  const createRoomMutation = useCreateRoom();
  const sendMessageMutation = useAppendMessage();

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const isActorReady = !!actor && !actorFetching;

  // Check if errors are authorization-related
  const roomsAuthError = roomsError && (roomsError as any).isAuthError;
  const messagesAuthError = messagesError && (messagesError as any).isAuthError;
  const hasAuthError = roomsAuthError || messagesAuthError;

  const selectedRoom = rooms.find(([id]) => id === selectedRoomId);

  // Auto-trigger room creation to initialize user access
  useEffect(() => {
    if (isAuthenticated && isActorReady && roomsAuthError && rooms.length === 0) {
      // User is authenticated but lacks permission - try creating a welcome room to trigger auto-assignment
      const initializeAccess = async () => {
        try {
          await createRoomMutation.mutateAsync('Welcome Portal');
        } catch (error) {
          console.error('Failed to initialize user access:', error);
        }
      };
      initializeAccess();
    }
  }, [isAuthenticated, isActorReady, roomsAuthError, rooms.length]);

  const handleCreateRoom = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim() || !isAuthenticated || !isActorReady) return;

    try {
      const roomId = await createRoomMutation.mutateAsync(newRoomName);
      setNewRoomName('');
      setSelectedRoomId(roomId);
    } catch (error: any) {
      console.error('Failed to create room:', error);
      // Error will be shown via mutation error state
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageContent.trim() || selectedRoomId === null || !isAuthenticated || !isActorReady) return;

    try {
      await sendMessageMutation.mutateAsync({
        roomId: selectedRoomId,
        content: messageContent,
      });
      setMessageContent('');
    } catch (error: any) {
      console.error('Failed to send message:', error);
      // Error will be shown via mutation error state
    }
  };

  const formatTimestamp = (timestamp: bigint) => {
    const date = new Date(Number(timestamp / 1_000_000n));
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const getUserName = (principal: string) => {
    return userProfile && principal === userProfile.name ? 'You' : principal.slice(0, 8) + '...';
  };

  // Show loading state while actor is initializing
  if (!isActorReady) {
    return (
      <div className="min-h-screen flex flex-col jungle-page-bg">
        <div className="flex-1 container mx-auto px-6 py-8 flex items-center justify-center">
          <div className="text-center space-y-4">
            <Loader2 className="w-12 h-12 animate-spin text-jungle-glow mx-auto" />
            <p className="text-jungle-foreground font-light tracking-wide">Connecting to the jungle...</p>
          </div>
        </div>
      </div>
    );
  }

  // Show permission error if user is authenticated but lacks access
  if (isAuthenticated && hasAuthError && !createRoomMutation.isPending) {
    return (
      <div className="min-h-screen flex flex-col jungle-page-bg">
        {/* Header with AuthControl */}
        <header className="border-b border-jungle-accent/30 backdrop-blur-xl bg-jungle-card/60 sticky top-0 z-50 shadow-jungle">
          <div className="container mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/30 flex items-center justify-center shadow-jungle-glow">
                  <Leaf className="w-4 h-4 text-jungle-glow" />
                </div>
                <h1 className="text-xl font-light tracking-wide text-jungle-foreground drop-shadow-lg">wabi-sabi-chat</h1>
              </div>
              <AuthControl onProfileClick={onProfileClick} />
            </div>
          </div>
        </header>

        <div className="flex-1 container mx-auto px-6 py-8">
          <div className="max-w-2xl mx-auto mt-12">
            <Alert className="backdrop-blur-md bg-jungle-card border-jungle-accent/40 shadow-jungle">
              <AlertCircle className="h-5 w-5 text-jungle-glow" />
              <AlertTitle className="text-jungle-foreground font-light tracking-wide text-lg">
                Access Initialization
              </AlertTitle>
              <AlertDescription className="text-jungle-foreground/80 font-light tracking-wide space-y-4">
                <p>
                  Your account is being set up for chat access. This usually happens automatically when you first interact with the chat.
                </p>
                <div className="flex gap-3 mt-4">
                  <Button
                    onClick={() => {
                      createRoomMutation.mutate('Welcome Portal');
                    }}
                    disabled={createRoomMutation.isPending}
                    className="font-light tracking-wide bg-jungle-primary hover:bg-jungle-primary-hover text-jungle-foreground shadow-jungle-glow"
                  >
                    {createRoomMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Initializing...
                      </>
                    ) : (
                      <>
                        <Leaf className="w-4 h-4 mr-2" />
                        Initialize Access
                      </>
                    )}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => refetchRooms()}
                    disabled={roomsLoading}
                    className="font-light tracking-wide border-jungle-accent/50 text-jungle-foreground hover:bg-jungle-accent/20"
                  >
                    <RefreshCw className={`w-4 h-4 mr-2 ${roomsLoading ? 'animate-spin' : ''}`} />
                    Retry
                  </Button>
                </div>
                {createRoomMutation.error && (
                  <p className="text-sm text-destructive mt-2">
                    {createRoomMutation.error.message}
                  </p>
                )}
              </AlertDescription>
            </Alert>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col jungle-page-bg">
      {/* Header with AuthControl */}
      <header className="border-b border-jungle-accent/30 backdrop-blur-xl bg-jungle-card/60 sticky top-0 z-50 shadow-jungle">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/30 flex items-center justify-center shadow-jungle-glow">
                <Leaf className="w-4 h-4 text-jungle-glow" />
              </div>
              <h1 className="text-xl font-light tracking-wide text-jungle-foreground drop-shadow-lg">wabi-sabi-chat</h1>
            </div>
            <AuthControl onProfileClick={onProfileClick} />
          </div>
        </div>
      </header>

      <div className="flex-1 container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-light tracking-wide text-foreground mb-2 drop-shadow-lg">
            Jungle Chat Portals
          </h1>
          <p className="text-muted-foreground font-light tracking-wide drop-shadow">
            Discover hidden rooms through mystical portals
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Room List - Jungle Portal Discovery */}
          <Card className="backdrop-blur-md bg-jungle-card border-jungle-accent/30 shadow-jungle">
            <CardHeader>
              <CardTitle className="font-light tracking-wide flex items-center gap-2 text-jungle-foreground">
                <MessageSquare className="w-5 h-5" />
                Portal Discovery
              </CardTitle>
              <CardDescription className="font-light tracking-wide text-jungle-muted">
                Enter a portal to explore
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Create Room Form */}
              <form onSubmit={handleCreateRoom} className="space-y-2">
                <Input
                  placeholder="Name your portal..."
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  className="font-light bg-jungle-input/80 border-jungle-accent/40 text-jungle-foreground placeholder:text-jungle-muted"
                  disabled={createRoomMutation.isPending || !isAuthenticated || !isActorReady}
                />
                <Button
                  type="submit"
                  size="sm"
                  className="w-full font-light tracking-wide bg-jungle-primary hover:bg-jungle-primary-hover text-jungle-foreground shadow-jungle-glow"
                  disabled={createRoomMutation.isPending || !newRoomName.trim() || !isAuthenticated || !isActorReady}
                >
                  {createRoomMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Creating Portal...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4 mr-2" />
                      Create Portal
                    </>
                  )}
                </Button>
                {createRoomMutation.error && (
                  <p className="text-xs text-destructive font-light">
                    {createRoomMutation.error.message}
                  </p>
                )}
              </form>

              <Separator className="opacity-30 bg-jungle-accent/30" />

              {/* Room List - Portal Grid */}
              <ScrollArea className="h-[400px]">
                {roomsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-jungle-muted" />
                  </div>
                ) : rooms.length === 0 ? (
                  <p className="text-sm text-jungle-muted font-light text-center py-8">
                    No portals discovered yet. Create one to begin your journey.
                  </p>
                ) : (
                  <div className="space-y-3">
                    {rooms.map(([id, name]) => (
                      <JungleRoomPortalCard
                        key={id.toString()}
                        roomId={id}
                        roomName={name}
                        isSelected={selectedRoomId === id}
                        onClick={() => setSelectedRoomId(id)}
                      />
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Messages Area */}
          <Card className="md:col-span-2 backdrop-blur-md bg-jungle-card border-jungle-accent/30 shadow-jungle">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="font-light tracking-wide text-jungle-foreground">
                    {selectedRoom ? selectedRoom[1] : 'Select a portal'}
                  </CardTitle>
                  <CardDescription className="font-light tracking-wide text-jungle-muted">
                    {selectedRoom ? 'Communicate through the portal' : 'Choose a portal to enter'}
                  </CardDescription>
                </div>
                {selectedRoomId !== null && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => refetchMessages()}
                    disabled={messagesLoading}
                    className="font-light hover:bg-jungle-accent/20 text-jungle-foreground"
                  >
                    <RefreshCw className={`w-4 h-4 ${messagesLoading ? 'animate-spin' : ''}`} />
                  </Button>
                )}
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {selectedRoomId === null ? (
                <div className="flex items-center justify-center h-[400px] text-jungle-muted font-light">
                  <div className="text-center space-y-2">
                    <MessageSquare className="w-12 h-12 mx-auto opacity-50" />
                    <p>Select a portal to begin your journey</p>
                  </div>
                </div>
              ) : (
                <>
                  {/* Messages */}
                  <ScrollArea className="h-[400px] pr-4">
                    {messagesLoading ? (
                      <div className="flex items-center justify-center py-8">
                        <Loader2 className="w-6 h-6 animate-spin text-jungle-muted" />
                      </div>
                    ) : messagesAuthError ? (
                      <div className="flex items-center justify-center py-8">
                        <Alert className="backdrop-blur-md bg-jungle-card/80 border-jungle-accent/40">
                          <AlertCircle className="h-4 w-4 text-jungle-glow" />
                          <AlertTitle className="text-jungle-foreground font-light text-sm">
                            Permission Required
                          </AlertTitle>
                          <AlertDescription className="text-jungle-foreground/80 font-light text-xs">
                            You need permission to view messages in this room.
                          </AlertDescription>
                        </Alert>
                      </div>
                    ) : messages.length === 0 ? (
                      <p className="text-sm text-jungle-muted font-light text-center py-8">
                        No messages yet. Be the first to send one through the portal!
                      </p>
                    ) : (
                      <div className="space-y-4">
                        {messages.map((message, index) => (
                          <div
                            key={index}
                            className="bg-jungle-message rounded-lg p-4 border border-jungle-accent/20 shadow-sm"
                          >
                            <div className="flex items-baseline justify-between mb-2">
                              <span className="text-sm font-medium text-jungle-foreground">
                                {getUserName(message.sender.toString())}
                              </span>
                              <span className="text-xs text-jungle-muted font-light">
                                {formatTimestamp(message.timestamp)}
                              </span>
                            </div>
                            <p className="text-sm text-jungle-foreground/90 font-light leading-relaxed">
                              {message.content}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </ScrollArea>

                  <Separator className="opacity-30 bg-jungle-accent/30" />

                  {/* Message Input */}
                  <form onSubmit={handleSendMessage} className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Send through the portal..."
                        value={messageContent}
                        onChange={(e) => setMessageContent(e.target.value)}
                        className="font-light bg-jungle-input/80 border-jungle-accent/40 text-jungle-foreground placeholder:text-jungle-muted"
                        disabled={sendMessageMutation.isPending || !isAuthenticated || !isActorReady}
                      />
                      <Button
                        type="submit"
                        size="icon"
                        disabled={sendMessageMutation.isPending || !messageContent.trim() || !isAuthenticated || !isActorReady}
                        className="shrink-0 bg-jungle-primary hover:bg-jungle-primary-hover shadow-jungle-glow"
                      >
                        {sendMessageMutation.isPending ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <Send className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                    {sendMessageMutation.error && (
                      <p className="text-xs text-destructive font-light">
                        {sendMessageMutation.error.message}
                      </p>
                    )}
                  </form>
                </>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
