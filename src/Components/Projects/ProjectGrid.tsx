import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';
import { RefreshCw } from 'lucide-react';
import { ReactNode } from 'react';

import { APIError } from '@/hooks/useProjectsAPI';
import { PagedProjects } from '@/types/Project';

import { ProjectCard } from './ProjectCard';
import { ProjectsPagination } from './ProjectsPagination';

interface ProjectGridProps {
	data: PagedProjects | undefined;
	isPending: boolean;
	isFetching: boolean;
	isError: boolean;
	error: APIError | null;
	refetch: () => void;
	onPageChange: (page: number) => void;
	emptyState: ReactNode;
}

const ProjectCardSkeleton = () => (
	<div className="h-56 animate-pulse rounded-xl border border-border bg-muted/40" />
);

export const ProjectGrid = (
	{
		data,
		isPending,
		isFetching,
		isError,
		error,
		refetch,
		onPageChange,
		emptyState,
	}: ProjectGridProps
) => {
	if (isPending) {
		return (
			<div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
				{Array.from({ length: 6 }).map((_, index) => (
					<ProjectCardSkeleton key={index} />
				))}
			</div>
		);
	}

	if (isError) {
		return (
			<Card className="mx-auto max-w-md">
				<CardHeader className="px-6">
					<CardTitle>Unable to load projects</CardTitle>
					<CardDescription>Something went wrong while retrieving projects.</CardDescription>
				</CardHeader>

				<CardContent className="space-y-4">
					<p className="text-sm text-destructive">{error?.message}</p>

					<Button variant="outline" onClick={() => refetch()}>
						<RefreshCw className="h-4 w-4" />
						Try again
					</Button>
				</CardContent>
			</Card>
		);
	}

	if (!data || data.items.length === 0) {
		return <>{emptyState}</>;
	}

	return (
		<div className="space-y-6">
			<div
				className={`grid gap-6 transition-opacity sm:grid-cols-2 xl:grid-cols-3 ${isFetching ? 'opacity-60' : ''}`}
				aria-busy={isFetching}
			>
				{data.items.map((project) => (
					<ProjectCard key={project.id} project={project} />
				))}
			</div>

			<ProjectsPagination
				page={data.page}
				totalPages={data.totalPages}
				totalCount={data.totalCount}
				onPageChange={onPageChange}
			/>
		</div>
	);
};

interface ProjectsEmptyStateProps {
	icon: ReactNode;
	title: string;
	description: string;
	action?: ReactNode;
}

export const ProjectsEmptyState = ({ icon, title, description, action }: ProjectsEmptyStateProps) => (
	<div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-border px-6 py-16 text-center">
		<div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary">
			{icon}
		</div>

		<h2 className="text-lg font-semibold">{title}</h2>

		<p className="max-w-sm text-sm text-muted-foreground">{description}</p>

		{action && <div className="pt-2">{action}</div>}
	</div>
);
