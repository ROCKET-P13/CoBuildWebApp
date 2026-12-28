import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useProjectsAPI } from '@/hooks/useProjectsAPI';
import { Project, ProjectWriteRequest } from '@/types/Project';

interface UpdateProjectVariables {
	projectId: string;
	request: ProjectWriteRequest;
}

export const useUpdateProjectMutation = () => {
	const projectsAPI = useProjectsAPI();
	const queryClient = useQueryClient();

	return useMutation<Project, APIError, UpdateProjectVariables>({
		mutationFn: ({ projectId, request }) => projectsAPI.update(projectId, request),
		onSuccess: async (project) => {
			queryClient.setQueryData(ProjectQueryKeys.detail(project.id), project);

			await queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.all });
		},
	});
};
