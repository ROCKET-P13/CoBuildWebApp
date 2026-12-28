import { useAuth0 } from '@auth0/auth0-react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useProjectsAPI } from '@/hooks/useProjectsAPI';
import { PagedProjects } from '@/types/Project';

export const useGetJoinedProjectsQuery = (params: { page: number; pageSize: number }) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const projectsAPI = useProjectsAPI();

	return useQuery<PagedProjects, APIError>({
		queryKey: ProjectQueryKeys.joined(params),
		queryFn: () => projectsAPI.listJoined(params),
		enabled: isAuthenticated && !isAuthLoading,
		placeholderData: keepPreviousData,
		staleTime: 60 * 1000,
	});
};
