import React from 'react';
import { useAuth } from './AuthProvider';
import { auth, db } from '../lib/firebase';
import { signOut, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { Map, Info, LogOut, ShieldCheck } from 'lucide-react';
import { doc, getDoc, setDoc } from 'firebase/firestore';

export default function Navbar({ onTabChange, activeTab }: { onTabChange: (tab: string) => void, activeTab: string }) {
  const { user, profile, isAdmin } = useAuth();

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const userRef = doc(db, 'users', result.user.uid);
      const userSnap = await getDoc(userRef);
      
      if (!userSnap.exists()) {
        await setDoc(userRef, {
          displayName: result.user.displayName,
          email: result.user.email,
          role: 'citizen',
          createdAt: new Date().toISOString()
        });
      }
    } catch (error) {
      console.error("Login failed", error);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 h-16 bg-[#080808] border-b border-[#1A1A1A] z-40 px-8 flex items-center justify-between">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onTabChange('map')}>
          <div className="w-6 h-6 bg-[#00FF88] rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-black rounded-sm rotate-45"></div>
          </div>
          <span className="text-lg font-bold tracking-tight uppercase text-white">Ochiq-Qurilish</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {[
            { id: 'map', label: 'Dashboard', icon: Map },
            { id: 'statistics', label: 'Insights', icon: Info },
            ...(isAdmin ? [{ id: 'admin', label: 'Moderation', icon: ShieldCheck }] : [])
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`text-sm font-medium transition-all py-1 ${
                activeTab === item.id 
                ? 'text-white border-b-2 border-[#00FF88]' 
                : 'text-[#888888] hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative hidden sm:block">
          <input 
            type="text" 
            placeholder="Search region or object..." 
            className="bg-[#111] border border-[#222] rounded-full px-4 py-1.5 text-xs w-64 text-white focus:outline-none focus:border-[#444] placeholder-[#555]"
          />
        </div>
        
        {user ? (
          <div className="flex items-center gap-4">
            <div className="relative group">
                <button className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#333] to-[#555] border border-[#444] overflow-hidden">
                    <img src={user.photoURL || `https://ui-avatars.com/api/?name=${user.displayName}`} alt="Profile" className="w-full h-full object-cover" />
                </button>
                <div className="absolute right-0 top-10 w-48 bg-[#111] rounded-xl shadow-2xl border border-[#222] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2 z-50">
                    <div className="px-4 py-2 border-b border-[#222] mb-1">
                      <p className="text-xs font-bold text-white truncate">{user.displayName}</p>
                      <p className="text-[10px] text-[#555] uppercase font-bold tracking-tighter">{profile?.role || 'Guest'}</p>
                    </div>
                    <button onClick={() => signOut(auth)} className="w-full flex items-center gap-2 px-4 py-2 text-xs text-[#FF4D4D] hover:bg-[#FF4D4D]/10 rounded-lg transition-colors">
                        <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                </div>
            </div>
          </div>
        ) : (
          <button 
            onClick={handleLogin}
            className="bg-[#EDEDED] text-black px-5 py-2 rounded-full text-xs font-bold hover:bg-white transition-all uppercase tracking-widest shadow-lg active:scale-95"
          >
            Sign In
          </button>
        )}
      </div>
    </nav>
  );
}
