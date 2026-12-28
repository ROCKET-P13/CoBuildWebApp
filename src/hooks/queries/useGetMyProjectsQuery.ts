import { useAuth0 } from '@auth0/auth0-react';
import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useProjectsAPI } from '@/hooks/useProjectsAPI';
import { ListProjectsParams, PagedProjects } from '@/types/Project';

export const useGetMyProjectsQuery = (params: ListProjectsParams) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const projectsAPI = useProjectsAPI();

	return useQuery<PagedProjects, APIError>({
		queryKey: ProjectQueryKeys.mine(params),
		queryFn: () => projectsAPI.listMine(params),
		enabled: isAuthenticated && !isAuthLoading,
		placeholderData: keepPreviousData,
		staleTime: 60 * 1000,
	});
};
