import { ListProjectsParams, PagedProjects, Project, ProjectWriteRequest } from '@/types/Project';

import { APIClient } from './APIClient';

interface ProjectsAPIConstructorParams {
	getAccessToken: () => Promise<string>;
	apiClient?: APIClient;
}

const toQueryString = (params: ListProjectsParams): string => {
	const searchParams = new URLSearchParams();

	if (params.search?.trim()) {
		searchParams.set('search', params.search.trim());
	}

	if (params.status) {
		searchParams.set('status', params.status);
	}

	if (params.isRecruiting !== undefined) {
		searchParams.set('isRecruiting', String(params.isRecruiting));
	}

	if (params.ownerUserId) {
		searchParams.set('ownerUserId', params.ownerUserId);
	}

	if (params.page) {
		searchParams.set('page', String(params.page));
	}

	if (params.pageSize) {
		searchParams.set('pageSize', String(params.pageSize));
	}

	const queryString = searchParams.toString();

	return queryString ? `?${queryString}` : '';
};

export class ProjectsAPI {
	#url = '/projects';
	#apiClient: APIClient;

	constructor (params: ProjectsAPIConstructorParams) {
		this.#apiClient = params.apiClient ?? new APIClient({ getAccessToken: params.getAccessToken });
	}

	async list (params: ListProjectsParams = {}): Promise<PagedProjects> {
		return await this.#apiClient.get({
			url: `${this.#url}${toQueryString(params)}`,
		}) as PagedProjects;
	}

	async listMine (params: ListProjectsParams = {}): Promise<PagedProjects> {
		return await this.#apiClient.get({
			url: `${this.#url}/me${toQueryString(params)}`,
		}) as PagedProjects;
	}

	async listJoined (params: Pick<ListProjectsParams, 'page' | 'pageSize'> = {}): Promise<PagedProjects> {
		return await this.#apiClient.get({
			url: `${this.#url}/joined${toQueryString(params)}`,
		}) as PagedProjects;
	}

	async get (projectId: string): Promise<Project> {
		return await this.#apiClient.get({
			url: `${this.#url}/${projectId}`,
		}) as Project;
	}

	async create (request: ProjectWriteRequest): Promise<Project> {
		return await this.#apiClient.post({
			url: this.#url,
			body: request,
		}) as Project;
	}

	async update (projectId: string, request: ProjectWriteRequest): Promise<Project> {
		return await this.#apiClient.patch({
			url: `${this.#url}/${projectId}`,
			body: request,
		}) as Project;
	}

	async delete (projectId: string): Promise<void> {
		await this.#apiClient.delete({
			url: `${this.#url}/${projectId}`,
		});
	}
}
