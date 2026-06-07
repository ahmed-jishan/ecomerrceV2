import { Category } from '@/types';
import { db } from './config';

export async function getAllCategories(): Promise<Category[]> {
  if (!db) return [];
  const { collection, getDocs, query, orderBy } = await import('firebase/firestore');
  const q = query(collection(db, 'categories'), orderBy('name'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Category));
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  if (!db) return null;
  const { collection, getDocs, query, where } = await import('firebase/firestore');
  const q = query(collection(db, 'categories'), where('slug', '==', slug));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as Category;
}

export async function addCategory(category: Omit<Category, 'id'>): Promise<string> {
  if (!db) return '';
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const docRef = await addDoc(collection(db, 'categories'), { ...category, createdAt: serverTimestamp() });
  return docRef.id;
}

export async function updateCategory(id: string, updates: Partial<Category>): Promise<void> {
  if (!db) return;
  const { doc, updateDoc, serverTimestamp } = await import('firebase/firestore');
  await updateDoc(doc(db, 'categories', id), { ...updates, updatedAt: serverTimestamp() });
}

export async function deleteCategory(id: string): Promise<void> {
  if (!db) return;
  const { doc, deleteDoc } = await import('firebase/firestore');
  await deleteDoc(doc(db, 'categories', id));
}