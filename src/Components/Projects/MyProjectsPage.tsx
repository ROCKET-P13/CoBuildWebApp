import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { FolderKanban, Plus } from 'lucide-react';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useGetMyProjectsQuery } from '@/hooks/queries/useGetMyProjectsQuery';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { ProjectStatus } from '@/types/Project';

import { ProjectFormDialog } from './ProjectFormDialog';
import { ProjectGrid, ProjectsEmptyState } from './ProjectGrid';
import { ProjectsToolbar } from './ProjectsToolbar';

const PAGE_SIZE = 12;

export const MyProjectsPage = () => {
	const navigate = useNavigate();

	const [search, setSearch] = useState('');
	const [status, setStatus] = useState<ProjectStatus | undefined>();
	const [page, setPage] = useState(1);
	const [isCreateOpen, setIsCreateOpen] = useState(false);

	const debouncedSearch = useDebouncedValue(search);

	const projectsQuery = useGetMyProjectsQuery({
		search: debouncedSearch,
		status,
		page,
		pageSize: PAGE_SIZE,
	});

	const hasFilters = !!debouncedSearch.trim() || !!status;

	return (
		<div className="mx-auto max-w-6xl space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div className="space-y-2">
					<h1 className="text-2xl font-bold tracking-tight">My projects</h1>

					<p className="text-muted-foreground">
						Projects you&apos;ve started on CoBuild.
					</p>
				</div>

				<Button onClick={() => setIsCreateOpen(true)}>
					<Plus className="mr-1 h-4 w-4" />
					New project
				</Button>
			</div>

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
								<Button onClick={() => setIsCreateOpen(true)}>
									<Plus className="mr-1 h-4 w-4" />
									Start your first project
								</Button>
							)
						}
					/>
				}
			/>

			<ProjectFormDialog
				open={isCreateOpen}
				onClose={() => setIsCreateOpen(false)}
				onSaved={(project) => navigate({
					to: Routes.PROJECT_DETAILS,
					params: { projectId: project.id },
				})}
			/>
		</div>
	);
};
