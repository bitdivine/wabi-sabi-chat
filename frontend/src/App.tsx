import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Leaf, Sparkles, Wind, MessageSquare, QrCode as QrCodeIcon } from 'lucide-react';
import { AuthControl } from './components/AuthControl';
import { ProfileSetup } from './components/ProfileSetup';
import { ProfileSettingsDialog } from './components/ProfileSettingsDialog';
import { ChatPage } from './features/chat/ChatPage';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { Toaster } from '@/components/ui/sonner';
import { QRCode } from './components/QRCode';

export default function App() {
  const [showChat, setShowChat] = useState(false);
  const [showProfileSettings, setShowProfileSettings] = useState(false);
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = identity && !identity.getPrincipal().isAnonymous();
  const showProfileSetup = Boolean(isAuthenticated && !profileLoading && isFetched && userProfile === null);

  const qrCodeUrl = 'https://clean-gray-h9m-draft.dev.caffeine.xyz';

  // Auto-navigate to chat when authenticated with profile
  useEffect(() => {
    if (isAuthenticated && userProfile && isFetched && !profileLoading) {
      setShowChat(true);
    }
  }, [isAuthenticated, userProfile, isFetched, profileLoading]);

  const handleProfileClick = () => {
    setShowProfileSettings(true);
  };

  if (isAuthenticated && userProfile && showChat) {
    return (
      <>
        <Toaster />
        <ProfileSettingsDialog 
          open={showProfileSettings} 
          onOpenChange={setShowProfileSettings}
        />
        <ChatPage onProfileClick={handleProfileClick} />
      </>
    );
  }

  return (
    <>
      <Toaster />
      <ProfileSetup open={showProfileSetup} />
      <ProfileSettingsDialog 
        open={showProfileSettings} 
        onOpenChange={setShowProfileSettings}
      />
      <div className="min-h-screen flex flex-col relative overflow-hidden">
        {/* Jungle Background Layers */}
        <div className="fixed inset-0 z-0">
          {/* Base jungle background */}
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: "url('/assets/generated/jungle-background.dim_1920x1080.png')" }}
          />
          
          {/* Atmospheric gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-jungle-bg/60 via-jungle-bg/40 to-jungle-bg/70" />
          
          {/* Hanging lianas overlay with sway animation */}
          <div 
            className="absolute inset-0 bg-cover bg-top bg-no-repeat opacity-40 animate-sway"
            style={{ backgroundImage: "url('/assets/generated/jungle-lianas-overlay.dim_1920x1080.png')" }}
          />
          
          {/* Mist layers */}
          <div className="absolute inset-0 jungle-mist opacity-30" />
          <div className="absolute inset-0 jungle-mist opacity-20" style={{ animationDelay: '4s' }} />
          
          {/* Fern frame corners */}
          <div 
            className="absolute top-0 left-0 w-64 h-64 bg-contain bg-no-repeat opacity-50"
            style={{ backgroundImage: "url('/assets/generated/jungle-ferns-frame.dim_512x512.png')" }}
          />
          <div 
            className="absolute top-0 right-0 w-64 h-64 bg-contain bg-no-repeat opacity-50 transform scale-x-[-1]"
            style={{ backgroundImage: "url('/assets/generated/jungle-ferns-frame.dim_512x512.png')" }}
          />
          <div 
            className="absolute bottom-0 left-0 w-64 h-64 bg-contain bg-no-repeat opacity-40 transform scale-y-[-1]"
            style={{ backgroundImage: "url('/assets/generated/jungle-ferns-frame.dim_512x512.png')" }}
          />
          <div 
            className="absolute bottom-0 right-0 w-64 h-64 bg-contain bg-no-repeat opacity-40 transform scale-[-1]"
            style={{ backgroundImage: "url('/assets/generated/jungle-ferns-frame.dim_512x512.png')" }}
          />
        </div>

        {/* Content Layer */}
        <div className="relative z-10 flex flex-col min-h-screen">
          {/* Header */}
          <header className="border-b border-jungle-accent/30 backdrop-blur-xl bg-jungle-card/60 sticky top-0 z-50 shadow-jungle">
            <div className="container mx-auto px-6 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/30 flex items-center justify-center shadow-jungle-glow">
                    <Leaf className="w-4 h-4 text-jungle-glow" />
                  </div>
                  <h1 className="text-xl font-light tracking-wide text-jungle-foreground drop-shadow-lg">wabi-sabi-chat</h1>
                </div>
                <nav className="flex items-center gap-4">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="font-light tracking-wide text-jungle-foreground hover:bg-jungle-accent/20"
                    onClick={() => setShowChat(false)}
                  >
                    Home
                  </Button>
                  {isAuthenticated && userProfile && (
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="font-light tracking-wide text-jungle-foreground hover:bg-jungle-accent/20"
                      onClick={() => setShowChat(true)}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Chat
                    </Button>
                  )}
                  <a
                    href={qrCodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`QR code linking to ${qrCodeUrl}`}
                    className="flex items-center justify-center p-2 rounded-md bg-white backdrop-blur-sm border border-jungle-accent/30 shadow-jungle hover:shadow-jungle-glow transition-all duration-300 hover:scale-105"
                  >
                    <QRCode value={qrCodeUrl} size={32} />
                  </a>
                  <AuthControl onProfileClick={handleProfileClick} />
                </nav>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1">
            {/* Hero Section */}
            <section className="relative overflow-hidden">
              {/* Readability scrim */}
              <div className="absolute inset-0 bg-gradient-to-b from-jungle-bg/50 via-jungle-bg/30 to-jungle-bg/50 backdrop-blur-sm pointer-events-none" />
              
              <div className="container mx-auto px-6 py-24 relative">
                <div className="max-w-3xl mx-auto text-center space-y-8">
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-jungle-card/60 backdrop-blur-md border border-jungle-accent/40 shadow-jungle-glow">
                    <Wind className="w-4 h-4 text-jungle-glow animate-pulse-slow" />
                    <span className="text-sm font-light tracking-wide text-jungle-foreground drop-shadow">
                      Where nature meets conversation
                    </span>
                  </div>
                  
                  <h2 className="text-5xl md:text-6xl font-extralight tracking-tight text-jungle-foreground leading-tight drop-shadow-lg">
                    Step into the
                    <span className="block mt-2 bg-gradient-to-r from-jungle-glow via-jungle-primary to-jungle-glow bg-clip-text text-transparent animate-gradient drop-shadow-2xl">
                      YYY Jungle Portal
                    </span>
                  </h2>
                  
                  <p className="text-lg font-light text-jungle-foreground/90 leading-relaxed max-w-2xl mx-auto tracking-wide drop-shadow bg-jungle-card/40 backdrop-blur-sm rounded-lg p-4 border border-jungle-accent/20">
                    A mystical realm where dense foliage frames fleeting moments and conversations bloom like rare orchids in the canopy.
                  </p>
                  
                  <div className="flex items-center justify-center gap-4 pt-4">
                    {isAuthenticated && userProfile ? (
                      <Button 
                        size="lg" 
                        className="font-light tracking-wide bg-jungle-primary hover:bg-jungle-primary-hover text-jungle-foreground shadow-jungle-glow-strong transition-all duration-500 hover:scale-105"
                        onClick={() => setShowChat(true)}
                      >
                        <MessageSquare className="w-4 h-4 mr-2" />
                        Enter the Jungle
                      </Button>
                    ) : (
                      <Button 
                        size="lg" 
                        className="font-light tracking-wide bg-jungle-primary/60 text-jungle-foreground shadow-jungle-glow"
                        disabled
                      >
                        <Leaf className="w-4 h-4 mr-2" />
                        Sign in to Explore
                      </Button>
                    )}
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="font-light tracking-wide border-jungle-accent/50 text-jungle-foreground hover:bg-jungle-accent/20 backdrop-blur-sm bg-jungle-card/40"
                    >
                      Learn More
                    </Button>
                  </div>
                </div>
              </div>
            </section>

            <Separator className="opacity-30 bg-jungle-accent/40" />

            {/* QR Code Section */}
            <section className="py-16 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-jungle-accent/10 to-transparent opacity-60 pointer-events-none" />
              
              <div className="container mx-auto px-6 relative">
                <div className="max-w-md mx-auto">
                  <Card className="backdrop-blur-md bg-jungle-card/70 border-jungle-accent/40 shadow-jungle hover:shadow-jungle-glow-strong transition-all duration-500">
                    <CardHeader className="text-center pb-4">
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/30 flex items-center justify-center mb-4 shadow-jungle-glow mx-auto animate-pulse-slow">
                        <QrCodeIcon className="w-6 h-6 text-jungle-glow" />
                      </div>
                      <CardTitle className="font-light tracking-wide text-xl text-jungle-foreground">Share the Portal</CardTitle>
                      <CardDescription className="font-light tracking-wide text-jungle-muted">
                        Scan to discover this jungle realm
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center space-y-4">
                      <div className="p-4 rounded-lg bg-white border border-jungle-accent/30 shadow-jungle">
                        <QRCode value={qrCodeUrl} size={224} />
                      </div>
                      <p className="text-xs font-light text-jungle-muted tracking-wide text-center max-w-xs">
                        Point your camera at the code to enter the jungle on your device
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            <Separator className="opacity-30 bg-jungle-accent/40" />

            {/* Features Section */}
            <section className="py-24 relative">
              <div className="absolute inset-0 bg-gradient-to-b from-jungle-accent/10 via-transparent to-jungle-primary/10 opacity-50 pointer-events-none" />
              
              <div className="container mx-auto px-6 relative">
                <div className="text-center mb-16 space-y-4">
                  <h3 className="text-3xl font-light tracking-wide text-jungle-foreground drop-shadow-lg">
                    Crafted by Nature
                  </h3>
                  <p className="text-jungle-foreground/80 font-light tracking-wide max-w-xl mx-auto bg-jungle-card/40 backdrop-blur-sm rounded-lg p-3 border border-jungle-accent/20">
                    Every element inspired by the lush, organic beauty of the tropical canopy.
                  </p>
                </div>
                
                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                  <Card className="backdrop-blur-md bg-jungle-card/70 border-jungle-accent/40 hover:border-jungle-glow/60 transition-all duration-500 shadow-jungle hover:shadow-jungle-glow-strong group hover:scale-105">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/30 flex items-center justify-center mb-4 shadow-jungle-glow group-hover:scale-110 transition-transform duration-500 animate-pulse-slow">
                        <Sparkles className="w-6 h-6 text-jungle-glow" />
                      </div>
                      <CardTitle className="font-light tracking-wide text-jungle-foreground">Bioluminescent Glow</CardTitle>
                      <CardDescription className="font-light tracking-wide text-jungle-muted">
                        Soft light filtering through dense foliage
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="font-light text-sm text-jungle-foreground/80 leading-relaxed">
                      Gentle glows and organic gradients create an atmosphere of mystical wonder, like fireflies dancing in the undergrowth.
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-md bg-jungle-card/70 border-jungle-accent/40 hover:border-jungle-glow/60 transition-all duration-500 shadow-jungle hover:shadow-jungle-glow-strong group hover:scale-105">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-jungle-accent/40 to-jungle-primary/30 flex items-center justify-center mb-4 shadow-jungle-glow group-hover:scale-110 transition-transform duration-500 animate-pulse-slow">
                        <Wind className="w-6 h-6 text-jungle-glow" />
                      </div>
                      <CardTitle className="font-light tracking-wide text-jungle-foreground">Living Atmosphere</CardTitle>
                      <CardDescription className="font-light tracking-wide text-jungle-muted">
                        Breathing life into every interaction
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="font-light text-sm text-jungle-foreground/80 leading-relaxed">
                      Drifting mist and swaying vines embody the humid, vibrant essence of a tropical paradise in constant motion.
                    </CardContent>
                  </Card>

                  <Card className="backdrop-blur-md bg-jungle-card/70 border-jungle-accent/40 hover:border-jungle-glow/60 transition-all duration-500 shadow-jungle hover:shadow-jungle-glow-strong group hover:scale-105">
                    <CardHeader>
                      <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/40 flex items-center justify-center mb-4 shadow-jungle-glow group-hover:scale-110 transition-transform duration-500 animate-pulse-slow">
                        <Leaf className="w-6 h-6 text-jungle-glow" />
                      </div>
                      <CardTitle className="font-light tracking-wide text-jungle-foreground">Organic Flow</CardTitle>
                      <CardDescription className="font-light tracking-wide text-jungle-muted">
                        Natural transitions that feel alive
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="font-light text-sm text-jungle-foreground/80 leading-relaxed">
                      Every interaction flows like water over moss-covered stones, creating a seamless and immersive experience.
                    </CardContent>
                  </Card>
                </div>
              </div>
            </section>

            <Separator className="opacity-30 bg-jungle-accent/40" />

            {/* CTA Section */}
            <section className="py-24 relative">
              <div className="absolute inset-0 bg-gradient-radial from-jungle-glow/20 via-transparent to-jungle-accent/20 opacity-60 pointer-events-none" />
              
              <div className="container mx-auto px-6 relative">
                <div className="max-w-2xl mx-auto text-center space-y-8">
                  <h3 className="text-4xl font-light tracking-wide text-jungle-foreground drop-shadow-lg">
                    Discover Your Portal
                  </h3>
                  <p className="text-lg font-light text-jungle-foreground/90 leading-relaxed tracking-wide bg-jungle-card/40 backdrop-blur-sm rounded-lg p-4 border border-jungle-accent/20">
                    Venture into a world where lush greenery frames every conversation, where the canopy whispers secrets and connections bloom.
                  </p>
                  {isAuthenticated && userProfile ? (
                    <Button 
                      size="lg" 
                      className="font-light tracking-wide bg-jungle-primary hover:bg-jungle-primary-hover text-jungle-foreground shadow-jungle-glow-strong transition-all duration-500 hover:scale-105"
                      onClick={() => setShowChat(true)}
                    >
                      <MessageSquare className="w-4 h-4 mr-2" />
                      Begin Your Journey
                    </Button>
                  ) : (
                    <p className="text-sm text-jungle-muted font-light bg-jungle-card/40 backdrop-blur-sm rounded-lg p-3 border border-jungle-accent/20">
                      Sign in to explore the jungle portals
                    </p>
                  )}
                </div>
              </div>
            </section>
          </main>

          {/* Footer */}
          <footer className="border-t border-jungle-accent/30 backdrop-blur-xl bg-jungle-card/60 mt-auto shadow-jungle">
            <div className="container mx-auto px-6 py-8">
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md bg-gradient-to-br from-jungle-primary/40 to-jungle-accent/30 flex items-center justify-center shadow-jungle-glow">
                    <Leaf className="w-3 h-3 text-jungle-glow" />
                  </div>
                  <span className="text-sm font-light tracking-wide text-jungle-foreground">
                    wabi-sabi-chat
                  </span>
                </div>
                <p className="text-sm font-light tracking-wide text-jungle-muted">
                  © 2025. Built with love using{' '}
                  <a 
                    href="https://caffeine.ai" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-jungle-glow hover:text-jungle-primary transition-colors underline-offset-4 hover:underline"
                  >
                    caffeine.ai
                  </a>
                </p>
              </div>
            </div>
          </footer>
        </div>
      </div>
    </>
  );
}
