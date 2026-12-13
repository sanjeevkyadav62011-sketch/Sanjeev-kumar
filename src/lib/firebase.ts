import { initializeApp } from 'firebase/app';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  onAuthStateChanged,
  type User,
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  collection,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  limit,
  getDocs,
  serverTimestamp,
  type Timestamp,
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

async function testConnection(): Promise<void> {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
void testConnection();

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export type KhagariaBlock =
  | 'Khagaria Sadar'
  | 'Alauli'
  | 'Gogri'
  | 'Parbatta'
  | 'Beldaur'
  | 'Chautham'
  | 'Mansi';

export type ProblemCategory =
  | 'natural'
  | 'economic'
  | 'infrastructural'
  | 'technological'
  | 'marketing';

export interface HelpRequestRecord {
  id: string;
  userId: string;
  farmerName: string;
  block: KhagariaBlock;
  village: string;
  cropType: string;
  problemCategory: ProblemCategory;
  description: string;
  status: 'submitted' | 'resolved';
  farmerNote?: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface CreateHelpRequestInput {
  farmerName: string;
  block: KhagariaBlock;
  village: string;
  cropType: string;
  problemCategory: ProblemCategory;
  description: string;
}

export async function signInWithGoogle(): Promise<User> {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
}

export async function signOutFarmer(): Promise<void> {
  await signOut(auth);
}

export function subscribeToAuth(callback: (user: User | null) => void): () => void {
  return onAuthStateChanged(auth, callback);
}

function toMillis(val: unknown): number {
  if (val && typeof val === 'object' && 'toMillis' in val && typeof (val as Timestamp).toMillis === 'function') {
    return (val as Timestamp).toMillis();
  }
  return Date.now();
}

export async function fetchMyHelpRequests(uid: string): Promise<HelpRequestRecord[]> {
  const path = 'helpRequests';
  try {
    const q = query(collection(db, path), where('userId', '==', uid), limit(25));
    const snapshot = await getDocs(q);
    const items: HelpRequestRecord[] = snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        userId: String(data.userId ?? ''),
        farmerName: String(data.farmerName ?? ''),
        block: data.block as KhagariaBlock,
        village: String(data.village ?? ''),
        cropType: String(data.cropType ?? ''),
        problemCategory: data.problemCategory as ProblemCategory,
        description: String(data.description ?? ''),
        status: data.status === 'resolved' ? 'resolved' : 'submitted',
        farmerNote: typeof data.farmerNote === 'string' ? data.farmerNote : undefined,
        createdAtMs: toMillis(data.createdAt),
        updatedAtMs: toMillis(data.updatedAt),
      };
    });
    return items.sort((a, b) => b.createdAtMs - a.createdAtMs);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createHelpRequest(
  uid: string,
  input: CreateHelpRequestInput
): Promise<string> {
  const randomSuffix = Math.random().toString(36).slice(2, 8);
  const requestId = `req_${Date.now()}_${randomSuffix}`;
  const path = `helpRequests/${requestId}`;

  const payload = {
    userId: uid,
    farmerName: input.farmerName.trim().slice(0, 80),
    block: input.block,
    village: input.village.trim().slice(0, 100),
    cropType: input.cropType.trim().slice(0, 60),
    problemCategory: input.problemCategory,
    description: input.description.trim().slice(0, 800),
    status: 'submitted' as const,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  try {
    await setDoc(doc(db, 'helpRequests', requestId), payload);
    return requestId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function resolveHelpRequest(
  requestId: string,
  farmerNote?: string
): Promise<void> {
  const path = `helpRequests/${requestId}`;
  try {
    const trimmedNote = (farmerNote ?? '').trim().slice(0, 300);
    await updateDoc(doc(db, 'helpRequests', requestId), {
      status: 'resolved',
      farmerNote: trimmedNote,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteHelpRequest(requestId: string): Promise<void> {
  const path = `helpRequests/${requestId}`;
  try {
    await deleteDoc(doc(db, 'helpRequests', requestId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
