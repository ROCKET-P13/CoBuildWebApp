import { ApplicationStatus } from '@/types/Application';
import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

import { ApplicationStatusBadgeClasses, ApplicationStatusLabels } from './applicationStatus';

export const ApplicationStatusBadge = ({ status }: { status: ApplicationStatus }) => {
	return (
		<span
			className={
				mergeTailwindClasses(
					'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
					ApplicationStatusBadgeClasses[status]
				)
			}
		>
			{ApplicationStatusLabels[status] ?? status}
		</span>
	);
};
