import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useProjectsAPI } from '@/hooks/useProjectsAPI';

export const useDeleteProjectMutation = () => {
	const projectsAPI = useProjectsAPI();
	const queryClient = useQueryClient();

	return useMutation<void, APIError, string>({
		mutationFn: (projectId) => projectsAPI.delete(projectId),
		onSuccess: async (_, projectId) => {
			queryClient.removeQueries({ queryKey: ProjectQueryKeys.detail(projectId) });

			await queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.all });
		},
	});
};
