import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useMembershipsAPI } from '@/hooks/useProjectsAPI';
import { ProjectMember } from '@/types/Membership';

export const useGetProjectMembersQuery = (projectId: string | undefined) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const membershipsAPI = useMembershipsAPI();

	return useQuery<ProjectMember[], APIError>({
		queryKey: ProjectQueryKeys.members(projectId ?? ''),
		queryFn: () => membershipsAPI.listMembers(projectId!),
		enabled: isAuthenticated && !isAuthLoading && !!projectId,
	});
};
