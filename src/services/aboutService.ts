import { db } from '../firebaseConfig';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';

export interface AboutInfo {
  id?: string;
  name?: string;
  role?: string;
  description?: string;
  herodesc?: string;
  github?: string;
  linkedin?: string;
  email?: string;
  profileImage?: string;
}

export const getAbout = async (): Promise<AboutInfo | null> => {
  try {
    const q = query(collection(db, 'about'), orderBy('updatedAt', 'desc'), limit(1));
    const snapshot = await getDocs(q);
    if (!snapshot.empty) {
      const docItem = snapshot.docs[0];
      return { id: docItem.id, ...(docItem.data() as Omit<AboutInfo, 'id'>) };
    }
    // fallback: return first doc without ordering
    const all = await getDocs(collection(db, 'about'));
    if (!all.empty) {
      const docItem = all.docs[0];
      return { id: docItem.id, ...(docItem.data() as Omit<AboutInfo, 'id'>) };
    }
    return null;
  } catch (e) {
    console.error('getAbout error:', e);
    // final fallback: try to return any doc
    try {
      const all = await getDocs(collection(db, 'about'));
      if (!all.empty) {
        const docItem = all.docs[0];
        return { id: docItem.id, ...(docItem.data() as Omit<AboutInfo, 'id'>) };
      }
    } catch (err) {
      console.error('getAbout fallback error:', err);
    }
    return null;
  }
};
