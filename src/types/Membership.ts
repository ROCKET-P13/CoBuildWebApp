export const ProjectRoles = Object.freeze({
	OWNER: 'Owner',
	MEMBER: 'Member',
} as const);

export type ProjectRole = typeof ProjectRoles[keyof typeof ProjectRoles];

export interface ProjectMember {
	userId: string;
	userName: string | null;
	displayName: string | null;
	avatarUrl: string | null;
	role: ProjectRole;
	joinedAt: string;
	isCurrentUser: boolean;
}

export interface PendingApplicationSummary {
	id: string;
	message: string | null;
	createdAt: string;
}

export interface ProjectViewerStatus {
	isOwner: boolean;
	isMember: boolean;
	role: ProjectRole | null;
	pendingApplication: PendingApplicationSummary | null;
	/** Requests waiting for review (owner only). */
	pendingApplicationCount: number;
}
