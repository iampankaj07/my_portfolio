// src/blogService.ts
import { db } from "../firebaseConfig";
import { collection, getDocs, doc, getDoc, addDoc, query, orderBy, Timestamp } from "firebase/firestore";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  author?: string;
  date: string;
  readTime: string;
  image: string;
}

export interface BlogReview {
  id: string;
  reviewerName: string;
  comment: string;
  rating: number;
  createdAt: any;
}

export const fetchBlogPosts = async (): Promise<BlogPost[]> => {
  const snapshot = await getDocs(collection(db, "blog"));
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() } as BlogPost));
};

export const fetchBlogPostById = async (id: string): Promise<BlogPost | null> => {
  const docRef = doc(db, "blog", id);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() } as BlogPost;
  }
  return null;
};

export const fetchBlogReviews = async (postId: string): Promise<BlogReview[]> => {
  const reviewsRef = collection(db, "blog", postId, "reviews");
  const q = query(reviewsRef, orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      reviewerName: data.reviewerName,
      comment: data.comment,
      rating: data.rating,
      createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : data.createdAt
    } as BlogReview;
  });
};

export const addBlogReview = async (postId: string, review: Omit<BlogReview, "id" | "createdAt">): Promise<string> => {
  const reviewsRef = collection(db, "blog", postId, "reviews");
  const docRef = await addDoc(reviewsRef, {
    ...review,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};

export const submitBlogFeedback = async (postId: string, helpful: boolean): Promise<string> => {
  const feedbackRef = collection(db, "blog", postId, "feedback");
  const docRef = await addDoc(feedbackRef, {
    helpful,
    createdAt: Timestamp.now()
  });
  return docRef.id;
};
