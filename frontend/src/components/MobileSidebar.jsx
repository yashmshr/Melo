import React from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Home, 
  Search, 
  Library, 
  Heart,
  Plus,
  Compass,
  Settings,
  Download,
  User,
  Music,
  X
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";

const MobileSidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  const mainNavItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Search", href: "/search" },
    { icon: Library, label: "Your Library", href: "/library" },
    { icon: Compass, label: "Discover", href: "/discover" },
  ];

  const libraryItems = [
    { icon: Heart, label: "Liked Songs", href: "/liked" },
    { icon: Download, label: "Downloaded", href: "/downloaded" },
  ];

  const demoPlaylists = [
    "My Playlist #1",
    "Chill Vibes", 
    "Workout Mix",
    "Study Session",
    "Road Trip",
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={onClose}
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 h-full w-80 bg-background/95 backdrop-blur-md border-r z-50 md:hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg flex items-center justify-center">
                  <Music className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                  Melo
                </h1>
              </div>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="w-5 h-5" />
              </Button>
            </div>

            <ScrollArea className="flex-1 px-4">
              {/* Main Navigation */}
              <nav className="space-y-2 my-4">
                {mainNavItems.map((item, index) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link key={item.href} to={item.href} onClick={onClose}>
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        className={cn(
                          "w-full justify-start text-base font-medium h-12",
                          isActive && "bg-accent text-accent-foreground"
                        )}
                      >
                        <item.icon className="w-5 h-5 mr-4" />
                        {item.label}
                      </Button>
                    </Link>
                  );
                })}
              </nav>

              <Separator className="my-4" />

              {/* Library Section */}
              <div className="space-y-2 mb-6">
                <h3 className="px-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                  Your Library
                </h3>
                {libraryItems.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link key={item.href} to={item.href} onClick={onClose}>
                      <Button
                        variant={isActive ? "secondary" : "ghost"}
                        className={cn(
                          "w-full justify-start text-base h-12",
                          isActive && "bg-accent text-accent-foreground"
                        )}
                      >
                        <item.icon className="w-5 h-5 mr-4" />
                        {item.label}
                      </Button>
                    </Link>
                  );
                })}
              </div>

              <Separator className="mb-4" />

              {/* Playlists */}
              <div className="space-y-2 mb-6">
                <div className="flex items-center justify-between px-3 mb-3">
                  <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Playlists
                  </h3>
                  <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
                
                {demoPlaylists.map((playlist) => (
                  <Button
                    key={playlist}
                    variant="ghost"
                    className="w-full justify-start text-base text-muted-foreground hover:text-foreground h-12"
                    onClick={onClose}
                  >
                    <Music className="w-5 h-5 mr-4 opacity-60" />
                    <span className="truncate">{playlist}</span>
                  </Button>
                ))}
              </div>
            </ScrollArea>

            {/* Bottom Section */}
            <div className="p-4 border-t">
              <Link to="/settings" onClick={onClose}>
                <Button variant="ghost" className="w-full justify-start text-base h-12 mb-3">
                  <Settings className="w-5 h-5 mr-4" />
                  Settings
                </Button>
              </Link>
              
              <div className="p-4 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-lg border border-purple-200/20">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-purple-400 to-pink-600 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-base font-medium">Guest User</p>
                    <p className="text-sm text-muted-foreground">Free Plan</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileSidebar;