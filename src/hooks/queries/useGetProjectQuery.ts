import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useProjectsAPI } from '@/hooks/useProjectsAPI';
import { Project } from '@/types/Project';

export const useGetProjectQuery = (projectId: string | undefined) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const projectsAPI = useProjectsAPI();

	return useQuery<Project, APIError>({
		queryKey: ProjectQueryKeys.detail(projectId ?? ''),
		queryFn: () => projectsAPI.get(projectId!),
		enabled: isAuthenticated && !isAuthLoading && !!projectId,
		retry: (failureCount, error) => {
			if ([401, 403, 404].includes(error.status)) {
				return false;
			}

			return failureCount < 2;
		},
	});
};
