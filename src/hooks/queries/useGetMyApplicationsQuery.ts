import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';

import { APIError, ApplicationQueryKeys, useApplicationsAPI } from '@/hooks/useProjectsAPI';
import { ApplicationStatus, ProjectApplication } from '@/types/Application';

export const useGetMyApplicationsQuery = (status?: ApplicationStatus) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const applicationsAPI = useApplicationsAPI();

	return useQuery<ProjectApplication[], APIError>({
		queryKey: ApplicationQueryKeys.mine(status),
		queryFn: () => applicationsAPI.listMine(status),
		enabled: isAuthenticated && !isAuthLoading,
	});
};
