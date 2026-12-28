import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useApplicationsAPI } from '@/hooks/useProjectsAPI';
import { ApplicationDecision, ProjectApplication } from '@/types/Application';

interface DecideApplicationVariables {
	projectId: string;
	applicationId: string;
	decision: ApplicationDecision;
}

export const useDecideApplicationMutation = () => {
	const applicationsAPI = useApplicationsAPI();
	const queryClient = useQueryClient();

	return useMutation<ProjectApplication, APIError, DecideApplicationVariables>({
		mutationFn: ({ applicationId, decision }) => applicationsAPI.decide(applicationId, decision),
		onSettled: async (_data, _error, { projectId }) => {
			// Refreshes the requests list, the team and the pending count.
			await queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.detail(projectId) });
		},
	});
};
