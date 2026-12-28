import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ApplicationQueryKeys, ProjectQueryKeys, useApplicationsAPI } from '@/hooks/useProjectsAPI';
import { ProjectApplication } from '@/types/Application';

interface WithdrawApplicationVariables {
	projectId: string;
	applicationId: string;
}

export const useWithdrawApplicationMutation = () => {
	const applicationsAPI = useApplicationsAPI();
	const queryClient = useQueryClient();

	return useMutation<ProjectApplication, APIError, WithdrawApplicationVariables>({
		mutationFn: ({ applicationId }) => applicationsAPI.withdraw(applicationId),
		onSettled: async (_data, _error, { projectId }) => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.viewerStatus(projectId) }),
				queryClient.invalidateQueries({ queryKey: ApplicationQueryKeys.all }),
			]);
		},
	});
};
