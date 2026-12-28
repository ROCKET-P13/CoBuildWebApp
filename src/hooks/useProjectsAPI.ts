import { useMemo } from 'react';

import { ApplicationsAPI } from '@/API/ApplicationsAPI';
import { DeveloperProfilesAPI } from '@/API/DeveloperProfilesAPI';
import { MembershipsAPI } from '@/API/MembershipsAPI';
import { ProjectsAPI } from '@/API/ProjectsAPI';
import { ApplicationStatus } from '@/types/Application';

import { useAccessTokenGetter } from './useAccessTokenGetter';

export const useProjectsAPI = () => {
	const getAccessToken = useAccessTokenGetter();

	return useMemo(() => new ProjectsAPI({ getAccessToken }), [getAccessToken]);
};

export const useApplicationsAPI = () => {
	const getAccessToken = useAccessTokenGetter();

	return useMemo(() => new ApplicationsAPI({ getAccessToken }), [getAccessToken]);
};

export const useMembershipsAPI = () => {
	const getAccessToken = useAccessTokenGetter();

	return useMemo(() => new MembershipsAPI({ getAccessToken }), [getAccessToken]);
};

export const useDeveloperProfilesAPI = () => {
	const getAccessToken = useAccessTokenGetter();

	return useMemo(() => new DeveloperProfilesAPI({ getAccessToken }), [getAccessToken]);
};

/**
 * Everything scoped to one project lives under `detail(projectId)`, so invalidating
 * that prefix refreshes the project, its team, the viewer status and its requests.
 */
export const ProjectQueryKeys = Object.freeze({
	all: ['projects'] as const,
	list: (params: object) => ['projects', 'list', params] as const,
	mine: (params: object) => ['projects', 'me', params] as const,
	joined: (params: object) => ['projects', 'joined', params] as const,
	detail: (projectId: string) => ['projects', 'detail', projectId] as const,
	members: (projectId: string) => ['projects', 'detail', projectId, 'members'] as const,
	viewerStatus: (projectId: string) => ['projects', 'detail', projectId, 'viewer-status'] as const,
	applications: (projectId: string, status?: ApplicationStatus) =>
		['projects', 'detail', projectId, 'applications', status ?? 'all'] as const,
});

export const ApplicationQueryKeys = Object.freeze({
	all: ['applications'] as const,
	mine: (status?: ApplicationStatus) => ['applications', 'me', status ?? 'all'] as const,
});

export const DeveloperProfileQueryKeys = Object.freeze({
	byUserName: (userName: string) => ['developerProfiles', 'byUserName', userName.toLowerCase()] as const,
});

export interface APIError {
	status: number;
	code?: string;
	message: string;
}
