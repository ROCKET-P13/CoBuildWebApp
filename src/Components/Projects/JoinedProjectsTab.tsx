import { Link } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { Compass, Users } from 'lucide-react';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useGetJoinedProjectsQuery } from '@/hooks/queries/useGetJoinedProjectsQuery';

import { ProjectGrid, ProjectsEmptyState } from './ProjectGrid';

const PAGE_SIZE = 12;

export const JoinedProjectsTab = () => {
	const [page, setPage] = useState(1);
	const projectsQuery = useGetJoinedProjectsQuery({ page, pageSize: PAGE_SIZE });

	return (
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
					icon={<Users className="h-6 w-6" />}
					title="You haven't joined a project yet"
					description="Find a project that excites you and request to join its team."
					action={
						<Link to={Routes.PROJECTS}>
							<Button>
								<Compass className="mr-1 h-4 w-4" />
								Discover projects
							</Button>
						</Link>
					}
				/>
			}
		/>
	);
};
