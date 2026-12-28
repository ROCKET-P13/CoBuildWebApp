import { Link, useNavigate, useParams } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';
import dayjs from 'dayjs';
import { ArrowLeft, CalendarDays, ExternalLink, GitBranch, Globe, Pencil, RefreshCw, Trash2 } from 'lucide-react';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useGetProjectQuery } from '@/hooks/queries/useGetProjectQuery';

import { DeleteProjectDialog } from './DeleteProjectDialog';
import { ProjectFormDialog } from './ProjectFormDialog';
import { ProjectOwner } from './ProjectOwner';
import { ProjectStatusBadge, RecruitingBadge } from './ProjectStatusBadge';

const BackLink = () => (
	<Link
		to={Routes.PROJECTS}
		className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
	>
		<ArrowLeft className="h-4 w-4" />
		Back to projects
	</Link>
);

export const ProjectDetailsPage = () => {
	const navigate = useNavigate();
	const { projectId } = useParams({ strict: false }) as { projectId?: string };

	const { data: project, isPending, isError, error, refetch } = useGetProjectQuery(projectId);

	const [isEditOpen, setIsEditOpen] = useState(false);
	const [isDeleteOpen, setIsDeleteOpen] = useState(false);

	if (isPending) {
		return (
			<div className="mx-auto max-w-4xl space-y-6">
				<BackLink />
				<div className="h-40 animate-pulse rounded-xl border border-border bg-muted/40" />
				<div className="h-64 animate-pulse rounded-xl border border-border bg-muted/40" />
			</div>
		);
	}

	if (isError) {
		const isNotFound = error.status === 404;

		return (
			<div className="mx-auto max-w-4xl space-y-6">
				<BackLink />

				<Card className="mx-auto max-w-md">
					<CardHeader className="px-6">
						<CardTitle>{isNotFound ? 'Project not found' : 'Unable to load project'}</CardTitle>
						<CardDescription>
							{isNotFound
								? 'This project may have been deleted, or the link is incorrect.'
								: error.message}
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

	const links = [
		{ label: 'Repository', url: project.repositoryUrl, icon: GitBranch },
		{ label: 'Website', url: project.websiteUrl, icon: Globe },
	].filter((link) => !!link.url);

	return (
		<div className="mx-auto max-w-4xl space-y-6">
			<BackLink />

			<div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
				<div className="min-w-0 space-y-3">
					<div className="flex flex-wrap items-center gap-2">
						<ProjectStatusBadge status={project.status} />
						{project.isRecruiting && <RecruitingBadge />}
					</div>

					<h1 className="text-3xl font-bold tracking-tight break-words">{project.name}</h1>

					<p className="text-lg text-muted-foreground">{project.summary}</p>
				</div>

				{project.isOwner && (
					<div className="flex shrink-0 gap-2">
						<Button variant="outline" onClick={() => setIsEditOpen(true)}>
							<Pencil className="mr-1 h-4 w-4" />
							Edit
						</Button>

						<Button
							variant="outline"
							className="text-destructive hover:bg-destructive/10"
							onClick={() => setIsDeleteOpen(true)}
							aria-label="Delete project"
						>
							<Trash2 className="h-4 w-4" />
						</Button>
					</div>
				)}
			</div>

			<div className="grid gap-6 lg:grid-cols-3">
				<Card className="lg:col-span-2">
					<CardHeader className="px-6">
						<CardTitle>About this project</CardTitle>
					</CardHeader>

					<CardContent>
						<p className="whitespace-pre-wrap text-sm leading-relaxed text-muted-foreground">
							{project.description || 'The owner hasn\'t added a detailed description yet.'}
						</p>
					</CardContent>
				</Card>

				<div className="space-y-6">
					<Card>
						<CardHeader className="px-6">
							<CardTitle className="text-base">Started by</CardTitle>
						</CardHeader>

						<CardContent className="space-y-4">
							<ProjectOwner owner={project.owner} size="md" />

							<div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
								<CalendarDays className="h-4 w-4" />
								<span>
									Created {dayjs(project.createdAt).format('MMM D, YYYY')}
									{project.updatedAt !== project.createdAt
										&& ` · Updated ${dayjs(project.updatedAt).format('MMM D, YYYY')}`}
								</span>
							</div>
						</CardContent>
					</Card>

					{links.length > 0 && (
						<Card>
							<CardHeader className="px-6">
								<CardTitle className="text-base">Links</CardTitle>
							</CardHeader>

							<CardContent className="space-y-2">
								{links.map(({ label, url, icon: LinkIcon }) => (
									<a
										key={label}
										href={url!}
										target="_blank"
										rel="noopener noreferrer"
										className="flex items-center gap-2 rounded-md p-2 text-sm hover:bg-accent"
									>
										<LinkIcon className="h-4 w-4 text-muted-foreground" />
										<span className="flex-1 truncate">{label}</span>
										<ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
									</a>
								))}
							</CardContent>
						</Card>
					)}
				</div>
			</div>

			{project.isOwner && (
				<>
					<ProjectFormDialog
						open={isEditOpen}
						onClose={() => setIsEditOpen(false)}
						project={project}
					/>

					<DeleteProjectDialog
						open={isDeleteOpen}
						onClose={() => setIsDeleteOpen(false)}
						onDeleted={() => navigate({ to: Routes.MY_PROJECTS })}
						project={project}
					/>
				</>
			)}
		</div>
	);
};
