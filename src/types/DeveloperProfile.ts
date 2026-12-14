export interface DeveloperProfile {
	id: string;
	userId: string;
	userName: string;
	displayName: string;
	bio: string | null;
	avatarUrl: string | null;
	availableHoursPerWeek: number | null;
	timezone: string;
}

export interface CreateDeveloperProfileRequest {
	userName: string;
	displayName: string;
	bio: string | null;
	avatarUrl: string | null;
	availableHoursPerWeek: number | null;
	timezone: string;
}