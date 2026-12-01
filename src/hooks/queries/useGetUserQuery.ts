import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { UsersAPI } from '@/API/UsersAPI';

export const useGetUserQuery = () => {
	const { getAccessTokenSilently, isAuthenticated, isLoading: isAuthLoading } = useAuth0();

	const usersAPI = useMemo(
		() => new UsersAPI({
			getAccessToken: async (): Promise<string> => {
				const token = await getAccessTokenSilently({});

				if (!token) {
					throw new Error('Unable to retrieve access token');
				}

				return token;
			},
		}),
		[getAccessTokenSilently]
	);

	return useQuery({
		queryKey: ['users', 'me'],
		queryFn: () => usersAPI.getCurrentUser(),
		enabled: isAuthenticated && !isAuthLoading,
		staleTime: 5 * 60 * 1000,
	});
};