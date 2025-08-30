'use client';

import { useRouter } from 'next/navigation';
import { useAppDispatch } from '../store/hooks';
import { clearToken } from '../store/slices/authSlice';

export function useLogout() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  return async function logout() {
    document.cookie = 'token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';

    dispatch(clearToken());

    router.push('/login');
  };
}
