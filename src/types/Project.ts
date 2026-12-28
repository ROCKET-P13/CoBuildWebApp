export const ProjectStatuses = Object.freeze({
	IDEA: 'Idea',
	PLANNING: 'Planning',
	IN_PROGRESS: 'InProgress',
	LAUNCHED: 'Launched',
	ON_HOLD: 'OnHold',
} as const);

export type ProjectStatus = typeof ProjectStatuses[keyof typeof ProjectStatuses];

export interface ProjectOwner {
	userId: string;
	userName: string | null;
	displayName: string | null;
	avatarUrl: string | null;
}

export interface Project {
	id: string;
	name: string;
	summary: string;
	description: string | null;
	status: ProjectStatus;
	isRecruiting: boolean;
	repositoryUrl: string | null;
	websiteUrl: string | null;
	createdAt: string;
	updatedAt: string;
	owner: ProjectOwner;
	isOwner: boolean;
}

export interface PagedProjects {
	items: Project[];
	page: number;
	pageSize: number;
	totalCount: number;
	totalPages: number;
}

export interface ProjectWriteRequest {
	name: string;
	summary: string;
	description: string | null;
	status: ProjectStatus;
	isRecruiting: boolean;
	repositoryUrl: string | null;
	websiteUrl: string | null;
}

export interface ListProjectsParams {
	search?: string;
	status?: ProjectStatus;
	isRecruiting?: boolean;
	ownerUserId?: string;
	page?: number;
	pageSize?: number;
}
