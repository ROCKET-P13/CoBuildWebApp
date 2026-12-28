import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';

import { APIError, DeveloperProfileQueryKeys, useDeveloperProfilesAPI } from '@/hooks/useProjectsAPI';
import { DeveloperProfile } from '@/types/DeveloperProfile';

export const useGetPublicDeveloperProfileQuery = (userName: string | undefined) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const developerProfilesAPI = useDeveloperProfilesAPI();

	return useQuery<DeveloperProfile, APIError>({
		queryKey: DeveloperProfileQueryKeys.byUserName(userName ?? ''),
		queryFn: () => developerProfilesAPI.getByUserName(userName!),
		enabled: isAuthenticated && !isAuthLoading && !!userName,
		staleTime: 5 * 60 * 1000,
		retry: (failureCount, error) => {
			if ([401, 403, 404].includes(error.status)) {
				return false;
			}

			return failureCount < 2;
		},
	});
};
