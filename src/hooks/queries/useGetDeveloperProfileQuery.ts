import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';

import { DeveloperProfilesAPI } from '@/API/DeveloperProfilesAPI';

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

	return useQuery({
		queryKey: ['developerProfiles', 'me'],
		queryFn: () => developerProfilesAPI.getUserProfile(),
		enabled: isAuthenticated && !isAuthLoading,
		staleTime: 5 * 60 * 1000,
	});
};