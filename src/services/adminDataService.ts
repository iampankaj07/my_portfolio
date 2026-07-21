import { db } from '../firebaseConfig';
import { 
  collection, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc,
  query,
  where,
  Timestamp
} from 'firebase/firestore';

// Blog Management
export const blogAdminService = {
  getBlogs: async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'blogs'));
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
  getProjects: async () => {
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
      const querySnapshot = await getDocs(collection(db, 'messages'));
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
      await deleteDoc(doc(db, 'messages', id));
    } catch (error: any) {
      throw new Error(error.message);
    }
  },
};
