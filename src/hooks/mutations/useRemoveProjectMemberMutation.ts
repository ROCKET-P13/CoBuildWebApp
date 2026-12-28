import { useMutation, useQueryClient } from '@tanstack/react-query';

import { APIError, ProjectQueryKeys, useMembershipsAPI } from '@/hooks/useProjectsAPI';

interface RemoveProjectMemberVariables {
	projectId: string;
	userId: string;
}

/** Leave a project (own userId) or, as the owner, remove a member. */
export const useRemoveProjectMemberMutation = () => {
	const membershipsAPI = useMembershipsAPI();
	const queryClient = useQueryClient();

	return useMutation<void, APIError, RemoveProjectMemberVariables>({
		mutationFn: ({ projectId, userId }) => membershipsAPI.removeMember(projectId, userId),
		onSettled: async (_data, _error, { projectId }) => {
			await Promise.all([
				queryClient.invalidateQueries({ queryKey: ProjectQueryKeys.detail(projectId) }),
				queryClient.invalidateQueries({ queryKey: ['projects', 'joined'] }),
			]);
		},
	});
};
