import { Button } from '@ui/Button';
import { FolderKanban, Plus } from 'lucide-react';
import { useState } from 'react';

import { useGetMyProjectsQuery } from '@/hooks/queries/useGetMyProjectsQuery';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { ProjectStatus } from '@/types/Project';

import { ProjectGrid, ProjectsEmptyState } from './ProjectGrid';
import { ProjectsToolbar } from './ProjectsToolbar';

const PAGE_SIZE = 12;

export const OwnedProjectsTab = ({ onCreate }: { onCreate: () => void }) => {
	const [search, setSearch] = useState('');
	const [status, setStatus] = useState<ProjectStatus | undefined>();
	const [page, setPage] = useState(1);

	const debouncedSearch = useDebouncedValue(search);

	const projectsQuery = useGetMyProjectsQuery({
		search: debouncedSearch,
		status,
		page,
		pageSize: PAGE_SIZE,
	});

	const hasFilters = !!debouncedSearch.trim() || !!status;

	return (
		<div className="space-y-6">
			<ProjectsToolbar
				search={search}
				onSearchChange={(value) => {
					setSearch(value);
					setPage(1);
				}}
				status={status}
				onStatusChange={(value) => {
					setStatus(value);
					setPage(1);
				}}
			/>

			<ProjectGrid
				data={projectsQuery.data}
				isPending={projectsQuery.isPending}
				isFetching={projectsQuery.isFetching}
				isError={projectsQuery.isError}
				error={projectsQuery.error}
				refetch={projectsQuery.refetch}
				onPageChange={setPage}
				emptyState={
					<ProjectsEmptyState
						icon={<FolderKanban className="h-6 w-6" />}
						title={hasFilters ? 'No matching projects' : 'You haven\'t started a project yet'}
						description={
							hasFilters
								? 'Try a different search or clear your filters.'
								: 'Share an idea, set its stage, and let collaborators find you.'
						}
						action={
							!hasFilters && (
								<Button onClick={onCreate}>
									<Plus className="mr-1 h-4 w-4" />
									Start your first project
								</Button>
							)
						}
					/>
				}
			/>
		</div>
	);
};
