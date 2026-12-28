import { ProjectStatus } from '@/types/Project';
import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

import { ProjectStatusBadgeClasses, ProjectStatusLabels } from './projectStatus';

interface ProjectStatusBadgeProps {
	status: ProjectStatus;
	className?: string;
}

export const ProjectStatusBadge = ({ status, className = '' }: ProjectStatusBadgeProps) => {
	return (
		<span
			className={
				mergeTailwindClasses(
					'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
					ProjectStatusBadgeClasses[status],
					className
				)
			}
		>
			{ProjectStatusLabels[status] ?? status}
		</span>
	);
};

export const RecruitingBadge = () => {
	return (
		<span
			className={
				mergeTailwindClasses(
					'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium',
					'border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
				)
			}
		>
			<span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
			Looking for collaborators
		</span>
	);
};
