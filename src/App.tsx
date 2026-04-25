/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './components/AuthProvider';
import Navbar from './components/Navbar';
import InteractiveMap from './components/InteractiveMap';
import ProjectDetail from './components/ProjectDetail';
import ReportModal from './components/ReportModal';
import { Project } from './types';
import { db } from './lib/firebase';
import { collection, onSnapshot, query, limit } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Filter, Activity, Users, Map as MapIcon, ChevronRight } from 'lucide-react';

const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    title: 'Modern Central Library Expansion',
    description: 'A major expansion of the city central library providing 5,000 sqm of new study spaces and digital labs.',
    status: 'on-track',
    region: 'Tashkent City',
    budget: 12500000,
    spent: 4500000,
    contractorName: 'StroyInvest LLC',
    lat: 41.3111,
    lng: 69.2797,
    officialEndDate: '2026-12-31',
    images: ['https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  },
  {
    id: 'p2',
    title: 'District General Hospital Renovation',
    description: 'Upgrading the maternity ward and emergency department with state-of-the-art medical equipment.',
    status: 'problematic',
    region: 'Chilanzar District',
    budget: 8200000,
    spent: 6100000,
    contractorName: 'MegaBuild Partners',
    lat: 41.2858,
    lng: 69.2033,
    officialEndDate: '2025-06-15',
    images: ['https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  }
];

import StatisticsView from './components/Statistics';
import AdminPanel from './components/AdminPanel';

import { seedDatabase } from './lib/seed';

function Dashboard() {
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('map');
  const [searchQuery, setSearchQuery] = useState('');
  const { isAdmin, loading } = useAuth();

  useEffect(() => {
    seedDatabase().catch(console.error);

    const q = query(collection(db, 'projects'), limit(50));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Project[];
      if (data.length > 0) setProjects(data);
    });
    return () => unsubscribe();
  }, []);

  const filteredProjects = projects.filter(p => 
    p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.region.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-[#050505] flex flex-col items-center justify-center p-8">
        <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex flex-col items-center gap-6"
        >
            <div className="w-12 h-12 bg-[#00FF88] rounded-full flex items-center justify-center animate-pulse shadow-[0_0_30px_rgba(0,255,136,0.2)]">
                <div className="w-4 h-4 bg-black rounded-sm rotate-45"></div>
            </div>
            <div className="text-center">
                <p className="text-[#EDEDED] font-bold uppercase tracking-[0.3em] text-xs">Ochiq-Qurilish</p>
                <div className="mt-4 flex items-center justify-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#00FF88] rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#00FF88] rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-[#00FF88] rounded-full animate-bounce"></span>
                </div>
            </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#050505]">
      <Navbar activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="pt-16 h-[calc(100vh-64px)] overflow-hidden">
        {activeTab === 'map' && (
          <div className="h-full flex overflow-hidden">
            {/* Left Side: Controls & List */}
            <aside className="w-full md:w-[380px] flex-shrink-0 border-r border-[#1A1A1A] flex flex-col bg-[#080808] overflow-hidden">
                <div className="p-6 space-y-6 flex-shrink-0">
                    <div className="flex justify-between items-center">
                        <h2 className="text-[10px] font-bold text-[#555] uppercase tracking-[0.2em]">Active Pipeline</h2>
                        <span className="text-[10px] text-[#00FF88] bg-[#00FF88]/10 px-2 py-0.5 rounded font-bold">{projects.length} Objects</span>
                    </div>
                    <div className="relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#555]" />
                        <input 
                            type="text" 
                            placeholder="Filter objects..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-11 pr-4 py-2.5 bg-[#111] border border-[#222] rounded-lg text-xs text-white focus:outline-none focus:border-[#444] placeholder-[#555]"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 pb-6 space-y-3">
                    {filteredProjects.map(project => (
                        <motion.div 
                            key={project.id}
                            layout
                            onClick={() => setSelectedProject(project)}
                            className={`group p-4 rounded-xl border transition-all cursor-pointer ${
                                selectedProject?.id === project.id 
                                ? 'bg-[#1A1A1A] border-[#00FF88]/50 shadow-[0_0_20px_rgba(0,255,136,0.05)]' 
                                : 'bg-[#111] border-[#1A1A1A] hover:bg-[#151515]'
                            }`}
                        >
                            <div className="flex justify-between items-start mb-2">
                                <span className={`text-[9px] font-bold uppercase tracking-widest px-2 py-0.5 rounded ${
                                    selectedProject?.id === project.id ? 'bg-[#00FF88] text-black' : 'bg-[#1A1A1A] text-[#888]'
                                }`}>
                                    {project.region}
                                </span>
                                <div className="flex gap-1">
                                    <div className={`w-1.5 h-1.5 rounded-full animate-pulse`} style={{ backgroundColor: project.status === 'on-track' ? '#00FF88' : project.status === 'problematic' ? '#FF4D4D' : '#555' }}></div>
                                </div>
                            </div>
                            <h3 className={`font-semibold text-sm leading-tight ${selectedProject?.id === project.id ? 'text-white' : 'text-[#EDEDED]'}`}>
                                {project.title}
                            </h3>
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex items-center gap-1.5 text-[9px] font-bold uppercase tracking-widest text-[#555]">
                                    <Users className="w-3 h-3" />
                                    <span>{12 + Math.floor(Math.random() * 10)} Verification Proofs</span>
                                </div>
                                <ChevronRight className={`w-3 h-3 transition-transform group-hover:translate-x-0.5 ${selectedProject?.id === project.id ? 'text-[#00FF88]' : 'text-[#333]'}`} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Quick Stats Footer */}
                <div className="p-6 border-t border-[#1A1A1A] bg-[#080808] grid grid-cols-2 gap-4 flex-shrink-0">
                    <div>
                        <p className="text-xl font-bold text-[#EDEDED] tracking-tighter">1,284</p>
                        <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Active Projects</p>
                    </div>
                    <div>
                        <p className="text-xl font-bold text-[#FF4D4D] tracking-tighter">25</p>
                        <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">At Risk Sites</p>
                    </div>
                </div>
            </aside>

            {/* Right Side: Map */}
            <div className="flex-1 relative bg-[#050505] overflow-hidden">
                <InteractiveMap 
                    projects={projects} 
                    onProjectSelect={setSelectedProject} 
                />
                
                {/* Map Overlay Info */}
                <div className="absolute top-6 right-6 flex flex-col gap-4 pointer-events-none z-10 w-64">
                    <div className="bg-[#080808]/90 backdrop-blur-md p-5 rounded-xl border border-[#1A1A1A] shadow-2xl">
                        <p className="text-[9px] font-bold text-[#555] uppercase tracking-[0.2em] mb-4">Real-time Activity</p>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-[#00FF88]/10 flex items-center justify-center shrink-0 border border-[#00FF88]/20">
                                    <Activity className="w-4 h-4 text-[#00FF88]" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-[#EDEDED] truncate">Object Verification Uploaded</p>
                                    <p className="text-[9px] text-[#555] uppercase tracking-tighter">2m ago • Yunusabad District</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 opacity-50">
                                <div className="w-8 h-8 rounded-full bg-[#3b82f6]/10 flex items-center justify-center shrink-0 border border-[#3b82f6]/20">
                                    <MapIcon className="w-4 h-4 text-[#3b82f6]" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-[#EDEDED] truncate">Phase Update Synced</p>
                                    <p className="text-[9px] text-[#555] uppercase tracking-tighter">12m ago • Mirzo Ulugbek</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-[#080808]/90 backdrop-blur-md p-4 rounded-xl border border-[#1A1A1A] shadow-2xl">
                         <div className="flex items-center gap-3">
                            <div className="w-2 h-2 rounded-full bg-[#00FF88]"></div>
                            <span className="text-[10px] uppercase text-[#888] font-bold tracking-widest">On Track Pipeline</span>
                         </div>
                         <div className="flex items-center gap-3 mt-2">
                            <div className="w-2 h-2 rounded-full bg-[#FF4D4D]"></div>
                            <span className="text-[10px] uppercase text-[#888] font-bold tracking-widest">Under Review / Stalled</span>
                         </div>
                    </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 flex gap-4 pointer-events-none">
                    <div className="flex-1 bg-black/40 backdrop-blur-sm border border-[#1A1A1A] p-4 rounded-xl">
                        <span className="text-[9px] text-[#555] font-bold uppercase tracking-widest block mb-1">Total Investment</span>
                        <div className="text-xl font-bold tracking-tighter text-[#EDEDED]">$842.0M</div>
                    </div>
                </div>
            </div>
          </div>
        )}

        {activeTab === 'statistics' && <StatisticsView />}
        {activeTab === 'admin' && <AdminPanel />}
      </main>

      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail 
            project={selectedProject} 
            onClose={() => setSelectedProject(null)} 
            onReport={() => setIsReportModalOpen(true)}
          />
        )}
      </AnimatePresence>

      {selectedProject && (
        <ReportModal 
            project={selectedProject} 
            isOpen={isReportModalOpen} 
            onClose={() => setIsReportModalOpen(false)} 
        />
      )}
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Dashboard />
    </AuthProvider>
  );
}

