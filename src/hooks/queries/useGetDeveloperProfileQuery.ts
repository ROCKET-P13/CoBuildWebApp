import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { DeveloperProfilesAPI } from '@/API/DeveloperProfilesAPI';
import { DeveloperProfile } from '@/types/DeveloperProfile';

interface APIError {
	status: number;
	message: string;
	code?: string;
}

export const useGetDeveloperProfileQuery = () => {
	const { getAccessTokenSilently, isAuthenticated, isLoading: isAuthLoading } = useAuth0();

	const developerProfilesAPI = useMemo(
		() => new DeveloperProfilesAPI({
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

	return useQuery<DeveloperProfile | null, APIError>({
		queryKey: ['developerProfiles', 'me'],
		queryFn: async () => {
			try {
				return await developerProfilesAPI.getUserProfile();
			} catch (error) {
				const apiError = error as APIError;

				if (apiError.status === 404) {
					return null;
				}

				throw apiError;
			}
		},
		enabled: isAuthenticated && !isAuthLoading,
		staleTime: 5 * 60 * 1000,
		retry: (failureCount, error) => {
			if (error.status === 401 || error.status === 403) {
				return false;
			}

			return failureCount < 2;
		},
	});
};