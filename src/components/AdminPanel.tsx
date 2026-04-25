import React, { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, onSnapshot, query, doc, updateDoc, deleteDoc } from 'firebase/firestore';
import { Report, Project } from '../types';
import { Check, X, Eye, Clock, AlertTriangle, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function AdminPanel() {
  const [reports, setReports] = useState<Report[]>([]);
  const [projects, setProjects] = useState<Record<string, Project>>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubReports = onSnapshot(query(collection(db, 'reports')), (snapshot) => {
      setReports(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Report[]);
      setLoading(false);
    });

    const unsubProjects = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projMap: Record<string, Project> = {};
      snapshot.docs.forEach(doc => { projMap[doc.id] = { id: doc.id, ...doc.data() } as Project; });
      setProjects(projMap);
    });

    return () => { unsubReports(); unsubProjects(); };
  }, []);

  const handleAction = async (reportId: string, status: 'approved' | 'rejected') => {
    try {
      await updateDoc(doc(db, 'reports', reportId), { status });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `reports/${reportId}`);
    }
  };

  const pendingReports = reports.filter(r => r.status === 'pending');

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8 h-full overflow-y-auto">
      <header className="flex justify-between items-end">
        <div>
          <h2 className="text-4xl font-black text-[#EDEDED] tracking-tighter">Moderation Desk</h2>
          <p className="text-[#555] font-bold uppercase tracking-widest text-[10px] mt-2">Incoming field reports awaiting verification</p>
        </div>
        <div className="flex gap-4">
            <div className="px-4 py-2 bg-[#111] border border-[#222] rounded-xl shadow-2xl">
                <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">Pending Audit</p>
                <p className="text-xl font-bold text-amber-500 tracking-tighter">{pendingReports.length}</p>
            </div>
            <div className="px-4 py-2 bg-[#111] border border-[#222] rounded-xl shadow-2xl">
                <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest">System Approved</p>
                <p className="text-xl font-bold text-[#00FF88] tracking-tighter">{reports.filter(r => r.status === 'approved').length}</p>
            </div>
        </div>
      </header>

      <div className="grid grid-cols-1 gap-6">
        <AnimatePresence>
          {pendingReports.map(report => (
            <motion.div 
              key={report.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="bg-[#080808] rounded-2xl border border-[#1A1A1A] shadow-2xl overflow-hidden flex flex-col md:flex-row group hover:border-[#333] transition-all"
            >
              <div className="md:w-64 h-48 md:h-auto bg-[#111] relative overflow-hidden shrink-0">
                <img 
                  src={report.mediaUrl} 
                  alt="Report content"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                />
                <div className="absolute top-4 left-4">
                    <span className="px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[8px] font-bold text-[#00FF88] uppercase tracking-widest border border-[#00FF88]/20 flex items-center gap-1.5">
                        <ShieldCheck className="w-3 h-3" />
                        Trust Score: 0.98
                    </span>
                </div>
              </div>

              <div className="flex-1 p-8 flex flex-col justify-between">
                <div>
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <p className="text-[9px] font-bold text-[#555] uppercase tracking-widest mb-1">Target Object</p>
                            <h3 className="text-xl font-bold text-[#EDEDED] tracking-tight truncate max-w-sm">
                                {projects[report.projectId]?.title || 'Loading object...'}
                            </h3>
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 bg-[#111] border border-[#222] rounded-full text-[9px] font-bold text-[#555] uppercase tracking-widest">
                            <Clock className="w-3 h-3" />
                            {new Date(report.createdAt).toLocaleString()}
                        </div>
                    </div>
                    
                    <p className="text-[#888] text-sm italic mb-8 border-l-2 border-[#1A1A1A] pl-4">"{report.comment}"</p>

                    <div className="flex flex-wrap gap-3">
                        {report.lat && report.lng && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00FF88]/10 text-[#00FF88] rounded-lg text-[9px] font-bold uppercase tracking-widest border border-[#00FF88]/20">
                                <Check className="w-3 h-3" />
                                GPS Verified
                            </div>
                        )}
                        {report.isAnonymous && (
                            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FF4D4D]/10 text-[#FF4D4D] rounded-lg text-[9px] font-bold uppercase tracking-widest border border-[#FF4D4D]/20">
                                <AlertTriangle className="w-3 h-3" />
                                Stealth Identity
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex gap-4 mt-10 border-t border-[#1A1A1A] pt-8">
                    <button 
                        onClick={() => handleAction(report.id, 'approved')}
                        className="flex-1 flex items-center justify-center gap-2 py-4 bg-[#00FF88] text-black rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-[#00e67a] shadow-xl shadow-[#00FF88]/10 transition-all active:scale-[0.98]"
                    >
                        <Check className="w-4 h-4" /> Verify Evidence
                    </button>
                    <button 
                         onClick={() => handleAction(report.id, 'rejected')}
                        className="flex-1 flex items-center justify-center gap-2 py-4 bg-transparent border border-[#FF4D4D] text-[#FF4D4D] rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-[#FF4D4D]/10 transition-all"
                    >
                        <X className="w-4 h-4" /> Reject Audit
                    </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        
        {pendingReports.length === 0 && !loading && (
            <div className="text-center py-24 bg-[#080808] rounded-3xl border border-dashed border-[#1A1A1A]">
                <ShieldCheck className="w-12 h-12 text-[#00FF88] mx-auto mb-6 opacity-20" />
                <h3 className="text-xl font-bold text-[#EDEDED] tracking-tight">System Integrity Maximum</h3>
                <p className="text-[#555] uppercase tracking-widest text-[10px] font-bold mt-2">All incoming packets have been audited</p>
            </div>
        )}
      </div>
    </div>
  );
}
