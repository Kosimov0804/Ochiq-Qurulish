export interface Project {
  id: string;
  title: string;
  description: string;
  status: 'planned' | 'ongoing' | 'on-track' | 'delayed' | 'completed' | 'problematic';
  region: string;
  budget: number;
  spent: number;
  contractorName: string;
  lat: number;
  lng: number;
  officialEndDate: string;
  images: string[];
  updatedAt: string;
}

export interface Report {
  id: string;
  projectId: string;
  userId: string;
  mediaUrl: string;
  mediaType: 'image' | 'video';
  status: 'pending' | 'approved' | 'rejected';
  comment: string;
  lat?: number;
  lng?: number;
  capturedAt?: string;
  isAnonymous: boolean;
  verified: boolean;
  createdAt: string;
}

export interface UserProfile {
  uid: string;
  displayName: string;
  role: 'citizen' | 'admin';
  phone: string;
  createdAt: string;
}
