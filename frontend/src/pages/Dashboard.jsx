import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  Heart,
  Shuffle,
  Repeat,
  Music,
  Search,
  Library,
  Compass,
  Settings,
  Plus,
  Download,
  Share2,
  Menu,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useTheme } from "@/components/ThemeProvider";
import Sidebar from "@/components/Sidebar";
import MobileSidebar from "@/components/MobileSidebar";
import MobileBottomNav from "@/components/MobileBottomNav";
import MusicPlayer from "@/components/MusicPlayer";
import NowPlaying from "@/components/NowPlaying";

const Dashboard = () => {
  const { theme } = useTheme();
  const [currentTrack, setCurrentTrack] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [recentTracks, setRecentTracks] = useState([]);
  const [recommendedPlaylists, setRecommendedPlaylists] = useState([]);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Demo data - will be replaced with real API calls
  const demoTrack = {
    id: "1",
    name: "Welcome to Melo",
    artist: "Demo Artist",
    album: "Getting Started",
    duration_ms: 180000,
    image_url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop",
    preview_url: null
  };

  const demoPlaylists = [
    {
      id: "1",
      name: "Chill Vibes",
      description: "Perfect for relaxation",
      image: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&h=200&fit=crop",
      trackCount: 25
    },
    {
      id: "2", 
      name: "Focus Flow",
      description: "Music for deep work",
      image: "https://images.unsplash.com/photo-1571974599782-87624638275f?w=200&h=200&fit=crop",
      trackCount: 18
    },
    {
      id: "3",
      name: "Energy Boost", 
      description: "High energy tracks",
      image: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop",
      trackCount: 32
    }
  ];

  const demoRecentTracks = [
    {
      id: "1",
      name: "Midnight City",
      artist: "M83",
      album: "Hurry Up, We're Dreaming",
      image_url: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=50&h=50&fit=crop",
      duration: "4:01"
    },
    {
      id: "2", 
      name: "Synthwave Dreams",
      artist: "Neon Lights",
      album: "Digital Horizon",
      image_url: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=50&h=50&fit=crop",
      duration: "3:45"
    },
    {
      id: "3",
      name: "Ocean Waves",
      artist: "Ambient Collective", 
      album: "Nature Sounds",
      image_url: "https://images.unsplash.com/photo-1571974599782-87624638275f?w=50&h=50&fit=crop",
      duration: "5:12"
    }
  ];

  useEffect(() => {
    setCurrentTrack(demoTrack);
    setRecentTracks(demoRecentTracks);
    setRecommendedPlaylists(demoPlaylists);

    // Check if mobile
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobile && (
        <MobileSidebar 
          isOpen={isMobileSidebarOpen}
          onClose={() => setIsMobileSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-background/80 backdrop-blur-md border-b px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center space-x-3 sm:space-x-4"
            >
              {isMobile && (
                <Button 
                  variant="ghost" 
                  size="sm"
                  onClick={() => setIsMobileSidebarOpen(true)}
                  className="md:hidden"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              )}
              <Music className="w-6 h-6 sm:w-8 sm:h-8 text-purple-500" />
              <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                Melo
              </h1>
            </motion.div>

            <div className="flex items-center space-x-2 sm:space-x-4">
              <div className="relative hidden sm:block">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input 
                  placeholder="Search songs, artists, albums..."
                  className="pl-10 w-60 lg:w-80 bg-background/50"
                />
              </div>
              <Button variant="ghost" size="sm" className="sm:hidden">
                <Search className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" className="hidden sm:flex">
                <Settings className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="flex-1 flex overflow-hidden">
          {/* Content */}
          <main className="flex-1 overflow-auto p-4 sm:p-6 space-y-6 sm:space-y-8 pb-24 md:pb-6">
            {/* Welcome Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-2 sm:space-y-4"
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                Good afternoon! 🎵
              </h2>
              <p className="text-muted-foreground text-base sm:text-lg">
                Discover your perfect soundtrack for today
              </p>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
            >
              <Card className="bg-gradient-to-br from-purple-500 to-pink-600 border-0 text-white cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
                  <Heart className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                  <span className="font-semibold text-sm sm:text-base">Liked Songs</span>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 border-0 text-white cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
                  <Download className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                  <span className="font-semibold text-sm sm:text-base">Downloaded</span>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-emerald-600 border-0 text-white cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
                  <Plus className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                  <span className="font-semibold text-sm sm:text-base">Create Playlist</span>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500 to-red-600 border-0 text-white cursor-pointer hover:scale-105 active:scale-95 transition-transform">
                <CardContent className="p-3 sm:p-4 flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-3 text-center sm:text-left">
                  <Compass className="w-5 h-5 sm:w-6 sm:h-6 flex-shrink-0" />
                  <span className="font-semibold text-sm sm:text-base">Discover</span>
                </CardContent>
              </Card>
            </motion.div>

            {/* Recommended Playlists */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg sm:text-xl font-bold">Made for you</h3>
                <Button variant="ghost" size="sm" className="text-sm">View all</Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                {recommendedPlaylists.map((playlist, index) => (
                  <motion.div
                    key={playlist.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                  >
                    <Card className="cursor-pointer hover:bg-accent/50 active:scale-95 transition-all group">
                      <CardContent className="p-3 sm:p-4">
                        <div className="relative">
                          <img
                            src={playlist.image}
                            alt={playlist.name}
                            className="w-full h-32 sm:h-48 object-cover rounded-md mb-3 sm:mb-4"
                          />
                          <Button
                            size="sm"
                            className="absolute bottom-2 right-2 rounded-full opacity-0 group-hover:opacity-100 sm:opacity-100 transition-opacity shadow-lg w-8 h-8 sm:w-10 sm:h-10"
                          >
                            <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                          </Button>
                        </div>
                        <h4 className="font-semibold mb-1 text-sm sm:text-base line-clamp-1">{playlist.name}</h4>
                        <p className="text-xs sm:text-sm text-muted-foreground mb-2 line-clamp-2">{playlist.description}</p>
                        <Badge variant="secondary" className="text-xs">{playlist.trackCount} tracks</Badge>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Recently Played */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              <h3 className="text-lg sm:text-xl font-bold">Recently played</h3>

              <Card>
                <CardContent className="p-0">
                  {demoRecentTracks.map((track, index) => (
                    <div key={track.id}>
                      <div className="flex items-center space-x-3 sm:space-x-4 p-3 sm:p-4 hover:bg-accent/50 active:bg-accent/70 cursor-pointer group">
                        <img
                          src={track.image_url}
                          alt={track.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded-md flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm sm:text-base truncate">{track.name}</h4>
                          <p className="text-xs sm:text-sm text-muted-foreground truncate">{track.artist}</p>
                        </div>
                        <div className="text-xs sm:text-sm text-muted-foreground hidden sm:block">
                          {track.duration}
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          className="opacity-0 group-hover:opacity-100 sm:opacity-100 transition-opacity w-8 h-8 sm:w-10 sm:h-10"
                        >
                          <Play className="w-3 h-3 sm:w-4 sm:h-4" />
                        </Button>
                      </div>
                      {index < demoRecentTracks.length - 1 && <Separator />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            </motion.div>
          </main>

          {/* Right Sidebar - Now Playing - Desktop Only */}
          {currentTrack && !isMobile && <NowPlaying track={currentTrack} />}
        </div>

        {/* Bottom Music Player - Desktop */}
        <div className="hidden md:block">
          <MusicPlayer 
            currentTrack={currentTrack}
            isPlaying={isPlaying}
            onPlayPause={() => setIsPlaying(!isPlaying)}
          />
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && <MobileBottomNav currentTrack={currentTrack} isPlaying={isPlaying} onPlayPause={() => setIsPlaying(!isPlaying)} />}
    </div>
  );
};

export default Dashboard;