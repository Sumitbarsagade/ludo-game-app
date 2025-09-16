"use client"
import React, { useState, useEffect } from 'react';
import { Play, Users, Video, Mic, MessageCircle, Crown, Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Star, Trophy, Gamepad2, Volume2 } from 'lucide-react';
import Link from 'next/link';

export default function LudoHomepage() {
  const [currentDice, setCurrentDice] = useState(1);
  const [isRolling, setIsRolling] = useState(false);
  const [activePlayer, setActivePlayer] = useState(0);

  const diceIcons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];
  const DiceIcon = diceIcons[currentDice - 1];

  const players = [
    { name: "Alex", color: "bg-red-500", avatar: "👨", status: "online" },
    { name: "Sarah", color: "bg-blue-500", avatar: "👩", status: "online" },
    { name: "Mike", color: "bg-green-500", avatar: "👨‍🦱", status: "online" },
    { name: "Emma", color: "bg-yellow-500", avatar: "👩‍🦰", status: "online" }
  ];

  const messages = [
    { player: "Alex", message: "Great move! 🎯", time: "2:34" },
    { player: "Sarah", message: "My turn to win! 😄", time: "2:35" },
    { player: "Mike", message: "Nice game everyone!", time: "2:36" }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setActivePlayer((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const rollDice = () => {
    setIsRolling(true);
    const rollInterval = setInterval(() => {
      setCurrentDice(Math.floor(Math.random() * 6) + 1);
    }, 100);
    
    setTimeout(() => {
      clearInterval(rollInterval);
      setIsRolling(false);
      setCurrentDice(Math.floor(Math.random() * 6) + 1);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      {/* Animated Background Elements */}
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
          <div className="hidden md:flex items-center space-x-6">
            <button className="hover:text-yellow-400 transition-colors">Home</button>
            <button className="hover:text-yellow-400 transition-colors">Leaderboard</button>
            <button className="hover:text-yellow-400 transition-colors">Tournaments</button>
             <Link href="/authpage">
             <button  className="bg-gradient-to-r from-yellow-400 to-orange-500 px-6 py-2 rounded-full font-semibold text-black hover:shadow-lg transition-all duration-300">
              Sign In
            </button>
             </Link>
            
          </div>
        </nav>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 pb-20">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h2 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 bg-clip-text text-transparent">
            Play Ludo Online
          </h2>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Connect with friends worldwide in the ultimate Ludo experience with video chat, voice calls, and real-time messaging
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-green-400 to-blue-500 px-8 py-4 rounded-full font-bold text-xl flex items-center space-x-2 hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <Play className="w-6 h-6" />
              <span>Start Playing</span>
            </button>
            <Link href="/roompage">
            <button className="border-2 border-yellow-400 px-8 py-4 rounded-full font-bold text-xl flex items-center space-x-2 hover:bg-yellow-400 hover:text-black transition-all duration-300">
              <Users className="w-6 h-6" />
              <span>Join Room</span>
            </button>
            </Link>
            
          </div>
        </div>

        {/* Game Demo Section */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Game Board Preview */}
          <div className="lg:col-span-2 bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold">Live Game</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                <span className="text-sm">LIVE</span>
              </div>
            </div>
            
            {/* Simplified Game Board */}
            <div className="relative bg-gradient-to-br from-yellow-100 to-yellow-50 rounded-2xl p-6 mb-6">
              <div className="grid grid-cols-15 gap-1 h-80">
                {/* Simplified Ludo Board Layout */}
                <div className="col-span-15 h-full bg-white rounded-xl border-4 border-gray-800 relative overflow-hidden">
                  {/* Board Pattern */}
                  <div className="absolute inset-4 border-2 border-gray-600 rounded-lg"></div>
                  
                  {/* Corner Houses */}
                  <div className="absolute top-4 left-4 w-16 h-16 bg-red-500 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  <div className="absolute top-4 right-4 w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  <div className="absolute bottom-4 left-4 w-16 h-16 bg-yellow-500 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  <div className="absolute bottom-4 right-4 w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 bg-white rounded-full"></div>
                  </div>
                  
                  {/* Center Star */}
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-white" />
                  </div>
                  
                  {/* Game Pieces */}
                  <div className="absolute top-8 left-8 w-4 h-4 bg-red-700 rounded-full animate-pulse"></div>
                  <div className="absolute top-16 right-16 w-4 h-4 bg-green-700 rounded-full"></div>
                  <div className="absolute bottom-12 left-20 w-4 h-4 bg-yellow-700 rounded-full"></div>
                  <div className="absolute bottom-20 right-12 w-4 h-4 bg-blue-700 rounded-full animate-pulse"></div>
                </div>
              </div>
            </div>

            {/* Dice Section */}
            <div className="flex items-center justify-center space-x-4">
              <div 
                className={`w-16 h-16 bg-white rounded-xl flex items-center justify-center cursor-pointer transform transition-all duration-200 ${isRolling ? 'animate-spin' : 'hover:scale-110'}`}
                onClick={rollDice}
              >
                <DiceIcon className="w-10 h-10 text-gray-800" />
              </div>
              <div className="text-center">
                <p className="text-sm text-gray-300">Tap to Roll</p>
                <p className="text-lg font-bold">{players[activePlayer].name}'s Turn</p>
              </div>
            </div>
          </div>

          {/* Players & Chat Panel */}
          <div className="space-y-6">
            {/* Players Panel */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <Users className="w-5 h-5 mr-2" />
                Players (4/4)
              </h3>
              <div className="space-y-3">
                {players.map((player, index) => (
                  <div key={index} className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 ${activePlayer === index ? 'bg-white/20 scale-105' : 'bg-white/5'}`}>
                    <div className={`w-10 h-10 ${player.color} rounded-full flex items-center justify-center text-white font-bold`}>
                      {player.avatar}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{player.name}</p>
                      <p className="text-xs text-green-400">{player.status}</p>
                    </div>
                    <div className="flex space-x-1">
                      <Video className="w-4 h-4 text-green-400" />
                      <Mic className="w-4 h-4 text-green-400" />
                      <Volume2 className="w-4 h-4 text-gray-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Panel */}
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-6 border border-white/20">
              <h3 className="text-xl font-bold mb-4 flex items-center">
                <MessageCircle className="w-5 h-5 mr-2" />
                Game Chat
              </h3>
              <div className="space-y-3 mb-4 h-40 overflow-y-auto">
                {messages.map((msg, index) => (
                  <div key={index} className="bg-white/5 rounded-lg p-3">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-sm">{msg.player}</span>
                      <span className="text-xs text-gray-400">{msg.time}</span>
                    </div>
                    <p className="text-sm">{msg.message}</p>
                  </div>
                ))}
              </div>
              <div className="flex space-x-2">
                <input 
                  type="text" 
                  placeholder="Type a message..." 
                  className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
                />
                <button className="bg-gradient-to-r from-yellow-400 to-orange-500 px-4 py-2 rounded-lg text-black font-semibold hover:shadow-lg transition-all">
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 text-center hover:scale-105 transition-transform duration-300">
            <Video className="w-12 h-12 mx-auto mb-4 text-green-400" />
            <h3 className="text-xl font-bold mb-2">Video Chat</h3>
            <p className="text-gray-300">See your friends while you play with crystal clear video quality</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 text-center hover:scale-105 transition-transform duration-300">
            <Volume2 className="w-12 h-12 mx-auto mb-4 text-blue-400" />
            <h3 className="text-xl font-bold mb-2">Voice Chat</h3>
            <p className="text-gray-300">Talk strategy and have fun with high-quality voice communication</p>
          </div>
          <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 text-center hover:scale-105 transition-transform duration-300">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
            <h3 className="text-xl font-bold mb-2">Tournaments</h3>
            <p className="text-gray-300">Compete in daily tournaments and climb the global leaderboards</p>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-gradient-to-r from-purple-800/50 to-pink-800/50 backdrop-blur-lg rounded-3xl p-12 border border-white/20">
          <Gamepad2 className="w-16 h-16 mx-auto mb-6 text-yellow-400" />
          <h3 className="text-4xl font-bold mb-4">Ready to Roll the Dice?</h3>
          <p className="text-xl text-gray-300 mb-8">Join millions of players in the most exciting Ludo experience ever created</p>
          <button className="bg-gradient-to-r from-yellow-400 to-orange-500 px-12 py-4 rounded-full font-bold text-xl text-black hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
            Download Now - It's Free!
          </button>
        </div>
      </main>
    </div>
  );
}