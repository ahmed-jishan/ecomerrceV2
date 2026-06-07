import { Product } from '@/types';
import { db } from './config';

export async function getAllProducts(): Promise<Product[]> {
  if (!db) return [];
  
  const { collection, getDocs, query, orderBy } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Product));
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!db) return null;
  const { collection, getDocs, query, where } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), where('slug', '==', slug));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  const doc = snapshot.docs[0];
  return { id: doc.id, ...doc.data() } as Product;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!db) return null;
  const { doc, getDoc } = await import('firebase/firestore');
  const docRef = doc(db, 'products', id);
  const docSnap = await getDoc(docRef);
  if (!docSnap.exists()) return null;
  return { id: docSnap.id, ...docSnap.data() } as Product;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  if (!db) return [];
  const { collection, getDocs, query, where, limit } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), where('isFeatured', '==', true), limit(8));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Product));
}

export async function getNewArrivals(): Promise<Product[]> {
  if (!db) return [];
  const { collection, getDocs, query, where, orderBy, limit } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), where('isNew', '==', true), orderBy('createdAt', 'desc'), limit(8));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Product));
}

export async function getBestsellers(): Promise<Product[]> {
  if (!db) return [];
  const { collection, getDocs, query, where, limit } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), where('isBestseller', '==', true), limit(8));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Product));
}

export async function getProductsByCategory(category: string): Promise<Product[]> {
  if (!db) return [];
  const { collection, getDocs, query, where, orderBy } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), where('category', '==', category), orderBy('createdAt', 'desc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Product));
}

export async function searchProducts(searchTerm: string): Promise<Product[]> {
  if (!db) return [];
  const { collection, getDocs, query, orderBy, where } = await import('firebase/firestore');
  const q = query(collection(db, 'products'), orderBy('name'), where('name', '>=', searchTerm), where('name', '<=', searchTerm + '\uf8ff'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc: any) => ({ id: doc.id, ...doc.data() } as Product));
}

export async function addProduct(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Promise<string> {
  if (!db) return '';
  const { collection, addDoc, serverTimestamp } = await import('firebase/firestore');
  const docRef = await addDoc(collection(db, 'products'), { ...product, createdAt: serverTimestamp(), updatedAt: serverTimestamp() });
  return docRef.id;
}

export async function updateProduct(id: string, updates: Partial<Product>): Promise<void> {
  if (!db) return;
  const { doc, updateDoc, serverTimestamp } = await import('firebase/firestore');
  await updateDoc(doc(db, 'products', id), { ...updates, updatedAt: serverTimestamp() });
}

export async function deleteProduct(id: string): Promise<void> {
  if (!db) return;
  const { doc, deleteDoc } = await import('firebase/firestore');
  await deleteDoc(doc(db, 'products', id));
}