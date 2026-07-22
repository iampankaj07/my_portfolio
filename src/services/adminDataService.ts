import { db } from '../firebaseConfig';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  getDoc,
  setDoc,
  query,
  orderBy,
  limit,
  Timestamp
} from 'firebase/firestore';

// Blog Management
export const blogAdminService = {
  getBlogs: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'blog'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  addBlog: async (blogData: any) => {
    try {
      const docRef = await addDoc(collection(db, 'blogs'), {
        ...blogData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  updateBlog: async (id: string, blogData: any) => {
    try {
      await updateDoc(doc(db, 'blogs', id), {
        ...blogData,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteBlog: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'blogs', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

// Project Management
export const projectAdminService = {
  getProjects: async (): Promise<any[]> => {
    try {
      const querySnapshot = await getDocs(collection(db, 'projects'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  addProject: async (projectData: any) => {
    try {
      const docRef = await addDoc(collection(db, 'projects'), {
        ...projectData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  // Bulk add projects: returns per-item result instead of failing all on first error
  bulkAddProjects: async (projects: any[]): Promise<Array<{ success: boolean; id?: string; error?: string }>> => {
    const results: Array<{ success: boolean; id?: string; error?: string }> = [];
    for (const p of projects) {
      try {
        if (p.id) {
          await setDoc(doc(db, 'projects', p.id), {
            ...p,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
          });
          results.push({ success: true, id: p.id });
        } else {
          const docRef = await addDoc(collection(db, 'projects'), {
            ...p,
            createdAt: Timestamp.now(),
            updatedAt: Timestamp.now(),
          });
          results.push({ success: true, id: docRef.id });
        }
      } catch (error: any) {
        results.push({ success: false, error: error?.message || String(error) });
      }
    }
    return results;
  },

  updateProject: async (id: string, projectData: any) => {
    try {
      await updateDoc(doc(db, 'projects', id), {
        ...projectData,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteProject: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'projects', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

// Skills Management
export const skillsAdminService = {
  getSkills: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'skills'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  addSkill: async (skillData: any) => {
    try {
      const docRef = await addDoc(collection(db, 'skills'), {
        ...skillData,
        createdAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  updateSkill: async (id: string, skillData: any) => {
    try {
      await updateDoc(doc(db, 'skills', id), {
        ...skillData,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteSkill: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'skills', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

// Experience Management
export const experienceAdminService = {
  getExperiences: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'experiences'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  addExperience: async (experienceData: any) => {
    try {
      const docRef = await addDoc(collection(db, 'experiences'), {
        ...experienceData,
        createdAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  updateExperience: async (id: string, experienceData: any) => {
    try {
      await updateDoc(doc(db, 'experiences', id), {
        ...experienceData,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteExperience: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'experiences', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

// Contact Messages Management
export const contactAdminService = {
  getMessages: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'contactMessages'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteMessage: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contactMessages', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

// Footer Contact Information Management
export const contactInfoAdminService = {
  getContacts: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'contacts'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  getContact: async (id: string): Promise<any> => {
    try {
      const docSnapshot = await getDoc(doc(db, 'contacts', id));
      if (!docSnapshot.exists()) {
        throw new Error('Contact info not found');
      }
      return { id: docSnapshot.id, ...docSnapshot.data() };
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  getLatestContact: async () => {
    try {
      const q = query(collection(db, 'contacts'), orderBy('updatedAt', 'desc'), limit(1));
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        return null;
      }
      const docItem = querySnapshot.docs[0];
      return { id: docItem.id, ...docItem.data() };
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  addContact: async (contactData: any) => {
    try {
      const docRef = await addDoc(collection(db, 'contacts'), {
        ...contactData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  updateContact: async (id: string, contactData: any) => {
    try {
      await updateDoc(doc(db, 'contacts', id), {
        ...contactData,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteContact: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'contacts', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};

// About Collection Management
export const aboutAdminService = {
  getAboutDocs: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'about'));
      return querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  getAboutDoc: async (id: string): Promise<any> => {
    try {
      const docSnapshot = await getDoc(doc(db, 'about', id));
      if (!docSnapshot.exists()) {
        throw new Error('About document not found');
      }
      return { id: docSnapshot.id, ...docSnapshot.data() };
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  getLatestAbout: async () => {
    try {
      const q = query(collection(db, 'about'), orderBy('updatedAt', 'desc'), limit(1));
      const querySnapshot = await getDocs(q);
      if (querySnapshot.empty) {
        // Try fallback
        const fallback = await getDocs(collection(db, 'about'));
        if (fallback.empty) return null;
        return { id: fallback.docs[0].id, ...fallback.docs[0].data() };
      }
      const docItem = querySnapshot.docs[0];
      return { id: docItem.id, ...docItem.data() };
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  addAbout: async (aboutData: any) => {
    try {
      const docRef = await addDoc(collection(db, 'about'), {
        ...aboutData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
      return docRef.id;
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  updateAbout: async (id: string, aboutData: any) => {
    try {
      await updateDoc(doc(db, 'about', id), {
        ...aboutData,
        updatedAt: Timestamp.now(),
      });
    } catch (error: any) {
      throw new Error(error.message);
    }
  },

  deleteAbout: async (id: string) => {
    try {
      await deleteDoc(doc(db, 'about', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};
