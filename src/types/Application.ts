export const ApplicationStatuses = Object.freeze({
	PENDING: 'Pending',
	ACCEPTED: 'Accepted',
	DECLINED: 'Declined',
	WITHDRAWN: 'Withdrawn',
} as const);

export type ApplicationStatus = typeof ApplicationStatuses[keyof typeof ApplicationStatuses];

export interface Applicant {
	userId: string;
	userName: string | null;
	displayName: string | null;
	avatarUrl: string | null;
	bio: string | null;
	availableHoursPerWeek: number | null;
	timezone: string | null;
}

export interface ApplicationProject {
	id: string;
	name: string;
	status: string;
	isRecruiting: boolean;
}

export interface ProjectApplication {
	id: string;
	projectId: string;
	status: ApplicationStatus;
	message: string | null;
	createdAt: string;
	decidedAt: string | null;
	/** Present when listed for the project owner. */
	applicant: Applicant | null;
	/** Present when listed for the applicant. */
	project: ApplicationProject | null;
}

export type ApplicationDecision = 'accept' | 'decline';
