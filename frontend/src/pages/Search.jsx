import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search as SearchIcon, Filter, Mic, TrendingUp } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Sidebar from "@/components/Sidebar";
import MobileBottomNav from "@/components/MobileBottomNav";

const Search = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const filters = [
    { id: "all", label: "All" },
    { id: "tracks", label: "Songs" },
    { id: "artists", label: "Artists" },
    { id: "albums", label: "Albums" },
    { id: "playlists", label: "Playlists" }
  ];

  const trendingSearches = [
    "Chill vibes",
    "Workout music", 
    "Study playlist",
    "Lo-fi beats",
    "Indie rock"
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="hidden md:block">
        <Sidebar />
      </div>
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-4 sm:p-6 pb-24 md:pb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto space-y-6 sm:space-y-8"
          >
            <div className="text-center space-y-3 sm:space-y-4">
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                Search Music
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg">
                Discover your next favorite song
              </p>
            </div>

            {/* Search Input */}
            <div className="relative max-w-2xl mx-auto">
              <SearchIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4 sm:w-5 sm:h-5" />
              <Input
                placeholder="Search for songs, artists, albums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-12 pr-12 h-12 sm:h-14 text-base sm:text-lg bg-background/50 border-0 rounded-full shadow-lg"
              />
              <Button size="sm" className="absolute right-2 top-2 sm:top-2 rounded-full w-8 h-8 sm:w-10 sm:h-10">
                <Mic className="w-3 h-3 sm:w-4 sm:h-4" />
              </Button>
            </div>

            {/* Filters */}
            <div className="flex justify-center">
              <div className="flex space-x-2 bg-background/50 p-2 rounded-full">
                {filters.map((filter) => (
                  <Button
                    key={filter.id}
                    variant={activeFilter === filter.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveFilter(filter.id)}
                    className="rounded-full"
                  >
                    {filter.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Trending Searches */}
            {!searchQuery && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5 text-muted-foreground" />
                  <h3 className="text-lg font-semibold">Trending Searches</h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {trendingSearches.map((search, index) => (
                    <motion.div
                      key={search}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1 * index }}
                    >
                      <Badge
                        variant="secondary"
                        className="px-4 py-2 text-sm cursor-pointer hover:bg-accent"
                        onClick={() => setSearchQuery(search)}
                      >
                        {search}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Search Results Placeholder */}
            {searchQuery && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <h3 className="text-xl font-semibold">Search Results for "{searchQuery}"</h3>
                
                <Card>
                  <CardContent className="p-8 text-center">
                    <SearchIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      Search functionality will be integrated with Spotify API
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && <MobileBottomNav />}
    </div>
  );
};

export default Search;