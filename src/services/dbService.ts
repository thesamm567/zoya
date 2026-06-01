import { 
  doc, 
  setDoc, 
  getDoc, 
  collection, 
  addDoc, 
  query, 
  orderBy, 
  limit, 
  getDocs,
  serverTimestamp,
  Timestamp 
} from "firebase/firestore";
import { db, handleFirestoreError } from "../lib/firebase";

export interface UserProfile {
  displayName: string;
  email: string;
  preferences?: {
    isMuted?: boolean;
  };
  createdAt: Timestamp | any;
  updatedAt: Timestamp | any;
}

export interface ChatMessage {
  sender: "user" | "zoya";
  text: string;
  timestamp: Timestamp | any;
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  try {
    const docRef = doc(db, "users", userId);
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
      return docSnap.data() as UserProfile;
    }
    return null;
  } catch (e) {
    handleFirestoreError(e, 'get', `users/${userId}`);
  }
}

export async function createUserProfile(userId: string, profile: Partial<UserProfile>) {
  try {
    const docRef = doc(db, "users", userId);
    const fullProfile = {
      ...profile,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    await setDoc(docRef, fullProfile);
  } catch (e) {
    handleFirestoreError(e, 'create', `users/${userId}`);
  }
}

export async function updateUserProfile(userId: string, profile: Partial<UserProfile>) {
  try {
    const docRef = doc(db, "users", userId);
    await setDoc(docRef, {
      ...profile,
      updatedAt: serverTimestamp(),
    }, { merge: true });
  } catch (e) {
    handleFirestoreError(e, 'update', `users/${userId}`);
  }
}

export async function saveChatMessage(userId: string, sender: "user" | "zoya", text: string) {
  try {
    const chatsRef = collection(db, "users", userId, "chats");
    await addDoc(chatsRef, {
      sender,
      text,
      timestamp: serverTimestamp(),
    });
  } catch (e) {
    handleFirestoreError(e, 'create', `users/${userId}/chats/...`);
  }
}

export async function getChatHistory(userId: string, limitCount = 50): Promise<ChatMessage[]> {
  try {
    const chatsRef = collection(db, "users", userId, "chats");
    const q = query(chatsRef, orderBy("timestamp", "asc"), limit(limitCount));
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => doc.data() as ChatMessage);
  } catch (e) {
    handleFirestoreError(e, 'list', `users/${userId}/chats`);
  }
}
