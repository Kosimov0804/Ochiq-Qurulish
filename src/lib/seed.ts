import { db } from './firebase';
import { collection, addDoc, getDocs, query, limit } from 'firebase/firestore';

const MOCK_PROJECTS = [
  {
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
  },
  {
    title: 'New High-Speed Rail Terminal',
    description: 'Construction of a state-of-the-art terminal for regional high-speed connections.',
    status: 'ongoing',
    region: 'Yakkasaray District',
    budget: 45000000,
    spent: 12000000,
    contractorName: 'Global Transit Systems',
    lat: 41.2911,
    lng: 69.2597,
    officialEndDate: '2028-09-01',
    images: ['https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  },
  {
    title: 'Solar Energy Farm Phase 1',
    description: 'Large scale solar installation to provide clean energy for the northern districts.',
    status: 'on-track',
    region: 'Mirzo Ulugbek',
    budget: 25000000,
    spent: 18000000,
    contractorName: 'EcoPower Solutions',
    lat: 41.3333,
    lng: 69.3333,
    officialEndDate: '2025-12-01',
    images: ['https://images.unsplash.com/photo-1509391366360-fe5bb658582f?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  },
  {
    title: 'Community Sports Complex',
    description: 'A multi-purpose sports facility including an Olympic-sized pool and indoor courts.',
    status: 'on-track',
    region: 'Yunusabad District',
    budget: 5500000,
    spent: 2200000,
    contractorName: 'ActiveBuild Co.',
    lat: 41.3667,
    lng: 69.2833,
    officialEndDate: '2026-03-15',
    images: ['https://images.unsplash.com/photo-1540324155974-75223c341b52?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  },
  {
    title: 'Digital Silk Road Data Center',
    description: 'Hyperscale data center to support the region\'s growing digital economy and cloud services.',
    status: 'ongoing',
    region: 'Sergeli District',
    budget: 35000000,
    spent: 8500000,
    contractorName: 'DataInfra Global',
    lat: 41.2167,
    lng: 69.2333,
    officialEndDate: '2027-11-20',
    images: ['https://images.unsplash.com/photo-1558494949-ef0109159d24?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  },
  {
    title: 'Water Purification Plant Alpha',
    description: 'Critical infrastructure project to ensure clean drinking water supply for 500k residents.',
    status: 'problematic',
    region: 'Bektemir District',
    budget: 15000000,
    spent: 11000000,
    contractorName: 'PureFlow Technologies',
    lat: 41.2500,
    lng: 69.3167,
    officialEndDate: '2025-08-30',
    images: ['https://images.unsplash.com/photo-1581094794329-c8112c4e5190?auto=format&fit=crop&q=80&w=800'],
    updatedAt: new Date().toISOString()
  }
];

export async function seedDatabase() {
  const snapshot = await getDocs(collection(db, 'projects'));
  if (snapshot.size < MOCK_PROJECTS.length) {
    console.log("Adding missing mock projects...");
    const existingTitles = snapshot.docs.map(d => d.data().title);
    for (const project of MOCK_PROJECTS) {
      if (!existingTitles.includes(project.title)) {
        await addDoc(collection(db, 'projects'), project);
      }
    }
    console.log("Seeding complete.");
  }
}
