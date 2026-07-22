import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD1FpdbRDHYffw0BENULERoVt2PMxa044g",
  authDomain: "blog-95773.firebaseapp.com",
  projectId: "blog-95773",
  storageBucket: "blog-95773.firebasestorage.app",
  messagingSenderId: "362673241106",
  appId: "1:362673241106:web:9fc7f0967429d02c4e2ccb",
  measurementId: "G-3H6GNLJ0EP"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

const blogPost = {
  title: "Flutter State Management and Its Future: A Roadmap",
  date: "2024-03-01",
  excerpt: "Understand the state management trends in Flutter, including new approaches coming up on the roadmap in 2024 and beyond.",
  image: "https://miro.medium.com/v2/resize:fit:4800/format:webp/1*jTGPE_bG-jehl49xSjxMDA.png",
  readTime: "8 min read",
  content: "State management remains one of the most discussed topics in the Flutter ecosystem. As the framework matures, the patterns and packages we use to manage state continue to evolve.\n\nIn this article, we look at the current trends, compare standard solutions like Bloc, Riverpod, and Provider, and outline the upcoming state management improvements on the Flutter roadmap for 2024 and beyond. We will explore how signals, reactive bindings, and lightweight stores are shaping the future of reactive UI architectures.",
  author: "Pankaj Dulal",
  category: "Flutter",
};

async function seed() {
  try {
    console.log("Authenticating admin user...");
    await signInWithEmailAndPassword(auth, "admin@example.com", "admin123456");
    console.log("Authentication successful! Writing to database...");

    const docRef = await addDoc(collection(db, "blog"), blogPost);
    console.log("SUCCESS: Blog post successfully seeded with Firestore ID:", docRef.id);
    process.exit(0);
  } catch (error) {
    console.error("ERROR: Error seeding blog post:", error);
    process.exit(1);
  }
}

seed();
