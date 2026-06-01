import React from 'react';
import { LogIn } from 'lucide-react';
import { signInWithPopup } from 'firebase/auth';
import { auth, googleProvider } from '../lib/firebase';
import { motion } from 'motion/react';

export default function Login() {
  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[100dvh] bg-[#050505] p-6 text-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-md w-full space-y-8"
      >
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-white tracking-tighter">
            Zoya <span className="text-indigo-500">AI</span>
          </h1>
          <p className="text-gray-400 text-lg font-medium">
            Your sassy voice assistant is waiting for you.
          </p>
        </div>

        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-pink-500 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <button
            onClick={handleLogin}
            className="relative w-full flex items-center justify-center gap-3 px-8 py-4 bg-white text-black rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-2xl"
          >
            <LogIn size={24} />
            Continue with Google
          </button>
        </div>

        <p className="text-xs text-gray-500 uppercase tracking-widest pt-8">
          Securely powered by Firebase
        </p>
      </motion.div>
    </div>
  );
}
