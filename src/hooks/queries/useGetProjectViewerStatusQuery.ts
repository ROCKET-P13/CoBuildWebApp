import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useMembershipsAPI } from '@/hooks/useProjectsAPI';
import { ProjectViewerStatus } from '@/types/Membership';

export const useGetProjectViewerStatusQuery = (projectId: string | undefined) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const membershipsAPI = useMembershipsAPI();

	return useQuery<ProjectViewerStatus, APIError>({
		queryKey: ProjectQueryKeys.viewerStatus(projectId ?? ''),
		queryFn: () => membershipsAPI.getViewerStatus(projectId!),
		enabled: isAuthenticated && !isAuthLoading && !!projectId,
	});
};
