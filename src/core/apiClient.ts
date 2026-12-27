import { AppError } from './errors';
import { session } from './session';

const BASE_URL = 'https://ecommerce.routemisr.com/api/v1';
const TIMEOUT = 15000;

type Options = {
  method?: 'GET' | 'POST' | 'DELETE';
  body?: object;
  auth?: boolean;
};

export async function request<T = any>(
  path: string,
  { method = 'GET', body, auth = false }: Options = {},
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (auth) {
    const token = await session.getToken();
    if (!token) {
      throw new AppError('unauthorized', 'سجّل الدخول من جديد');
    }
    headers.token = token;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT);
  let response: Response;
  let data: any;
  try {
    response = await fetch(BASE_URL + path, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });
    data = await response.json().catch(() => null);
  } catch (error) {
    throw (error as Error).name === 'AbortError'
      ? new AppError('timeout', 'السيرفر اتأخر في الرد، حاول تاني')
      : new AppError('network', 'مفيش اتصال بالإنترنت');
  } finally {
    clearTimeout(timer);
  }

  if (!response.ok) {
    const message: string | undefined = data?.errors?.msg || data?.message;
    if (response.status === 401) {
      throw new AppError('unauthorized', message || 'انتهت الجلسة');
    }
    if (response.status >= 500) {
      throw new AppError('server', 'في مشكلة في السيرفر، حاول بعد شوية');
    }
    throw new AppError('request', message || 'الطلب فشل');
  }
  if (!data) {
    throw new AppError('server', 'رد غير متوقع من السيرفر');
  }
  return data as T;
}
