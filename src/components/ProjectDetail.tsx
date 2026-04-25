import React from 'react';
import { Project } from '../types';
import { X, Calendar, Wallet, Building2, MapPin, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { motion } from 'motion/react';

export default function ProjectDetail({ project, onClose, onReport }: { project: Project; onClose: () => void; onReport: () => void }) {
  const progressPercent = Math.round((project.spent / project.budget) * 100);

  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 30, stiffness: 300 }}
      className="fixed inset-y-0 right-0 w-full max-w-sm bg-[#080808] shadow-2xl z-50 overflow-y-auto border-l border-[#1A1A1A] flex flex-col"
    >
      <div className="relative h-48 bg-[#111] overflow-hidden shrink-0">
        <img 
          src={project.images[0] || 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800'} 
          alt={project.title}
          className="w-full h-full object-cover opacity-60"
        />
        <button 
          onClick={onClose}
          className="absolute top-4 left-4 p-2 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-white/20 transition-all z-10"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="absolute bottom-4 left-4 right-4 z-10">
             <span className="px-2 py-0.5 bg-[#1A1A1A] border border-[#222] text-[8px] uppercase tracking-widest text-[#00FF88] rounded mb-2 inline-block">ID: OQ-2024-{project.id.toUpperCase()}</span>
             <h2 className="text-xl font-bold text-white leading-tight tracking-tight">{project.title}</h2>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] to-transparent"></div>
      </div>

      <div className="p-6 flex-1 space-y-6">
        <div>
            <p className="text-[#888] text-xs font-medium">{project.region} District, Tashkent City • Block 19</p>
        </div>

        {/* Progress Section */}
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-[10px] mb-2 tracking-widest uppercase">
              <span className="text-[#555] font-bold">Budget Utilization</span>
              <span className="text-white font-medium">{progressPercent}%</span>
            </div>
            <div className="h-1 w-full bg-[#1A1A1A] rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                className="h-full bg-[#00FF88]"
              />
            </div>
            <p className="text-[9px] text-[#555] mt-2 uppercase tracking-wide font-bold">
                ${project.spent.toLocaleString()} / ${project.budget.toLocaleString()} Allocated
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#111] rounded-lg border border-[#1A1A1A]">
              <span className="block text-[9px] text-[#555] uppercase font-bold mb-1 tracking-widest">Contractor</span>
              <span className="text-[10px] font-medium text-[#EDEDED]">{project.contractorName}</span>
            </div>
            <div className="p-3 bg-[#111] rounded-lg border border-[#1A1A1A]">
              <span className="block text-[9px] text-[#555] uppercase font-bold mb-1 tracking-widest">Completion</span>
              <span className="text-[10px] font-medium text-[#EDEDED]">{new Date(project.officialEndDate).toLocaleDateString()}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-bold">Object Details</h3>
            <p className="text-[#888] text-xs leading-relaxed italic">
                {project.description}
            </p>
        </div>

        {/* Verification Gallery (Mockup) */}
        <div className="">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-[10px] uppercase tracking-[0.2em] text-[#555] font-bold">Verification Proofs</h3>
            <span className="text-[8px] bg-[#FF4D4D]/10 text-[#FF4D4D] px-2 py-0.5 rounded-full font-bold uppercase tracking-widest">3 Flags</span>
          </div>
          <div className="grid grid-cols-3 gap-2 h-16">
            <div className="bg-[#111] border border-[#1A1A1A] rounded-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-[#00FF88]/5"></div>
                <div className="absolute bottom-1 left-1 text-[7px] text-white/50 uppercase font-black">Jan 20</div>
            </div>
            <div className="bg-[#111] border border-[#FF4D4D]/30 rounded-sm relative overflow-hidden group">
                <div className="absolute inset-0 bg-[#FF4D4D]/10"></div>
                <div className="absolute bottom-1 left-1 text-[7px] text-[#FF4D4D] uppercase font-black">Feb 04</div>
            </div>
            <div className="bg-[#111] border border-dashed border-[#222] rounded-sm flex items-center justify-center text-[#333] hover:border-[#00FF88] hover:text-[#00FF88] cursor-pointer transition-all">
                <ImageIcon className="w-4 h-4" />
            </div>
          </div>
        </div>

        <div className="pt-6 mt-auto">
          <button 
            onClick={onReport}
            className="w-full bg-[#EDEDED] text-black py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-white transition-all shadow-xl active:scale-95"
          >
            Submit Verification Photo
          </button>
          <p className="text-center text-[9px] text-[#555] mt-4 uppercase tracking-[0.1em] font-bold">Data synced 4h ago • Ministry Open API</p>
        </div>
      </div>
    </motion.div>
  );
}
