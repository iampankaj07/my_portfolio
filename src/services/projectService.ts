import { db } from '../firebaseConfig';
import { collection,getDocs } from 'firebase/firestore';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  github: string;
  demo: string;
}

export const getProjects = async (): Promise<Project[]> => {
  const snapshot = await getDocs(collection(db, "projects"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as Project));
};
