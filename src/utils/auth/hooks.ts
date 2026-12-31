import { useMutation, useQuery } from '@tanstack/react-query';
import { client, Keys } from '@/api/hooks';
import { AccessToken } from './server';
import { callReturn, callDefault } from '@/utils/fetch/core';
import Router from 'next/router';

/**
 * Get discord oauth2 access token if logged in, otherwise return null
 */
async function auth() {
  return await callReturn<AccessToken | null>('/api/auth', {
    request: {
      method: 'GET',
    },
    // Chưa đăng nhập là trạng thái bình thường, không phải lỗi
    allowed: {
      401: () => null,
    },
  });
}

export async function logout() {
  await callDefault(`/api/auth/signout`, {
    request: {
      method: 'POST',
    },
  });

  // Xoá dữ liệu của user vừa đăng xuất khỏi cache
  client.removeQueries({ predicate: (query) => query.queryKey[0] !== Keys.login[0] });
  await client.invalidateQueries(Keys.login);
  await Router.push('/user/home');
}

type SessionResult =
  | {
      status: 'authenticated';
      session: AccessToken;
    }
  | {
      status: 'loading' | 'unauthenticated';
      session: null;
    };

export function useSession(): SessionResult {
  // retryOnMount: false để lỗi không làm trạng thái quay lại "loading" mỗi khi component mount
  const { isError, isLoading, data } = useQuery(Keys.login, () => auth(), { retryOnMount: false });

  if (isError || data === null)
    return {
      status: 'unauthenticated',
      session: null,
    };

  if (isLoading)
    return {
      status: 'loading',
      session: null,
    };

  return {
    status: 'authenticated',
    session: data as AccessToken,
  };
}

export function useAccessToken() {
  const { session } = useSession();

  return session?.access_token;
}

export function useLogoutMutation() {
  return useMutation(['logout'], () => logout());
}