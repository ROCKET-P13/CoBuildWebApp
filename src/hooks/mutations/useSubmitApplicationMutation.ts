import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ApplicationQueryKeys, ProjectQueryKeys, useApplicationsAPI } from '@/hooks/useProjectsAPI';
import { ProjectApplication } from '@/types/Application';

interface SubmitApplicationVariables {
	projectId: string;
	message: string | null;
}

export const useSubmitApplicationMutation = () => {
	const applicationsAPI = useApplicationsAPI();
	const queryClient = useQueryClient();

	return useMutation<ProjectApplication, APIError, SubmitApplicationVariables>({
		mutationFn: ({ projectId, message }) => applicationsAPI.submit(projectId, message),
		onSettled: async (_data, _error, { projectId }) => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.viewerStatus(projectId) }),
				queryClient.invalidateQueries({ queryKey: ApplicationQueryKeys.all }),
			]);
		},
	});
};
