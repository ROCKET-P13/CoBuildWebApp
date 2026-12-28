import { Card, CardContent, CardHeader, CardTitle } from '@ui/Card';
import dayjs from 'dayjs';
import { CalendarDays, X } from 'lucide-react';
import { useState } from 'react';

import { useRemoveProjectMemberMutation } from '@/hooks/mutations/useRemoveProjectMemberMutation';
import { useGetProjectMembersQuery } from '@/hooks/queries/useGetProjectMembersQuery';
import { APIError } from '@/hooks/useProjectsAPI';
import { ProjectMember, ProjectRoles } from '@/types/Membership';
import { Project } from '@/types/Project';

import { ConfirmDialog } from './ConfirmDialog';
import { UserSummary } from '../Profiles/UserSummary';

interface ProjectTeamCardProps {
	project: Project;
}

export const ProjectTeamCard = ({ project }: ProjectTeamCardProps) => {
	const { data: members, isPending, isError } = useGetProjectMembersQuery(project.id);
	const removeMemberMutation = useRemoveProjectMemberMutation();

	const [memberToRemove, setMemberToRemove] = useState<ProjectMember | null>(null);
	const [errorMessage, setErrorMessage] = useState('');

	const handleRemove = async () => {
		if (!memberToRemove) {
			return;
		}

		setErrorMessage('');

		try {
			await removeMemberMutation.mutateAsync({ projectId: project.id, userId: memberToRemove.userId });
			setMemberToRemove(null);
		} catch (error) {
			setErrorMessage((error as APIError).message || 'Unable to remove this member.');
		}
	};

	return (
		<Card>
			<CardHeader className="px-6">
				<CardTitle className="flex items-center justify-between text-base">
					Team
					{members && (
						<span className="text-xs font-normal text-muted-foreground">
							{members.length} {members.length === 1 ? 'builder' : 'builders'}
						</span>
					)}
				</CardTitle>
			</CardHeader>

			<CardContent className="space-y-4">
				{isPending && (
					<div className="space-y-3">
						{[0, 1].map((index) => (
							<div key={index} className="h-10 animate-pulse rounded-md bg-muted/60" />
						))}
					</div>
				)}

				{isError && (
					<p className="text-sm text-muted-foreground">Couldn&apos;t load the team.</p>
				)}

				{members && (
					<ul className="space-y-3">
						{members.map((member) => (
							<li key={member.userId} className="flex items-center justify-between gap-2">
								<UserSummary
									userName={member.userName}
									displayName={member.displayName}
									avatarUrl={member.avatarUrl}
									linkToProfile
									subtitle={
										<p className="truncate text-xs text-muted-foreground">
											{member.role === ProjectRoles.OWNER ? 'Owner' : 'Member'}
											{member.isCurrentUser && ' · You'}
										</p>
									}
								/>

								{project.isOwner && member.role !== ProjectRoles.OWNER && (
									<button
										type="button"
										onClick={() => setMemberToRemove(member)}
										className="shrink-0 rounded-md p-1.5 text-muted-foreground hover:bg-destructive/10 hover:text-destructive cursor-pointer"
										aria-label={`Remove ${member.displayName ?? 'member'} from the team`}
									>
										<X className="h-4 w-4" />
									</button>
								)}
							</li>
						))}
					</ul>
				)}

				<div className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
					<CalendarDays className="h-4 w-4" />
					<span>
						Started {dayjs(project.createdAt).format('MMM D, YYYY')}
						{project.updatedAt !== project.createdAt
							&& ` · Updated ${dayjs(project.updatedAt).format('MMM D, YYYY')}`}
					</span>
				</div>
			</CardContent>

			<ConfirmDialog
				open={!!memberToRemove}
				onClose={() => {
					setMemberToRemove(null);
					setErrorMessage('');
				}}
				onConfirm={handleRemove}
				title="Remove team member?"
				description={
					<>
						<span className="font-medium text-foreground">{memberToRemove?.displayName ?? 'This member'}</span>
						{' '}will no longer be part of {project.name}.
					</>
				}
				confirmLabel="Remove"
				pendingLabel="Removing..."
				isPending={removeMemberMutation.isPending}
				errorMessage={errorMessage}
				destructive
			/>
		</Card>
	);
};
