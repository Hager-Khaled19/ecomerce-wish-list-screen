import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import { request } from '../core/apiClient';
import { session } from '../core/session';

type Credentials = { email: string; password: string };
type RegisterData = Credentials & { fullName: string; phone: string };

const FIREBASE_MESSAGES: Record<string, string> = {
  'auth/invalid-credential': 'الإيميل أو الباسورد غلط',
  'auth/invalid-email': 'صيغة الإيميل غلط',
  'auth/email-already-in-use': 'الإيميل مستخدم قبل كده',
  'auth/weak-password': 'الباسورد ضعيف',
  'auth/network-request-failed': 'مفيش اتصال بالإنترنت',
  'auth/too-many-requests': 'محاولات كتير، استنى شوية',
};

const readable = (error: any) =>
  new Error(FIREBASE_MESSAGES[error.code] || error.message);

async function routeSignIn(email: string, password: string) {
  const data = await request<{ token: string }>('/auth/signin', {
    method: 'POST',
    body: { email, password },
  });
  await session.saveToken(data.token);
}

export async function registerUser({
  fullName,
  email,
  password,
  phone,
}: RegisterData) {
  const mail = email.trim();
  const name = fullName.trim();
  try {
    await request('/auth/signup', {
      method: 'POST',
      body: { name, email: mail, password, rePassword: password, phone },
    });
  } catch (error: any) {
    if (!/already exists/i.test(error.message)) {
      throw error;
    }
  }
  await routeSignIn(mail, password);

  try {
    const { user } = await createUserWithEmailAndPassword(auth, mail, password);
    await updateProfile(user, { displayName: name });
    return user;
  } catch (error: any) {
    if (error.code !== 'auth/email-already-in-use') {
      throw readable(error);
    }
    return loginUser({ email: mail, password });
  }
}

export async function loginUser({ email, password }: Credentials) {
  const mail = email.trim();
  let user;
  try {
    ({ user } = await signInWithEmailAndPassword(auth, mail, password));
  } catch (error) {
    throw readable(error);
  }
  try {
    await routeSignIn(mail, password);
  } catch (error: any) {
    await signOut(auth);
    throw error.type === 'unauthorized'
      ? new Error('الحساب ده مش موجود على Route، اعمله من Create Account')
      : error;
  }
  return user;
}

export async function logoutUser() {
  await session.clear();
  await signOut(auth);
}
