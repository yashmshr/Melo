import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Search, 
  Library, 
  Compass,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Heart,
  MoreHorizontal,
  ChevronUp,
  X
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Slider } from "@/components/ui/slider";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const MobileBottomNav = ({ currentTrack, isPlaying, onPlayPause }) => {
  const location = useLocation();
  const [showMiniPlayer, setShowMiniPlayer] = useState(true);
  const [showFullPlayer, setShowFullPlayer] = useState(false);

  const navItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Search", href: "/search" },
    { icon: Library, label: "Library", href: "/library" },
    { icon: Compass, label: "Discover", href: "/discover" },
  ];

  const NavButton = ({ item }) => {
    const isActive = location.pathname === item.href;
    return (
      <Link to={item.href} className="flex-1">
        <Button
          variant="ghost"
          className="w-full h-full flex flex-col items-center justify-center space-y-1 py-2"
        >
          <item.icon 
            className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`}
          />
          <span className={`text-xs ${isActive ? 'text-primary font-medium' : 'text-muted-foreground'}`}>
            {item.label}
          </span>
        </Button>
      </Link>
    );
  };

  const MiniPlayer = () => (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      exit={{ y: 100 }}
      className="bg-background/95 backdrop-blur-md border-t px-4 py-3"
    >
      <div className="flex items-center space-x-3 mb-3">
        <img
          src={currentTrack.image_url || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=50&h=50&fit=crop"}
          alt={currentTrack.name}
          className="w-10 h-10 rounded-md"
        />
        <div className="flex-1 min-w-0" onClick={() => setShowFullPlayer(true)}>
          <h4 className="font-medium text-sm truncate">{currentTrack.name}</h4>
          <p className="text-xs text-muted-foreground truncate">{currentTrack.artist}</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
            <Heart className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
            <SkipBack className="w-4 h-4" />
          </Button>
          <Button
            onClick={onPlayPause}
            size="sm"
            className="rounded-full w-8 h-8 p-0"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4 ml-0.5" />
            )}
          </Button>
          <Button variant="ghost" size="sm" className="w-8 h-8 p-0">
            <SkipForward className="w-4 h-4" />
          </Button>
        </div>
      </div>
      
      {/* Progress bar */}
      <div className="mb-3">
        <Slider
          value={[30]}
          max={100}
          step={0.1}
          className="cursor-pointer"
        />
      </div>
    </motion.div>
  );

  const FullPlayer = () => (
    <motion.div
      initial={{ y: "100%" }}
      animate={{ y: 0 }}
      exit={{ y: "100%" }}
      transition={{ type: "spring", damping: 25, stiffness: 200 }}
      className="fixed inset-0 bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900 z-50 flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-background/10 backdrop-blur-md">
        <Button variant="ghost" size="sm" onClick={() => setShowFullPlayer(false)}>
          <ChevronUp className="w-5 h-5" />
        </Button>
        <div className="text-center">
          <p className="text-sm font-medium">Now Playing</p>
        </div>
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="w-5 h-5" />
        </Button>
      </div>

      {/* Album Art */}
      <div className="flex-1 flex flex-col items-center justify-center p-8">
        <div className="relative mb-8">
          <img
            src={currentTrack.image_url || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"}
            alt={currentTrack.name}
            className="w-72 h-72 rounded-2xl shadow-2xl"
          />
          {/* Visualizer bars */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-center space-x-1">
            {Array.from({ length: 15 }).map((_, i) => (
              <motion.div
                key={i}
                className="bg-white/80 rounded-full"
                style={{ width: "3px" }}
                animate={{
                  height: [4, Math.random() * 20 + 4, 4],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
        </div>

        {/* Track Info */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold mb-2 text-white">{currentTrack.name}</h2>
          <p className="text-lg text-gray-300">{currentTrack.artist}</p>
          <p className="text-sm text-gray-400 mt-1">{currentTrack.album}</p>
        </div>

        {/* Progress */}
        <div className="w-full mb-8">
          <Slider
            value={[30]}
            max={100}
            step={0.1}
            className="cursor-pointer mb-2"
          />
          <div className="flex justify-between text-xs text-gray-400">
            <span>1:23</span>
            <span>3:45</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center space-x-8">
          <Button variant="ghost" size="lg" className="text-white">
            <SkipBack className="w-8 h-8" />
          </Button>
          
          <Button
            onClick={onPlayPause}
            size="lg"
            className="rounded-full w-16 h-16 bg-white text-black hover:bg-gray-200"
          >
            {isPlaying ? (
              <Pause className="w-8 h-8" />
            ) : (
              <Play className="w-8 h-8 ml-1" />
            )}
          </Button>
          
          <Button variant="ghost" size="lg" className="text-white">
            <SkipForward className="w-8 h-8" />
          </Button>
        </div>

        {/* Secondary Controls */}
        <div className="flex items-center justify-between w-full mt-8 px-4">
          <Button variant="ghost" className="text-white">
            <Heart className="w-6 h-6" />
          </Button>
          <Button variant="ghost" className="text-white">
            <MoreHorizontal className="w-6 h-6" />
          </Button>
        </div>
      </div>
    </motion.div>
  );

  return (
    <>
      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 z-40">
        {/* Mini Player */}
        <AnimatePresence>
          {currentTrack && showMiniPlayer && !showFullPlayer && (
            <MiniPlayer />
          )}
        </AnimatePresence>

        {/* Navigation Bar */}
        <div className="bg-background/95 backdrop-blur-md border-t">
          <div className="flex items-center">
            {navItems.map((item) => (
              <NavButton key={item.href} item={item} />
            ))}
          </div>
        </div>
      </div>

      {/* Full Player Modal */}
      <AnimatePresence>
        {showFullPlayer && currentTrack && (
          <FullPlayer />
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileBottomNav;