import React, { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2,
  VolumeX,
  Heart,
  Shuffle,
  Repeat,
  MoreHorizontal,
  Maximize2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Progress } from "@/components/ui/progress";

const MusicPlayer = ({ currentTrack, isPlaying, onPlayPause }) => {
  const [volume, setVolume] = useState([50]);
  const [isMuted, setIsMuted] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [repeatMode, setRepeatMode] = useState("off"); // off, track, all
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  
  const audioRef = useRef(null);

  // Format time in MM:SS
  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  // Handle progress bar click
  const handleProgressClick = (value) => {
    if (audioRef.current && duration > 0) {
      const newTime = (value / 100) * duration;
      audioRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  // Toggle repeat modes
  const toggleRepeat = () => {
    const modes = ["off", "track", "all"];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  // Get repeat icon based on mode
  const getRepeatIcon = () => {
    switch (repeatMode) {
      case "track":
        return <Repeat className="w-4 h-4" />;
      case "all":
        return <Repeat className="w-4 h-4" />;
      default:
        return <Repeat className="w-4 h-4" />;
    }
  };

  useEffect(() => {
    if (currentTrack && audioRef.current) {
      // Set duration when track loads
      const handleLoadedMetadata = () => {
        setDuration(audioRef.current.duration);
      };

      // Update current time
      const handleTimeUpdate = () => {
        setCurrentTime(audioRef.current.currentTime);
      };

      audioRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
      audioRef.current.addEventListener('timeupdate', handleTimeUpdate);

      return () => {
        if (audioRef.current) {
          audioRef.current.removeEventListener('loadedmetadata', handleLoadedMetadata);
          audioRef.current.removeEventListener('timeupdate', handleTimeUpdate);
        }
      };
    }
  }, [currentTrack]);

  if (!currentTrack) {
    return null;
  }

  const progressPercentage = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <motion.div
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="bg-background/95 backdrop-blur-md border-t px-3 sm:px-4 py-3"
    >
      <div className="flex items-center justify-between max-w-screen-xl mx-auto">
        {/* Track Info */}
        <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
          <img
            src={currentTrack.image_url || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=60&h=60&fit=crop"}
            alt={currentTrack.name}
            className="w-12 h-12 sm:w-14 sm:h-14 rounded-md object-cover"
          />
          <div className="min-w-0 flex-1">
            <h4 className="font-medium truncate text-sm sm:text-base">{currentTrack.name}</h4>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">
              {currentTrack.artist}
            </p>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setIsLiked(!isLiked)}
            className={`${isLiked ? "text-red-500" : "text-muted-foreground"} w-8 h-8 sm:w-10 sm:h-10`}
          >
            <Heart className={`w-3 h-3 sm:w-4 sm:h-4 ${isLiked ? "fill-current" : ""}`} />
          </Button>
        </div>

        {/* Player Controls */}
        <div className="flex-1 max-w-sm sm:max-w-md mx-4 sm:mx-8">
          <div className="flex items-center justify-center space-x-2 sm:space-x-4 mb-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsShuffled(!isShuffled)}
              className={`${isShuffled ? "text-primary" : "text-muted-foreground"} w-7 h-7 sm:w-8 sm:h-8 hidden sm:flex`}
            >
              <Shuffle className="w-3 h-3 sm:w-4 sm:h-4" />
            </Button>

            <Button variant="ghost" size="sm" className="w-8 h-8 sm:w-9 sm:h-9">
              <SkipBack className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>

            <Button
              onClick={onPlayPause}
              size="sm"
              className="rounded-full w-9 h-9 sm:w-10 sm:h-10 bg-primary hover:bg-primary/90"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground" />
              ) : (
                <Play className="w-4 h-4 sm:w-5 sm:h-5 text-primary-foreground ml-0.5" />
              )}
            </Button>

            <Button variant="ghost" size="sm" className="w-8 h-8 sm:w-9 sm:h-9">
              <SkipForward className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={toggleRepeat}
              className={`${repeatMode !== "off" ? "text-primary" : "text-muted-foreground"} w-7 h-7 sm:w-8 sm:h-8 hidden sm:flex`}
            >
              {getRepeatIcon()}
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="flex items-center space-x-2 sm:space-x-3 text-xs text-muted-foreground">
            <span className="w-8 sm:w-10 text-right text-xs">
              {formatTime(currentTime)}
            </span>
            <div className="flex-1">
              <Slider
                value={[progressPercentage]}
                onValueChange={(value) => handleProgressClick(value[0])}
                max={100}
                step={0.1}
                className="cursor-pointer"
              />
            </div>
            <span className="w-8 sm:w-10 text-xs">
              {formatTime(duration || currentTrack.duration_ms / 1000)}
            </span>
          </div>
        </div>

        {/* Volume and Controls */}
        <div className="flex items-center space-x-2 sm:space-x-4 flex-1 justify-end">
          <Button variant="ghost" size="sm" className="w-8 h-8 sm:w-9 sm:h-9 hidden sm:flex">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
          
          <Button variant="ghost" size="sm" className="w-8 h-8 sm:w-9 sm:h-9 hidden lg:flex">
            <Maximize2 className="w-4 h-4" />
          </Button>

          <div className="items-center space-x-2 hidden lg:flex">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMuted(!isMuted)}
              className="w-8 h-8"
            >
              {isMuted || volume[0] === 0 ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
            </Button>
            <div className="w-20 xl:w-24">
              <Slider
                value={isMuted ? [0] : volume}
                onValueChange={(value) => {
                  setVolume(value);
                  setIsMuted(value[0] === 0);
                }}
                max={100}
                step={1}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hidden audio element for future audio playback */}
      {currentTrack.preview_url && (
        <audio
          ref={audioRef}
          src={currentTrack.preview_url}
          onEnded={() => onPlayPause()}
        />
      )}
    </motion.div>
  );
};

export default MusicPlayer;