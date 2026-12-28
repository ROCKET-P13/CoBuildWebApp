import { Input } from '@ui/Input';
import { Select } from '@ui/Select';
import { Switch } from '@ui/Switch';

import { ProjectStatus } from '@/types/Project';

import { AllProjectStatuses, getStatusFromLabel, ProjectStatusLabels } from './projectStatus';

const ALL_STATUSES_LABEL = 'All statuses';

interface ProjectsToolbarProps {
	search: string;
	onSearchChange: (search: string) => void;
	status: ProjectStatus | undefined;
	onStatusChange: (status: ProjectStatus | undefined) => void;
	recruitingOnly?: boolean;
	onRecruitingOnlyChange?: (recruitingOnly: boolean) => void;
}

export const ProjectsToolbar = (
	{
		search,
		onSearchChange,
		status,
		onStatusChange,
		recruitingOnly,
		onRecruitingOnlyChange,
	}: ProjectsToolbarProps
) => {
	return (
		<div className="flex flex-col gap-4 sm:flex-row sm:items-end">
			<div className="flex-1">
				<Input
					id="projectSearch"
					type="search"
					placeholder="Search projects by name or summary..."
					aria-label="Search projects"
					value={search}
					onChange={(event) => onSearchChange(event.target.value)}
					maxLength={100}
				/>
			</div>

			<div className="sm:w-52">
				<Select
					value={status ? ProjectStatusLabels[status] : ALL_STATUSES_LABEL}
					onChange={(label) => onStatusChange(getStatusFromLabel(label))}
				>
					<Select.Trigger />
					<Select.Content maxHeight={100}>
						<Select.Item value={ALL_STATUSES_LABEL}>{ALL_STATUSES_LABEL}</Select.Item>
						{AllProjectStatuses.map((projectStatus) => (
							<Select.Item
								key={projectStatus}
								value={ProjectStatusLabels[projectStatus]}
							>
								{ProjectStatusLabels[projectStatus]}
							</Select.Item>
						))}
					</Select.Content>
				</Select>
			</div>

			{onRecruitingOnlyChange && (
				<label className="flex h-10 cursor-pointer items-center gap-2 text-sm whitespace-nowrap">
					<Switch
						checked={!!recruitingOnly}
						onChange={onRecruitingOnlyChange}
						aria-label="Only show projects looking for collaborators"
					/>
					Recruiting only
				</label>
			)}
		</div>
	);
};
