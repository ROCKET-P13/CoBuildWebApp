import { ProjectMember, ProjectViewerStatus } from '@/types/Membership';

import { APIClient } from './APIClient';

interface MembershipsAPIConstructorParams {
	getAccessToken: () => Promise<string>;
	apiClient?: APIClient;
}

export class MembershipsAPI {
	#apiClient: APIClient;

	constructor (params: MembershipsAPIConstructorParams) {
		this.#apiClient = params.apiClient ?? new APIClient({ getAccessToken: params.getAccessToken });
	}

	async listMembers (projectId: string): Promise<ProjectMember[]> {
		return await this.#apiClient.get({
			url: `/projects/${projectId}/members`,
		}) as ProjectMember[];
	}

	async removeMember (projectId: string, userId: string): Promise<void> {
		await this.#apiClient.delete({
			url: `/projects/${projectId}/members/${userId}`,
		});
	}

	async getViewerStatus (projectId: string): Promise<ProjectViewerStatus> {
		return await this.#apiClient.get({
			url: `/projects/${projectId}/viewer-status`,
		}) as ProjectViewerStatus;
	}
}
