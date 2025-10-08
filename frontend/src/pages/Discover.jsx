import React from "react";
import { motion } from "framer-motion";
import { Compass, TrendingUp, Sparkles, Radio } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Sidebar from "@/components/Sidebar";

const Discover = () => {
  const genres = [
    { name: "Pop", color: "from-pink-500 to-rose-600" },
    { name: "Rock", color: "from-red-500 to-orange-600" },
    { name: "Hip Hop", color: "from-purple-500 to-indigo-600" },
    { name: "Electronic", color: "from-cyan-500 to-blue-600" },
    { name: "Jazz", color: "from-amber-500 to-yellow-600" },
    { name: "Classical", color: "from-emerald-500 to-green-600" }
  ];

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Sidebar />
      
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 overflow-auto p-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div>
              <h1 className="text-3xl font-bold mb-2">Discover Music</h1>
              <p className="text-muted-foreground">
                Explore new artists, genres, and trending music
              </p>
            </div>

            {/* Featured Section */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-yellow-500" />
                <h2 className="text-xl font-bold">Featured Today</h2>
              </div>
              
              <Card className="bg-gradient-to-r from-purple-600 to-pink-600 border-0 text-white">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-2">New Release Radar</h3>
                  <p className="opacity-90 mb-4">
                    Discover the latest releases from your favorite artists
                  </p>
                  <Badge className="bg-white/20 text-white border-0">
                    Updated Weekly
                  </Badge>
                </CardContent>
              </Card>
            </div>

            {/* Genres */}
            <div className="space-y-4">
              <h2 className="text-xl font-bold">Browse by Genre</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {genres.map((genre, index) => (
                  <motion.div
                    key={genre.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className={`bg-gradient-to-br ${genre.color} border-0 text-white cursor-pointer hover:scale-105 transition-transform`}>
                      <CardContent className="p-6">
                        <h3 className="text-lg font-bold">{genre.name}</h3>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Trending */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5 text-green-500" />
                <h2 className="text-xl font-bold">Trending Now</h2>
              </div>
              
              <Card>
                <CardContent className="p-8 text-center">
                  <Radio className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">
                    Trending music and discovery features coming soon
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Discover;