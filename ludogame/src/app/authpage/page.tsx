"use client"
import React, { useState, useEffect } from 'react';
import { Crown, Mail, Lock, User, Eye, EyeOff, Dice1, Dice2, Dice3, Dice4, Dice5, Dice6, Star, Trophy, Users, Play } from 'lucide-react';

export default function LudoAuthPage() {
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  
  // Dice Animation State
  type FloatingDice = {
    id: number;
    value: number;
    x: number;
    y: number;
    rotation: number;
    scale: number;
    speed: number;
    direction: number;
  };
  const [floatingDice, setFloatingDice] = useState<FloatingDice[]>([]);
  const [mainDice, setMainDice] = useState([1, 2, 3, 4]);
  const [isRolling, setIsRolling] = useState(false);

  const diceIcons = [Dice1, Dice2, Dice3, Dice4, Dice5, Dice6];

  // Initialize floating dice
  useEffect(() => {
    const dice = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      value: Math.floor(Math.random() * 6) + 1,
      x: Math.random() * 100,
      y: Math.random() * 100,
      rotation: Math.random() * 360,
      scale: 0.3 + Math.random() * 0.4,
      speed: 0.5 + Math.random() * 1,
      direction: Math.random() * 360
    }));
    setFloatingDice(dice);
  }, []);

  // Animate floating dice
  useEffect(() => {
    const interval = setInterval(() => {
      setFloatingDice(prev => prev.map(dice => ({
        ...dice,
        x: (dice.x + Math.cos(dice.direction * Math.PI / 180) * dice.speed) % 100,
        y: (dice.y + Math.sin(dice.direction * Math.PI / 180) * dice.speed) % 100,
        rotation: (dice.rotation + 2) % 360,
        value: Math.random() < 0.01 ? Math.floor(Math.random() * 6) + 1 : dice.value
      })));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Main dice rolling animation
  const rollMainDice = () => {
    setIsRolling(true);
    const rollInterval = setInterval(() => {
      setMainDice(prev => prev.map(() => Math.floor(Math.random() * 6) + 1));
    }, 100);

    setTimeout(() => {
      clearInterval(rollInterval);
      setIsRolling(false);
      setMainDice([
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1,
        Math.floor(Math.random() * 6) + 1
      ]);
    }, 2000);
  };

  const handleInputChange = (e: { target: { name: any; value: any; }; }) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {
    rollMainDice();
    // Add your authentication logic here
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden relative">
      {/* Floating Dice Background Animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingDice.map((dice) => {
          const DiceIcon = diceIcons[dice.value - 1];
          return (
            <div
              key={dice.id}
              className="absolute transition-all duration-75 ease-linear"
              style={{
                left: `${dice.x}%`,
                top: `${dice.y}%`,
                transform: `rotate(${dice.rotation}deg) scale(${dice.scale})`,
                opacity: 0.1
              }}
            >
              <DiceIcon className="w-8 h-8 text-white" />
            </div>
          );
        })}
      </div>

      {/* Additional Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10 w-32 h-32 bg-yellow-400 rounded-full opacity-5 animate-pulse"></div>
        <div className="absolute top-1/3 right-20 w-24 h-24 bg-green-400 rounded-full opacity-5 animate-bounce"></div>
        <div className="absolute bottom-32 left-1/4 w-40 h-40 bg-red-400 rounded-full opacity-5 animate-pulse"></div>
        <div className="absolute bottom-20 right-1/3 w-28 h-28 bg-blue-400 rounded-full opacity-5 animate-bounce"></div>
      </div>

      <div className="relative z-10 min-h-screen flex">
        {/* Left Side - Branding & Animation */}
        <div className="hidden lg:flex lg:w-1/2 flex-col justify-center items-center p-12 relative">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                <Crown className="w-10 h-10 text-white" />
              </div>
              <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                LudoKing
              </h1>
            </div>
            <p className="text-xl text-gray-300 max-w-md">
              Join millions of players in the ultimate Ludo experience with friends worldwide!
            </p>
          </div>

          {/* Main Dice Animation */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-6 mb-8">
              {mainDice.map((diceValue, index) => {
                const DiceIcon = diceIcons[diceValue - 1];
                const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'];
                return (
                  <div
                    key={index}
                    className={`w-20 h-20 ${colors[index]} rounded-xl flex items-center justify-center shadow-2xl transform transition-all duration-200 ${
                      isRolling ? 'animate-spin scale-110' : 'hover:scale-110'
                    }`}
                  >
                    <DiceIcon className="w-12 h-12 text-white" />
                  </div>
                );
              })}
            </div>
            
            <button
              onClick={rollMainDice}
              disabled={isRolling}
              className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-3 px-6 rounded-full hover:shadow-2xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50"
            >
              {isRolling ? 'Rolling...' : 'Roll the Dice!'}
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-6 mt-12 text-center">
            <div className="space-y-2">
              <Users className="w-8 h-8 mx-auto text-blue-400" />
              <p className="text-sm text-gray-300">Multiplayer</p>
            </div>
            <div className="space-y-2">
              <Trophy className="w-8 h-8 mx-auto text-yellow-400" />
              <p className="text-sm text-gray-300">Tournaments</p>
            </div>
            <div className="space-y-2">
              <Star className="w-8 h-8 mx-auto text-purple-400" />
              <p className="text-sm text-gray-300">Rewards</p>
            </div>
          </div>
        </div>

        {/* Right Side - Auth Form */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
          <div className="w-full max-w-md">
            {/* Mobile Logo */}
            <div className="lg:hidden text-center mb-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center">
                  <Crown className="w-8 h-8 text-white" />
                </div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                  LudoKing
                </h1>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
              {/* Tab Switcher */}
              <div className="flex mb-8 bg-white/5 rounded-full p-1">
                <button
                  onClick={() => setIsSignUp(false)}
                  className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                    !isSignUp 
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => setIsSignUp(true)}
                  className={`flex-1 py-3 px-6 rounded-full font-semibold transition-all duration-300 ${
                    isSignUp 
                      ? 'bg-gradient-to-r from-yellow-400 to-orange-500 text-black shadow-lg' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              {/* Form Header */}
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold mb-2">
                  {isSignUp ? 'Create Account' : 'Welcome Back!'}
                </h2>
                <p className="text-gray-300">
                  {isSignUp 
                    ? 'Join the ultimate Ludo experience' 
                    : 'Sign in to continue playing'
                  }
                </p>
              </div>

              {/* Form */}
              <div className="space-y-6">
                {/* Username Field (Sign Up Only) */}
                {isSignUp && (
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      name="username"
                      placeholder="Username"
                      value={formData.username}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                )}

                {/* Email Field */}
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    name="email"
                    placeholder="Email address"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                  />
                </div>

                {/* Password Field */}
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleInputChange}
                    className="w-full bg-white/10 border border-white/20 rounded-xl pl-12 pr-12 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>

                {/* Confirm Password Field (Sign Up Only) */}
                {isSignUp && (
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm Password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      className="w-full bg-white/10 border border-white/20 rounded-xl pl-12 pr-4 py-4 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all duration-300"
                    />
                  </div>
                )}

                {/* Forgot Password Link (Sign In Only) */}
                {!isSignUp && (
                  <div className="text-right">
                    <button type="button" className="text-yellow-400 hover:text-yellow-300 text-sm transition-colors">
                      Forgot Password?
                    </button>
                  </div>
                )}

                {/* Submit Button */}
                <button
                  onClick={handleSubmit}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-bold py-4 rounded-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center space-x-2"
                >
                  <Play className="w-5 h-5" />
                  <span>{isSignUp ? 'Create Account' : 'Sign In & Play'}</span>
                </button>
              </div>

              {/* Social Login */}
              <div className="mt-8">
                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-white/20"></div>
                  </div>
                  <div className="relative flex justify-center text-sm">
                    <span className="px-4 bg-transparent text-gray-400">Or continue with</span>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-4">
                  <button className="w-full bg-white/5 border border-white/20 rounded-xl py-3 px-4 hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-black">G</span>
                    </div>
                    <span>Google</span>
                  </button>
                  <button className="w-full bg-white/5 border border-white/20 rounded-xl py-3 px-4 hover:bg-white/10 transition-all duration-300 flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 bg-blue-600 rounded-sm flex items-center justify-center">
                      <span className="text-xs font-bold text-white">f</span>
                    </div>
                    <span>Facebook</span>
                  </button>
                </div>
              </div>

              {/* Terms and Privacy */}
              {isSignUp && (
                <p className="mt-6 text-center text-xs text-gray-400">
                  By creating an account, you agree to our{' '}
                  <button className="text-yellow-400 hover:text-yellow-300 transition-colors">Terms of Service</button>
                  {' '}and{' '}
                  <button className="text-yellow-400 hover:text-yellow-300 transition-colors">Privacy Policy</button>
                </p>
              )}
            </div>

            {/* Mobile Dice Animation */}
            <div className="lg:hidden mt-8 text-center">
              <div className="flex justify-center space-x-2 mb-4">
                {mainDice.slice(0, 2).map((diceValue, index) => {
                  const DiceIcon = diceIcons[diceValue - 1];
                  const colors = ['bg-red-500', 'bg-blue-500'];
                  return (
                    <div
                      key={index}
                      className={`w-12 h-12 ${colors[index]} rounded-lg flex items-center justify-center ${
                        isRolling ? 'animate-spin' : ''
                      }`}
                    >
                      <DiceIcon className="w-8 h-8 text-white" />
                    </div>
                  );
                })}
              </div>
              <button
                onClick={rollMainDice}
                disabled={isRolling}
                className="text-yellow-400 hover:text-yellow-300 text-sm transition-colors disabled:opacity-50"
              >
                {isRolling ? 'Rolling...' : 'Roll for Luck!'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}