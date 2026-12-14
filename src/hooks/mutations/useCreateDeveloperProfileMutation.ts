import { useAuth0 } from '@auth0/auth0-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useMemo } from 'react';

import { DeveloperProfilesAPI } from '@/API/DeveloperProfilesAPI';
import { CreateDeveloperProfileRequest } from '@/types/DeveloperProfile';

export const useCreateDeveloperProfileMutation = () => {
	const { getAccessTokenSilently } = useAuth0();

	const queryClient = useQueryClient();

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

	return useMutation({
		mutationFn: (request: CreateDeveloperProfileRequest) => developerProfilesAPI.create(request),
		onSuccess: async () => {
			await queryClient.invalidateQueries({
				queryKey: ['developerProfiles', 'me'],
			});
		},

	});
};