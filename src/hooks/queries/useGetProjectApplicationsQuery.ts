import { useAuth0 } from '@auth0/auth0-react';
import { useQuery } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useApplicationsAPI } from '@/hooks/useProjectsAPI';
import { ApplicationStatus, ProjectApplication } from '@/types/Application';

/** Join requests for a project. Only call for the project owner (`enabled`). */
export const useGetProjectApplicationsQuery = (
	projectId: string | undefined,
	status: ApplicationStatus | undefined,
	enabled: boolean
) => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();
	const applicationsAPI = useApplicationsAPI();

	return useQuery<ProjectApplication[], APIError>({
		queryKey: ProjectQueryKeys.applications(projectId ?? '', status),
		queryFn: () => applicationsAPI.listForProject(projectId!, status),
		enabled: enabled && isAuthenticated && !isAuthLoading && !!projectId,
	});
};
