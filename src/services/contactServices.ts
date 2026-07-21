import { db } from "../firebaseConfig";
import { collection, addDoc, getDocs, deleteDoc, doc, query, orderBy, updateDoc, serverTimestamp } from "firebase/firestore";

const CONTACT_COLLECTION = "contactMessages";
const CONTACT_INFO_COLLECTION = "contacts";

export const saveToFirebase = async (formData: any) => {
  const payload = {
    ...formData,
    status: "new",
    createdAt: serverTimestamp(),
  };

  const docRef = await addDoc(collection(db, CONTACT_COLLECTION), payload);
  return { id: docRef.id, ...payload };
};

export const getContactMessages = async () => {
  const q = query(collection(db, CONTACT_COLLECTION), orderBy("createdAt", "desc"));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((docItem) => ({ id: docItem.id, ...docItem.data() }));
};

export const getFooterContactInfo = async () => {
  const snapshot = await getDocs(collection(db, CONTACT_INFO_COLLECTION));
  if (snapshot.empty) {
    return null;
  }

  const docItem = snapshot.docs[0];
  return { id: docItem.id, ...docItem.data() };
};

export const deleteContactMessage = async (id: string) => {
  await deleteDoc(doc(db, CONTACT_COLLECTION, id));
};

export const updateContactMessage = async (id: string, patch: Partial<any>) => {
  await updateDoc(doc(db, CONTACT_COLLECTION, id), patch);
};
