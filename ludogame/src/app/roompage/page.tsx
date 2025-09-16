"use client"
import React, { useState, useEffect } from 'react';
import { Crown, Users, Video, Mic, MessageCircle, Search, Plus, RefreshCw, Trophy, Star, Shield, Clock, Copy, Check, Volume2, VolumeX, Camera, CameraOff, Gamepad2, Zap } from 'lucide-react';

type Player = {
  id: number;
  name: string;
  avatar: string;
  level: number;
  wins: number;
  status: string;
  hasVideo: boolean;
  hasAudio: boolean;
  rating: number;
  country: string;
};

type Room = {
  id: number;
  roomCode: string;
  name: string;
  players: Player[];
  maxPlayers: number;
  gameType: string;
  difficulty: string;
  bet: number;
  isPrivate: boolean;
  hasPassword: boolean;
  createdAt: string;
  ping: number;
};

export default function JoinRoomPage() {
  const [searchRoom, setSearchRoom] = useState('');
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newRoomName, setNewRoomName] = useState('');
  const [copiedRoom, setCopiedRoom] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);

  // Generate random room data
  const generateRandomRooms = () => {
    const roomNames = [
      "Epic Warriors", "Dice Masters", "Royal Champions", "Lightning Squad", 
      "Golden Eagles", "Thunder Bolts", "Fire Dragons", "Ice Phoenixes",
      "Storm Raiders", "Neon Knights", "Cyber Legends", "Space Crusaders"
    ];
    
    const playerAvatars = ["👨", "👩", "👨‍🦱", "👩‍🦰", "👨‍🦲", "👩‍🦱", "🧑", "👱‍♀️", "👱‍♂️", "🧑‍🦱"];
    const playerNames = [
      "Alex", "Sarah", "Mike", "Emma", "John", "Lisa", "David", "Anna", 
      "Chris", "Maya", "Ryan", "Zoe", "Jake", "Mia", "Sam", "Luna"
    ];

    const gameTypes = ["Classic", "Quick Play", "Tournament", "Blitz", "Master"];
    const difficulties = ["Beginner", "Intermediate", "Expert", "Pro"];

    return Array.from({ length: 8 }, (_, i) => ({
      id: i + 1,
      roomCode: Math.floor(100000 + Math.random() * 900000).toString(),
      name: roomNames[Math.floor(Math.random() * roomNames.length)],
      players: Array.from({ length: Math.floor(Math.random() * 4) + 1 }, (_, j) => ({
        id: j + 1,
        name: playerNames[Math.floor(Math.random() * playerNames.length)],
        avatar: playerAvatars[Math.floor(Math.random() * playerAvatars.length)],
        level: Math.floor(Math.random() * 50) + 1,
        wins: Math.floor(Math.random() * 200),
        status: Math.random() > 0.3 ? "online" : "in-game",
        hasVideo: Math.random() > 0.4,
        hasAudio: Math.random() > 0.3,
        rating: Math.floor(Math.random() * 2000) + 800,
        country: ["🇺🇸", "🇬🇧", "🇨🇦", "🇦🇺", "🇮🇳", "🇩🇪", "🇫🇷", "🇯🇵"][Math.floor(Math.random() * 8)]
      })),
      maxPlayers: 4,
      gameType: gameTypes[Math.floor(Math.random() * gameTypes.length)],
      difficulty: difficulties[Math.floor(Math.random() * difficulties.length)],
      bet: Math.floor(Math.random() * 1000) + 50,
      isPrivate: Math.random() > 0.7,
      hasPassword: Math.random() > 0.8,
      createdAt: new Date(Date.now() - Math.floor(Math.random() * 3600000)).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
      ping: Math.floor(Math.random() * 100) + 20
    }));
  };

  const [rooms, setRooms] = useState(generateRandomRooms());

  const refreshRooms = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRooms(generateRandomRooms());
      setRefreshing(false);
    }, 1000);
  };

  const copyRoomCode = async (roomCode: string) => {
    try {
      await navigator.clipboard.writeText(roomCode);
      setCopiedRoom(roomCode);
      setTimeout(() => setCopiedRoom(null), 2000);
    } catch (err) {
      console.error('Failed to copy room code:', err);
    }
  };

  const createRoom = () => {
    if (newRoomName.trim()) {
      const newRoom = {
        id: rooms.length + 1,
        roomCode: Math.floor(100000 + Math.random() * 900000).toString(),
        name: newRoomName,
        players: [{
          id: 1,
          name: "You",
          avatar: "👨",
          level: 25,
          wins: 89,
          status: "online",
          hasVideo: true,
          hasAudio: true,
          rating: 1250,
          country: "🇺🇸"
        }],
        maxPlayers: 4,
        gameType: "Classic",
        difficulty: "Intermediate",
        bet: 100,
        isPrivate: false,
        hasPassword: false,
        createdAt: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
        ping: 35
      };
      setRooms([newRoom, ...rooms]);
      setNewRoomName('');
      setShowCreateModal(false);
    }
  };

  const filteredRooms = rooms.filter(room => 
    room.name.toLowerCase().includes(searchRoom.toLowerCase()) ||
    room.roomCode.includes(searchRoom) ||
    room.gameType.toLowerCase().includes(searchRoom.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-yellow-400 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute top-40 right-20 w-24 h-24 bg-green-400 rounded-full opacity-10 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-red-400 rounded-full opacity-10 animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-blue-400 rounded-full opacity-10 animate-bounce"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 p-6">
        <nav className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
              <Crown className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              LudoKing
            </h1>
          </div>
          <button className="bg-gradient-to-r from-red-500 to-pink-500 px-6 py-2 rounded-full font-semibold hover:shadow-lg transition-all duration-300">
            Back to Home
          </button>
        </nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-8 pb-20">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
            Join a Room
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Find the perfect game room or create your own
          </p>

          {/* Search and Create Section */}
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search rooms or enter room code..."
                value={searchRoom}
                onChange={(e) => setSearchRoom(e.target.value)}
                className="bg-white/10 backdrop-blur-lg border border-white/20 rounded-full pl-12 pr-6 py-4 w-80 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
            
            <div className="flex gap-3">
              <button
                onClick={() => setShowCreateModal(true)}
                className="bg-gradient-to-r from-green-400 to-blue-500 px-6 py-4 rounded-full font-bold flex items-center space-x-2 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
              >
                <Plus className="w-5 h-5" />
                <span>Create Room</span>
              </button>
              
              <button
                onClick={refreshRooms}
                disabled={refreshing}
                className="bg-white/10 backdrop-blur-lg border border-white/20 px-6 py-4 rounded-full font-bold flex items-center space-x-2 hover:bg-white/20 transition-all duration-300"
              >
                <RefreshCw className={`w-5 h-5 ${refreshing ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>
        </div>

        {/* Room List */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20 hover:bg-white/15 transition-all duration-300 cursor-pointer transform hover:scale-[1.02]"
              onClick={() => setSelectedRoom(room)}
            >
              {/* Room Header */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
                    <Gamepad2 className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{room.name}</h3>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm text-gray-300">#{room.roomCode}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          copyRoomCode(room.roomCode);
                        }}
                        className="text-yellow-400 hover:text-yellow-300 transition-colors"
                      >
                        {copiedRoom === room.roomCode ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  {room.isPrivate && <Shield className="w-5 h-5 text-yellow-400" />}
                  {room.hasPassword && <span className="text-xs bg-red-500 px-2 py-1 rounded-full">🔒</span>}
                  <div className={`w-3 h-3 rounded-full ${room.ping < 50 ? 'bg-green-400' : room.ping < 100 ? 'bg-yellow-400' : 'bg-red-400'}`}></div>
                </div>
              </div>

              {/* Room Info */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <p className="text-xs text-gray-400">Players</p>
                  <p className="font-bold">{room.players.length}/{room.maxPlayers}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Game Type</p>
                  <p className="font-bold">{room.gameType}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Bet</p>
                  <p className="font-bold text-yellow-400">💰{room.bet}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">Created</p>
                  <p className="font-bold">{room.createdAt}</p>
                </div>
              </div>

              {/* Players List */}
              <div className="space-y-2">
                <p className="text-sm font-semibold text-gray-300">Players:</p>
                <div className="grid grid-cols-2 gap-2">
                  {room.players.map((player) => (
                    <div key={player.id} className="flex items-center space-x-2 bg-white/5 rounded-lg p-2">
                      <div className="flex items-center space-x-2 flex-1">
                        <div className="text-lg">{player.avatar}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-1">
                            <p className="text-sm font-semibold truncate">{player.name}</p>
                            <span className="text-xs">{player.country}</span>
                          </div>
                          <div className="flex items-center space-x-2 text-xs text-gray-400">
                            <span>Lv.{player.level}</span>
                            <span>•</span>
                            <span>{player.wins}W</span>
                            <span>•</span>
                            <span className="text-yellow-400">{player.rating}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-1">
                        <div className={`w-2 h-2 rounded-full ${player.status === 'online' ? 'bg-green-400' : 'bg-orange-400'}`}></div>
                        {player.hasVideo ? (
                          <Camera className="w-3 h-3 text-green-400" />
                        ) : (
                          <CameraOff className="w-3 h-3 text-gray-500" />
                        )}
                        {player.hasAudio ? (
                          <Volume2 className="w-3 h-3 text-green-400" />
                        ) : (
                          <VolumeX className="w-3 h-3 text-gray-500" />
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {/* Empty Slots */}
                  {Array.from({ length: room.maxPlayers - room.players.length }, (_, i) => (
                    <div key={`empty-${i}`} className="flex items-center justify-center bg-white/5 rounded-lg p-2 border-2 border-dashed border-white/20">
                      <div className="text-center">
                        <Plus className="w-6 h-6 mx-auto text-gray-400 mb-1" />
                        <p className="text-xs text-gray-400">Empty Slot</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Join Button */}
              <div className="mt-4 pt-4 border-t border-white/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center space-x-1">
                      <Trophy className="w-4 h-4 text-yellow-400" />
                      <span className="text-gray-300">{room.difficulty}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Zap className="w-4 h-4 text-green-400" />
                      <span className="text-gray-300">{room.ping}ms</span>
                    </div>
                  </div>
                  
                  <button className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold px-6 py-2 rounded-full hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                    Join Room
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRooms.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 mx-auto text-gray-400 mb-4" />
            <h3 className="text-2xl font-bold mb-2">No rooms found</h3>
            <p className="text-gray-300 mb-6">Try adjusting your search or create a new room</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-gradient-to-r from-green-400 to-blue-500 px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all duration-300"
            >
              Create New Room
            </button>
          </div>
        )}
      </main>

      {/* Create Room Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 max-w-md w-full">
            <h3 className="text-2xl font-bold mb-6 text-center">Create New Room</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Room Name</label>
                <input
                  type="text"
                  value={newRoomName}
                  onChange={(e) => setNewRoomName(e.target.value)}
                  placeholder="Enter room name..."
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Game Type</label>
                  <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400">
                    <option value="classic">Classic</option>
                    <option value="quick">Quick Play</option>
                    <option value="tournament">Tournament</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Max Players</label>
                  <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-yellow-400">
                    <option value="2">2 Players</option>
                    <option value="3">3 Players</option>
                    <option value="4">4 Players</option>
                  </select>
                </div>
              </div>
            </div>
            
            <div className="flex gap-4 mt-8">
              <button
                onClick={() => setShowCreateModal(false)}
                className="flex-1 bg-white/10 border border-white/20 py-3 rounded-xl font-bold hover:bg-white/20 transition-all duration-300"
              >
                Cancel
              </button>
              <button
                onClick={createRoom}
                className="flex-1 bg-gradient-to-r from-green-400 to-blue-500 py-3 rounded-xl font-bold hover:shadow-lg transition-all duration-300"
              >
                Create Room
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}