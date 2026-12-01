import { User } from '@auth0/auth0-react';

import { APIClient } from './APIClient';

interface UsersAPIConstructorParams {
	getAccessToken?: () => Promise<string>;
	apiClient?: APIClient;
}

export class UsersAPI {
	#url = '/users';
	#apiClient: APIClient;

	constructor (params: UsersAPIConstructorParams) {
		this.#apiClient = params.apiClient ?? new APIClient({
			getAccessToken: params.getAccessToken!,
		});
	}
	async getCurrentUser (): Promise<User> {
		return await this.#apiClient.get({
			url: `${this.#url}/me`,
		}) as User;
	}
}