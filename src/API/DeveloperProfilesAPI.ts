import { CreateDeveloperProfileRequest, DeveloperProfile } from '@/types/DeveloperProfile';

import { APIClient } from './APIClient';

interface DeveloperProfilesAPIConstructorParams {
	getAccessToken: () => Promise<string>;
	apiClient?: APIClient;
}

export class DeveloperProfilesAPI {
	#url = '/developer-profiles';
	#apiClient: APIClient;

	constructor (params: DeveloperProfilesAPIConstructorParams) {
		this.#apiClient = params.apiClient ?? new APIClient({ getAccessToken: params.getAccessToken });
	}

	async getUserProfile (): Promise<DeveloperProfile> {
		return await this.#apiClient.get({
			url: `${this.#url}/me`,
		}) as DeveloperProfile;
	}

	async getByUserName (userName: string): Promise<DeveloperProfile> {
		return await this.#apiClient.get({
			url: `${this.#url}/${encodeURIComponent(userName)}`,
		}) as DeveloperProfile;
	}

	async create (request: CreateDeveloperProfileRequest): Promise<DeveloperProfile> {
		return await this.#apiClient.post({
			url: this.#url,
			body: request,
		}) as DeveloperProfile;
	}
}