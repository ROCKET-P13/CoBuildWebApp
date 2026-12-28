import { ProjectStatus, ProjectStatuses } from '@/types/Project';

export const ProjectStatusLabels: Record<ProjectStatus, string> = {
	[ProjectStatuses.IDEA]: 'Idea',
	[ProjectStatuses.PLANNING]: 'Planning',
	[ProjectStatuses.IN_PROGRESS]: 'In progress',
	[ProjectStatuses.LAUNCHED]: 'Launched',
	[ProjectStatuses.ON_HOLD]: 'On hold',
};

export const ProjectStatusBadgeClasses: Record<ProjectStatus, string> = {
	[ProjectStatuses.IDEA]: 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border-amber-500/20',
	[ProjectStatuses.PLANNING]: 'bg-sky-500/10 text-sky-700 dark:text-sky-400 border-sky-500/20',
	[ProjectStatuses.IN_PROGRESS]: 'bg-primary/10 text-primary border-primary/20',
	[ProjectStatuses.LAUNCHED]: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border-emerald-500/20',
	[ProjectStatuses.ON_HOLD]: 'bg-muted text-muted-foreground border-border',
};

export const AllProjectStatuses = Object.values(ProjectStatuses) as ProjectStatus[];

export const getStatusFromLabel = (label: string): ProjectStatus | undefined =>
	AllProjectStatuses.find((status) => ProjectStatusLabels[status] === label);
