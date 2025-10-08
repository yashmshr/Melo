import React, { useState } from "react";
import { motion } from "framer-motion";
import { 
  Heart, 
  MoreHorizontal, 
  Volume2, 
  Mic,
  Radio,
  Users,
  Share2,
  Download,
  Plus
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const NowPlaying = ({ track }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [activeTab, setActiveTab] = useState("lyrics");

  // Demo lyrics data
  const demoLyrics = [
    "Welcome to the world of digital music",
    "Where every note tells a story",
    "Streaming through the endless void",
    "Of sound and silence combined",
    "",
    "Feel the rhythm in your heart",
    "Let the melody guide your soul",
    "In this moment we are free", 
    "Music is our only goal",
    "",
    "Bridge the gap between worlds",
    "With harmonies that never end",
    "Every beat a new beginning",
    "Every pause a faithful friend"
  ];

  // Demo queue data
  const demoQueue = [
    {
      id: "2",
      name: "Next Song",
      artist: "Demo Artist 2",
      album: "Demo Album",
      duration: "3:45",
      image_url: "https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=50&h=50&fit=crop"
    },
    {
      id: "3", 
      name: "Another Track",
      artist: "Demo Artist 3",
      album: "Demo Album 2", 
      duration: "4:12",
      image_url: "https://images.unsplash.com/photo-1571974599782-87624638275f?w=50&h=50&fit=crop"
    }
  ];

  if (!track) return null;

  return (
    <motion.div
      initial={{ x: 300, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-80 bg-background/95 backdrop-blur-md border-l flex flex-col"
    >
      {/* Header */}
      <div className="p-6 border-b">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold">Now Playing</h3>
          <Button variant="ghost" size="sm">
            <MoreHorizontal className="w-4 h-4" />
          </Button>
        </div>

        {/* Track Art */}
        <div className="relative mb-4">
          <img
            src={track.image_url || "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=300&h=300&fit=crop"}
            alt={track.name}
            className="w-full aspect-square rounded-lg object-cover shadow-xl"
          />
          
          {/* Visualizer Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent rounded-lg" />
          
          {/* Audio Visualizer Bars */}
          <div className="absolute bottom-4 left-4 right-4 flex items-end justify-center space-x-1">
            {Array.from({ length: 20 }).map((_, i) => (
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
        <div className="space-y-2">
          <h4 className="font-semibold text-lg leading-tight">{track.name}</h4>
          <p className="text-muted-foreground">{track.artist}</p>
          <p className="text-sm text-muted-foreground">{track.album}</p>
        </div>

        {/* Quick Actions */}
        <div className="flex items-center justify-between mt-4">
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsLiked(!isLiked)}
              className={isLiked ? "text-red-500" : "text-muted-foreground"}
            >
              <Heart className={`w-4 h-4 ${isLiked ? "fill-current" : ""}`} />
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
          <Button variant="ghost" size="sm">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
        <TabsList className="grid w-full grid-cols-3 mx-6 mt-4">
          <TabsTrigger value="lyrics" className="text-xs">
            <Mic className="w-3 h-3 mr-1" />
            Lyrics
          </TabsTrigger>
          <TabsTrigger value="queue" className="text-xs">
            <Radio className="w-3 h-3 mr-1" />
            Queue
          </TabsTrigger>
          <TabsTrigger value="similar" className="text-xs">
            <Users className="w-3 h-3 mr-1" />
            Similar
          </TabsTrigger>
        </TabsList>

        <div className="flex-1 overflow-hidden">
          {/* Lyrics Tab */}
          <TabsContent value="lyrics" className="flex-1 px-6 pb-6 mt-4">
            <ScrollArea className="h-full">
              <div className="space-y-4">
                {demoLyrics.map((line, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`leading-relaxed ${
                      line === "" 
                        ? "h-4" 
                        : "text-sm hover:text-foreground transition-colors cursor-pointer"
                    }`}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {/* Queue Tab */}
          <TabsContent value="queue" className="flex-1 px-6 pb-6 mt-4">
            <ScrollArea className="h-full">
              <div className="space-y-2">
                <p className="text-xs text-muted-foreground font-medium mb-4">Up Next</p>
                {demoQueue.map((queueTrack, index) => (
                  <motion.div
                    key={queueTrack.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent/50 cursor-pointer group"
                  >
                    <img
                      src={queueTrack.image_url}
                      alt={queueTrack.name}
                      className="w-10 h-10 rounded object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{queueTrack.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{queueTrack.artist}</p>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {queueTrack.duration}
                    </div>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>

          {/* Similar Tab */}
          <TabsContent value="similar" className="flex-1 px-6 pb-6 mt-4">
            <ScrollArea className="h-full">
              <div className="space-y-4">
                <p className="text-xs text-muted-foreground font-medium">Similar Artists</p>
                {["Similar Artist 1", "Similar Artist 2", "Similar Artist 3"].map((artist, index) => (
                  <motion.div
                    key={artist}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-3 p-2 rounded-md hover:bg-accent/50 cursor-pointer"
                  >
                    <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{artist}</p>
                      <p className="text-xs text-muted-foreground">Artist</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Plus className="w-3 h-3" />
                    </Button>
                  </motion.div>
                ))}

                <Separator className="my-4" />

                <p className="text-xs text-muted-foreground font-medium">Recommended</p>
                {["Recommendation 1", "Recommendation 2"].map((rec, index) => (
                  <motion.div
                    key={rec}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: (index + 3) * 0.1 }}
                    className="p-3 bg-accent/30 rounded-lg"
                  >
                    <p className="text-sm font-medium">{rec}</p>
                    <p className="text-xs text-muted-foreground mt-1">Based on your listening</p>
                    <Badge variant="secondary" className="mt-2 text-xs">
                      95% match
                    </Badge>
                  </motion.div>
                ))}
              </div>
            </ScrollArea>
          </TabsContent>
        </div>
      </Tabs>
    </motion.div>
  );
};

export default NowPlaying;