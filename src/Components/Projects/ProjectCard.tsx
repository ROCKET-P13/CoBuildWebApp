import { Link } from '@tanstack/react-router';
import { Card, CardContent, CardHeader, CardTitle } from '@ui/Card';
import dayjs from 'dayjs';

import { Routes } from '@/Common/routes';
import { Project } from '@/types/Project';

import { ProjectOwner } from './ProjectOwner';
import { ProjectStatusBadge, RecruitingBadge } from './ProjectStatusBadge';

interface ProjectCardProps {
	project: Project;
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
	return (
		<Link
			to={Routes.PROJECT_DETAILS}
			params={{ projectId: project.id }}
			className="group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
		>
			<Card className="flex h-full flex-col transition-colors group-hover:border-primary/40">
				<CardHeader className="px-6 pb-2">
					<div className="flex flex-wrap items-center gap-2">
						<ProjectStatusBadge status={project.status} />

						{project.isOwner && (
							<span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-medium text-secondary-foreground">
								Yours
							</span>
						)}
					</div>

					<CardTitle className="pt-2 leading-snug group-hover:text-primary">
						{project.name}
					</CardTitle>
				</CardHeader>

				<CardContent className="flex flex-1 flex-col gap-4">
					<p className="line-clamp-3 text-sm text-muted-foreground">
						{project.summary}
					</p>

					{project.isRecruiting && (
						<div>
							<RecruitingBadge />
						</div>
					)}

					<div className="mt-auto flex items-center justify-between gap-3 border-t border-border pt-4">
						<ProjectOwner owner={project.owner} />

						<span className="shrink-0 text-xs text-muted-foreground">
							{dayjs(project.createdAt).format('MMM D, YYYY')}
						</span>
					</div>
				</CardContent>
			</Card>
		</Link>
	);
};
