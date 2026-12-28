import { ApplicationDecision, ApplicationStatus, ProjectApplication } from '@/types/Application';

import { APIClient } from './APIClient';

interface ApplicationsAPIConstructorParams {
	getAccessToken: () => Promise<string>;
	apiClient?: APIClient;
}

const statusQuery = (status?: ApplicationStatus) => (status ? `?status=${status}` : '');

export class ApplicationsAPI {
	#apiClient: APIClient;

	constructor (params: ApplicationsAPIConstructorParams) {
		this.#apiClient = params.apiClient ?? new APIClient({ getAccessToken: params.getAccessToken });
	}

	async submit (projectId: string, message: string | null): Promise<ProjectApplication> {
		return await this.#apiClient.post({
			url: `/projects/${projectId}/applications`,
			body: { message },
		}) as ProjectApplication;
	}

	async listForProject (projectId: string, status?: ApplicationStatus): Promise<ProjectApplication[]> {
		return await this.#apiClient.get({
			url: `/projects/${projectId}/applications${statusQuery(status)}`,
		}) as ProjectApplication[];
	}

	async listMine (status?: ApplicationStatus): Promise<ProjectApplication[]> {
		return await this.#apiClient.get({
			url: `/applications/me${statusQuery(status)}`,
		}) as ProjectApplication[];
	}

	async decide (applicationId: string, decision: ApplicationDecision): Promise<ProjectApplication> {
		return await this.#apiClient.post({
			url: `/applications/${applicationId}/${decision}`,
			body: {},
		}) as ProjectApplication;
	}

	async withdraw (applicationId: string): Promise<ProjectApplication> {
		return await this.#apiClient.post({
			url: `/applications/${applicationId}/withdraw`,
			body: {},
		}) as ProjectApplication;
	}
}
