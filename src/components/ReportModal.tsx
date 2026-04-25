import React, { useState } from 'react';
import { auth, db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { Project } from '../types';
import { Camera, X, Check, Loader2 } from 'lucide-react';
import exifr from 'exifr';
import { motion, AnimatePresence } from 'motion/react';

export default function ReportModal({ project, isOpen, onClose }: { project: Project; isOpen: boolean; onClose: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [metadata, setMetadata] = useState<{ lat?: number; lng?: number; date?: Date } | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      try {
        const exif = await exifr.gps(selectedFile);
        if (exif) {
          setMetadata({ lat: exif.latitude, lng: exif.longitude });
        }
      } catch (err) {
        console.warn("Could not read EXIF data", err);
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth.currentUser || !file) return;

    setUploading(true);
    try {
      // In a real app, upload file to Firebase Storage first
      // For this demo, we'll use a placeholder URL
      const mediaUrl = URL.createObjectURL(file); 

      await addDoc(collection(db, 'reports'), {
        projectId: project.id,
        userId: auth.currentUser.uid,
        mediaUrl: mediaUrl,
        mediaType: file.type.startsWith('image') ? 'image' : 'video',
        status: 'pending',
        comment,
        lat: metadata?.lat || 0,
        lng: metadata?.lng || 0,
        capturedAt: metadata?.date?.toISOString() || new Date().toISOString(),
        isAnonymous,
        verified: false,
        createdAt: new Date().toISOString()
      });
      onClose();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'reports');
    } finally {
      setUploading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#080808] rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border border-[#1A1A1A]"
      >
        <div className="p-6 border-b border-[#1A1A1A] flex justify-between items-center">
            <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-[#EDEDED]">Object Verification</h2>
            <button onClick={onClose} className="p-2 hover:bg-[#1A1A1A] rounded-full transition-colors">
                <X className="w-4 h-4 text-[#555]" />
            </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
            <div className="p-4 bg-[#111] rounded-xl border border-[#1A1A1A]">
                <p className="text-[10px] font-bold text-[#555] uppercase tracking-widest mb-1">Target Object</p>
                <p className="text-sm text-[#EDEDED] font-semibold">{project.title}</p>
            </div>

            <div className="space-y-2">
                <label className="block text-[10px] font-bold text-[#555] uppercase tracking-widest">Media Evidence</label>
                <div className="relative group cursor-pointer border border-dashed border-[#222] rounded-xl p-8 hover:border-[#00FF88] hover:bg-[#00FF88]/5 transition-all text-center">
                    <input 
                      type="file" 
                      accept="image/*,video/*" 
                      onChange={handleFileChange}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    {file ? (
                        <div className="flex flex-col items-center">
                            <Check className="w-6 h-6 text-[#00FF88] mb-2" />
                            <p className="text-[10px] font-bold text-[#EDEDED] uppercase">{file.name}</p>
                            {metadata?.lat && (
                                <p className="text-[8px] text-[#00FF88] mt-1 font-bold">EXIF GEOTAG DETECTED</p>
                            )}
                        </div>
                    ) : (
                        <div className="flex flex-col items-center">
                            <Camera className="w-6 h-6 text-[#333] mb-2 group-hover:text-[#00FF88]" />
                            <p className="text-[10px] text-[#555] font-bold uppercase tracking-widest">Upload Documentation</p>
                            <p className="text-[8px] text-gray-700 mt-1 uppercase">JPG, MP4 supported</p>
                        </div>
                    )}
                </div>
            </div>

            <div className="space-y-2">
                <label className="block text-[10px] font-bold text-[#555] uppercase tracking-widest">Observations</label>
                <textarea 
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    required
                    placeholder="Report state of construction..."
                    className="w-full px-4 py-3 bg-[#111] border border-[#222] rounded-xl text-sm text-white focus:border-[#00FF88] transition-all outline-none min-h-[100px] placeholder-[#333]"
                />
            </div>

            <div className="flex items-center gap-3">
                <input 
                    type="checkbox" 
                    id="anonymous"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="w-4 h-4 rounded-sm border-[#333] bg-[#050505] text-[#00FF88] focus:ring-[#00FF88] cursor-pointer"
                />
                <label htmlFor="anonymous" className="text-[10px] text-[#888] font-bold uppercase tracking-widest cursor-pointer">Submit using stealth identity</label>
            </div>

            <button
                type="submit"
                disabled={uploading || !file}
                className="w-full bg-[#EDEDED] text-black py-4 rounded-xl font-bold uppercase tracking-widest text-[10px] hover:bg-white disabled:bg-[#333] disabled:text-[#555] transition-all flex items-center justify-center gap-2"
            >
                {uploading ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Verifying...</>
                ) : (
                    "Confirm Submission"
                )}
            </button>
        </form>
      </motion.div>
    </div>
  );
}
