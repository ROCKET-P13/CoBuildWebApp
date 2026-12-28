import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useProjectsAPI } from '@/hooks/useProjectsAPI';
import { Project, ProjectWriteRequest } from '@/types/Project';

export const useCreateProjectMutation = () => {
	const projectsAPI = useProjectsAPI();
	const queryClient = useQueryClient();

	return useMutation<Project, APIError, ProjectWriteRequest>({
		mutationFn: (request) => projectsAPI.create(request),
		onSuccess: async (project) => {
			queryClient.setQueryData(ProjectQueryKeys.detail(project.id), project);

			await queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.all });
		},
	});
};
