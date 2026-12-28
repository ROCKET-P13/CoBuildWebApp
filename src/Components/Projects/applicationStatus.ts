import { ApplicationStatus, ApplicationStatuses } from '@/types/Application';

export const ApplicationStatusLabels: Record<ApplicationStatus, string> = {
	[ApplicationStatuses.PENDING]: 'Pending',
	[ApplicationStatuses.ACCEPTED]: 'Accepted',
	[ApplicationStatuses.DECLINED]: 'Declined',
	[ApplicationStatuses.WITHDRAWN]: 'Withdrawn',
};

export const ApplicationStatusBadgeClasses: Record<ApplicationStatus, string> = {
	[ApplicationStatuses.PENDING]: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
	[ApplicationStatuses.ACCEPTED]: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
	[ApplicationStatuses.DECLINED]: 'bg-destructive/10 text-destructive border-destructive/20',
	[ApplicationStatuses.WITHDRAWN]: 'bg-muted text-muted-foreground border-border',
};

export const APPLICATION_MESSAGE_MAX_LENGTH = 1000;

export const getApplicationErrorMessage = (code: string | undefined, fallback: string): string => {
	switch (code) {
		case 'developer_profile_required':
			return 'Create your developer profile before requesting to join a project.';
		case 'application_already_pending':
			return 'You already have a pending request for this project.';
		case 'already_project_member':
			return 'You\'re already on this project\'s team.';
		case 'project_not_recruiting':
			return 'This project isn\'t looking for collaborators right now.';
		case 'cannot_apply_to_own_project':
			return 'You can\'t request to join your own project.';
		case 'application_not_pending':
			return 'This request has already been decided or withdrawn.';
		default:
			return fallback;
	}
};
