from fastapi import FastAPI, APIRouter, HTTPException, Depends, Request
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr
from typing import List, Optional, Dict, Any
import uuid
from datetime import datetime, timedelta
import spotipy
from spotipy.oauth2 import SpotifyOAuth, SpotifyClientCredentials
import asyncio
from emergentintegrations.llm.chat import LlmChat, UserMessage

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Spotify configuration
SPOTIFY_CLIENT_ID = os.environ['SPOTIFY_CLIENT_ID']
SPOTIFY_CLIENT_SECRET = os.environ['SPOTIFY_CLIENT_SECRET']
SPOTIFY_REDIRECT_URI = os.environ['SPOTIFY_REDIRECT_URI']

# Initialize Spotify client credentials for search
spotify_credentials = SpotifyClientCredentials(
    client_id=SPOTIFY_CLIENT_ID,
    client_secret=SPOTIFY_CLIENT_SECRET
)
spotify = spotipy.Spotify(client_credentials_manager=spotify_credentials)

# AI Chat initialization
EMERGENT_LLM_KEY = os.environ['EMERGENT_LLM_KEY']

# Create the main app
app = FastAPI(title="Melo Music Player API", version="1.0.0")

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
security = HTTPBearer()

# Pydantic Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    username: str
    spotify_token: Optional[str] = None
    preferences: Dict[str, Any] = Field(default_factory=dict)
    listening_history: List[Dict[str, Any]] = Field(default_factory=list)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class UserCreate(BaseModel):
    email: EmailStr
    username: str

class Track(BaseModel):
    id: str
    name: str
    artist: str
    album: str
    duration_ms: int
    preview_url: Optional[str] = None
    spotify_id: Optional[str] = None
    image_url: Optional[str] = None
    popularity: Optional[int] = None

class Playlist(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    name: str
    description: Optional[str] = None
    tracks: List[Track] = Field(default_factory=list)
    is_public: bool = False
    is_ai_generated: bool = False
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PlaylistCreate(BaseModel):
    name: str
    description: Optional[str] = None
    is_public: bool = False

class SearchRequest(BaseModel):
    query: str
    type: str = "track"  # track, artist, album, playlist
    limit: int = 20

class RecommendationRequest(BaseModel):
    user_id: str
    seed_tracks: Optional[List[str]] = None
    seed_artists: Optional[List[str]] = None
    seed_genres: Optional[List[str]] = None
    limit: int = 20
    mood: Optional[str] = None
    activity: Optional[str] = None

class ListeningSession(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    track_id: str
    played_at: datetime = Field(default_factory=datetime.utcnow)
    duration_played: int  # in seconds
    skip_reason: Optional[str] = None
    mood_rating: Optional[int] = None  # 1-5 scale

# Authentication helper
async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)):
    # Simple token validation - in production, use proper JWT validation
    token = credentials.credentials
    user = await db.users.find_one({"id": token})
    if not user:
        raise HTTPException(status_code=401, detail="Invalid authentication credentials")
    return User(**user)

# Helper function to get AI chat instance
def get_ai_chat(session_id: str, system_message: str = "You are a music recommendation expert."):
    return LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=session_id,
        system_message=system_message
    ).with_model("openai", "gpt-4o")

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Welcome to Melo Music Player API", "version": "1.0.0"}

@api_router.post("/users", response_model=User)
async def create_user(user_data: UserCreate):
    """Create a new user account"""
    # Check if user already exists
    existing_user = await db.users.find_one({"email": user_data.email})
    if existing_user:
        raise HTTPException(status_code=400, detail="User with this email already exists")
    
    user = User(**user_data.dict())
    await db.users.insert_one(user.dict())
    return user

@api_router.get("/users/me", response_model=User)
async def get_current_user_info(current_user: User = Depends(get_current_user)):
    """Get current user information"""
    return current_user

@api_router.post("/search", response_model=List[Track])
async def search_music(search_request: SearchRequest):
    """Search for music using Spotify API"""
    try:
        results = spotify.search(
            q=search_request.query,
            type=search_request.type,
            limit=search_request.limit
        )
        
        tracks = []
        if search_request.type == "track":
            for item in results['tracks']['items']:
                track = Track(
                    id=item['id'],
                    name=item['name'],
                    artist=item['artists'][0]['name'] if item['artists'] else "Unknown",
                    album=item['album']['name'],
                    duration_ms=item['duration_ms'],
                    preview_url=item['preview_url'],
                    spotify_id=item['id'],
                    image_url=item['album']['images'][0]['url'] if item['album']['images'] else None,
                    popularity=item['popularity']
                )
                tracks.append(track)
        
        return tracks
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Search failed: {str(e)}")

@api_router.get("/tracks/{track_id}")
async def get_track_info(track_id: str):
    """Get detailed information about a specific track"""
    try:
        track = spotify.track(track_id)
        return {
            "id": track['id'],
            "name": track['name'],
            "artists": [artist['name'] for artist in track['artists']],
            "album": track['album']['name'],
            "duration_ms": track['duration_ms'],
            "preview_url": track['preview_url'],
            "popularity": track['popularity'],
            "image_url": track['album']['images'][0]['url'] if track['album']['images'] else None,
            "release_date": track['album']['release_date'],
            "explicit": track['explicit']
        }
    except Exception as e:
        raise HTTPException(status_code=404, detail=f"Track not found: {str(e)}")

@api_router.post("/recommendations")
async def get_ai_recommendations(request: RecommendationRequest):
    """Get AI-powered music recommendations"""
    try:
        # Get user's listening history
        user = await db.users.find_one({"id": request.user_id})
        if not user:
            raise HTTPException(status_code=404, detail="User not found")
        
        # Create AI chat session
        chat = get_ai_chat(
            session_id=f"recommendations_{request.user_id}",
            system_message="""You are an expert music recommendation system. Based on user preferences, 
            listening history, mood, and activity, provide personalized music recommendations. 
            Focus on discovering new music that matches their taste while introducing variety."""
        )
        
        # Prepare context for AI
        context = {
            "listening_history": user.get('listening_history', [])[-50:],  # Last 50 tracks
            "preferences": user.get('preferences', {}),
            "mood": request.mood,
            "activity": request.activity,
            "seed_tracks": request.seed_tracks,
            "seed_artists": request.seed_artists,
            "seed_genres": request.seed_genres
        }
        
        prompt = f"""
        Based on this user context: {context}
        
        Please recommend {request.limit} songs that would match their taste. 
        Provide the response as a JSON array with objects containing:
        - artist: string
        - song: string
        - reason: string (why this song fits their taste)
        - mood_match: number (1-10 how well it matches their current mood)
        """
        
        message = UserMessage(text=prompt)
        response = await chat.send_message(message)
        
        # Parse AI response and search for actual tracks
        # For now, let's use Spotify's recommendation API as fallback
        if request.seed_tracks or request.seed_artists or request.seed_genres:
            spotify_recommendations = spotify.recommendations(
                seed_tracks=request.seed_tracks[:5] if request.seed_tracks else None,
                seed_artists=request.seed_artists[:5] if request.seed_artists else None,
                seed_genres=request.seed_genres[:5] if request.seed_genres else None,
                limit=request.limit
            )
            
            tracks = []
            for track in spotify_recommendations['tracks']:
                tracks.append({
                    "id": track['id'],
                    "name": track['name'],
                    "artist": track['artists'][0]['name'],
                    "album": track['album']['name'],
                    "duration_ms": track['duration_ms'],
                    "preview_url": track['preview_url'],
                    "spotify_id": track['id'],
                    "image_url": track['album']['images'][0]['url'] if track['album']['images'] else None,
                    "popularity": track['popularity'],
                    "ai_reason": "Recommended based on your listening history and preferences"
                })
            
            return {"tracks": tracks, "ai_explanation": response}
        
        return {"tracks": [], "ai_explanation": response}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Recommendation failed: {str(e)}")

@api_router.post("/playlists", response_model=Playlist)
async def create_playlist(
    playlist_data: PlaylistCreate,
    current_user: User = Depends(get_current_user)
):
    """Create a new playlist"""
    playlist = Playlist(**playlist_data.dict(), user_id=current_user.id)
    await db.playlists.insert_one(playlist.dict())
    return playlist

@api_router.get("/playlists", response_model=List[Playlist])
async def get_user_playlists(current_user: User = Depends(get_current_user)):
    """Get all playlists for the current user"""
    playlists = await db.playlists.find({"user_id": current_user.id}).to_list(100)
    return [Playlist(**playlist) for playlist in playlists]

@api_router.put("/playlists/{playlist_id}/tracks")
async def add_track_to_playlist(
    playlist_id: str,
    track_id: str,
    current_user: User = Depends(get_current_user)
):
    """Add a track to a playlist"""
    # Get track info from Spotify
    try:
        track_info = spotify.track(track_id)
        track = Track(
            id=track_info['id'],
            name=track_info['name'],
            artist=track_info['artists'][0]['name'],
            album=track_info['album']['name'],
            duration_ms=track_info['duration_ms'],
            preview_url=track_info['preview_url'],
            spotify_id=track_info['id'],
            image_url=track_info['album']['images'][0]['url'] if track_info['album']['images'] else None,
            popularity=track_info['popularity']
        )
        
        # Add to playlist
        result = await db.playlists.update_one(
            {"id": playlist_id, "user_id": current_user.id},
            {"$push": {"tracks": track.dict()}, "$set": {"updated_at": datetime.utcnow()}}
        )
        
        if result.modified_count == 0:
            raise HTTPException(status_code=404, detail="Playlist not found or not authorized")
        
        return {"message": "Track added successfully", "track": track}
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to add track: {str(e)}")

@api_router.post("/listening-sessions")
async def log_listening_session(
    session: ListeningSession,
    current_user: User = Depends(get_current_user)
):
    """Log a listening session for analytics and recommendations"""
    session.user_id = current_user.id
    await db.listening_sessions.insert_one(session.dict())
    
    # Update user's listening history
    await db.users.update_one(
        {"id": current_user.id},
        {
            "$push": {
                "listening_history": {
                    "$each": [session.dict()],
                    "$slice": -100  # Keep only last 100 sessions
                }
            },
            "$set": {"updated_at": datetime.utcnow()}
        }
    )
    
    return {"message": "Listening session logged successfully"}

@api_router.post("/smart-playlist")
async def create_smart_playlist(
    request: Dict[str, Any],
    current_user: User = Depends(get_current_user)
):
    """Create an AI-generated smart playlist based on prompts"""
    try:
        prompt = request.get("prompt", "")
        mood = request.get("mood", "")
        activity = request.get("activity", "")
        duration_minutes = request.get("duration_minutes", 60)
        
        # Create AI chat session
        chat = get_ai_chat(
            session_id=f"smart_playlist_{current_user.id}",
            system_message="""You are a professional playlist curator. Create themed playlists 
            based on user prompts, considering mood, activity, and musical preferences. 
            Provide diverse yet cohesive song selections."""
        )
        
        user_data = await db.users.find_one({"id": current_user.id})
        context = {
            "listening_history": user_data.get('listening_history', [])[-20:],
            "preferences": user_data.get('preferences', {}),
            "mood": mood,
            "activity": activity,
            "duration_minutes": duration_minutes
        }
        
        ai_prompt = f"""
        Create a playlist for: "{prompt}"
        Context: {context}
        
        Generate approximately {duration_minutes//3} song suggestions (assuming 3 min avg per song).
        For each song, provide:
        - artist: string
        - song: string
        - rationale: why it fits the playlist theme
        
        Respond in JSON format with a "songs" array and "playlist_description".
        """
        
        message = UserMessage(text=ai_prompt)
        response = await chat.send_message(message)
        
        # Create the playlist
        playlist_name = f"Smart Playlist: {prompt[:50]}..."
        playlist = Playlist(
            user_id=current_user.id,
            name=playlist_name,
            description=f"AI-generated playlist for {mood} mood during {activity}",
            is_ai_generated=True
        )
        
        await db.playlists.insert_one(playlist.dict())
        
        return {
            "playlist": playlist,
            "ai_suggestions": response,
            "message": "Smart playlist created! Use the suggestions to search and add tracks."
        }
        
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Smart playlist creation failed: {str(e)}")

@api_router.get("/genres")
async def get_available_genres():
    """Get list of available genres for recommendations"""
    try:
        # Spotify's available genre seeds
        genres = [
            "acoustic", "afrobeat", "alt-rock", "alternative", "ambient", "blues", 
            "bossanova", "brazil", "breakbeat", "british", "chill", "classical",
            "club", "country", "dance", "deep-house", "disco", "drum-and-bass",
            "electronic", "folk", "funk", "garage", "gospel", "grunge", "hip-hop",
            "house", "indie", "jazz", "latin", "metal", "pop", "punk", "r-n-b",
            "reggae", "rock", "soul", "techno", "trance", "world-music"
        ]
        return {"genres": genres}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to get genres: {str(e)}")

# Include the router in the main app
app.include_router(api_router)

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
