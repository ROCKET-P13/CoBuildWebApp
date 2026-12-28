import { Link, useParams } from '@tanstack/react-router';
import { Avatar } from '@ui/Avatar';
import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';
import { ArrowLeft, CalendarClock, Clock, FolderKanban, RefreshCw } from 'lucide-react';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useGetDeveloperProfileQuery } from '@/hooks/queries/useGetDeveloperProfileQuery';
import { useGetProjectsQuery } from '@/hooks/queries/useGetProjectsQuery';
import { useGetPublicDeveloperProfileQuery } from '@/hooks/queries/useGetPublicDeveloperProfileQuery';

import { ProjectGrid, ProjectsEmptyState } from '../Projects/ProjectGrid';

const PAGE_SIZE = 6;

const BackLink = () => (
	<Link
		to={Routes.PROJECTS}
		className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
	>
		<ArrowLeft className="h-4 w-4" />
		Discover projects
	</Link>
);

const BuilderProjects = ({ userId, displayName }: { userId: string; displayName: string }) => {
	const [page, setPage] = useState(1);
	const projectsQuery = useGetProjectsQuery({ ownerUserId: userId, page, pageSize: PAGE_SIZE });

	return (
		<section className="space-y-4">
			<h2 className="text-lg font-semibold">Projects started</h2>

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
						title="No projects yet"
						description={`${displayName} hasn't started a project on CoBuild yet.`}
					/>
				}
			/>
		</section>
	);
};

export const PublicProfilePage = () => {
	const { userName } = useParams({ strict: false }) as { userName?: string };

	const { data: profile, isPending, isError, error, refetch } = useGetPublicDeveloperProfileQuery(userName);
	const { data: myProfile } = useGetDeveloperProfileQuery();

	if (isPending) {
		return (
			<div className="mx-auto max-w-5xl space-y-6">
				<BackLink />
				<div className="h-48 animate-pulse rounded-xl border border-border bg-muted/40" />
			</div>
		);
	}

	if (isError) {
		const isNotFound = error.status === 404;

		return (
			<div className="mx-auto max-w-5xl space-y-6">
				<BackLink />

				<Card className="mx-auto max-w-md">
					<CardHeader className="px-6">
						<CardTitle>{isNotFound ? 'Builder not found' : 'Unable to load profile'}</CardTitle>
						<CardDescription>
							{isNotFound ? `There's no builder with the username @${userName}.` : error.message}
						</CardDescription>
					</CardHeader>

					{!isNotFound && (
						<CardContent>
							<Button variant="outline" onClick={() => refetch()}>
								<RefreshCw className="h-4 w-4" />
								Try again
							</Button>
						</CardContent>
					)}
				</Card>
			</div>
		);
	}

	const isMe = myProfile?.userId === profile.userId;

	return (
		<div className="mx-auto max-w-5xl space-y-8">
			<BackLink />

			<Card>
				<CardContent className="space-y-6 pt-6">
					<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
						<div className="flex min-w-0 items-center gap-4">
							<Avatar src={profile.avatarUrl ?? undefined} name={profile.displayName} size="xl" />

							<div className="min-w-0">
								<h1 className="truncate text-2xl font-bold tracking-tight">{profile.displayName}</h1>
								<p className="truncate text-muted-foreground">@{profile.userName}</p>
							</div>
						</div>

						{isMe && (
							<Link to={Routes.PROFILE}>
								<Button variant="outline" size="sm">This is you · View my profile</Button>
							</Link>
						)}
					</div>

					<p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
						{profile.bio || `${profile.displayName} hasn't written a bio yet.`}
					</p>

					<div className="flex flex-wrap gap-6 border-t border-border pt-4 text-sm">
						<span className="inline-flex items-center gap-2">
							<CalendarClock className="h-4 w-4 text-muted-foreground" />
							{profile.availableHoursPerWeek !== null
								? `${profile.availableHoursPerWeek} hours per week`
								: 'Availability not specified'}
						</span>

						<span className="inline-flex items-center gap-2">
							<Clock className="h-4 w-4 text-muted-foreground" />
							{profile.timezone}
						</span>
					</div>
				</CardContent>
			</Card>

			<BuilderProjects userId={profile.userId} displayName={profile.displayName} />
		</div>
	);
};
