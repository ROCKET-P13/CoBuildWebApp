import { useAuth0 } from '@auth0/auth0-react';
import { useMemo } from 'react';

import { ProjectsAPI } from '@/API/ProjectsAPI';

export const useProjectsAPI = () => {
	const { getAccessTokenSilently } = useAuth0();

	return useMemo(
		() => new ProjectsAPI({
			getAccessToken: async (): Promise<string> => {
				const token = await getAccessTokenSilently({});

				if (!token) {
					throw new Error('Unable to retrieve access token');
				}

				return token;
			},
		}),
		[getAccessTokenSilently]
	);
};

export const ProjectQueryKeys = Object.freeze({
	all: ['projects'] as const,
	list: (params: object) => ['projects', 'list', params] as const,
	mine: (params: object) => ['projects', 'me', params] as const,
	detail: (projectId: string) => ['projects', 'detail', projectId] as const,
});

export interface APIError {
	status: number;
	code?: string;
	message: string;
}
