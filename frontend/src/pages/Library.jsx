import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Library as LibraryIcon, Heart, Download, Clock, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Sidebar from "@/components/Sidebar";
import MobileBottomNav from "@/components/MobileBottomNav";

const Library = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
            className="space-y-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold">Your Library</h1>
                <p className="text-muted-foreground mt-2">
                  Your collection of music, playlists, and favorites
                </p>
              </div>
              <Button>
                <Plus className="w-4 h-4 mr-2" />
                Create Playlist
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Quick Access Cards */}
              <Card className="bg-gradient-to-br from-red-500 to-pink-600 border-0 text-white cursor-pointer hover:scale-105 transition-transform">
                <CardContent className="p-6">
                  <Heart className="w-8 h-8 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Liked Songs</h3>
                  <p className="opacity-90">42 songs</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-500 to-emerald-600 border-0 text-white cursor-pointer hover:scale-105 transition-transform">
                <CardContent className="p-6">
                  <Download className="w-8 h-8 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Downloaded</h3>
                  <p className="opacity-90">15 songs</p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500 to-cyan-600 border-0 text-white cursor-pointer hover:scale-105 transition-transform">
                <CardContent className="p-6">
                  <Clock className="w-8 h-8 mb-4" />
                  <h3 className="text-xl font-bold mb-2">Recently Played</h3>
                  <p className="opacity-90">View history</p>
                </CardContent>
              </Card>
            </div>

            <div>
              <h2 className="text-2xl font-bold mb-6">Your Playlists</h2>
              
              <Card>
                <CardContent className="p-8 text-center">
                  <LibraryIcon className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground mb-4">
                    Your personal music library will appear here
                  </p>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Create Your First Playlist
                  </Button>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      {isMobile && <MobileBottomNav />}
    </div>
  );
};

export default Library;