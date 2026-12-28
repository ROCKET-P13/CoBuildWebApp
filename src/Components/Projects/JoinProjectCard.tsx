import { Button } from '@ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@ui/Card';
import dayjs from 'dayjs';
import { CheckCircle2, Clock, Hand, UserPlus } from 'lucide-react';
import { useState } from 'react';

import { useRemoveProjectMemberMutation } from '@/hooks/mutations/useRemoveProjectMemberMutation';
import { useWithdrawApplicationMutation } from '@/hooks/mutations/useWithdrawApplicationMutation';
import { useGetProjectViewerStatusQuery } from '@/hooks/queries/useGetProjectViewerStatusQuery';
import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';
import { APIError } from '@/hooks/useProjectsAPI';
import { Project } from '@/types/Project';

import { getApplicationErrorMessage } from './applicationStatus';
import { ConfirmDialog } from './ConfirmDialog';
import { RequestToJoinDialog } from './RequestToJoinDialog';

interface JoinProjectCardProps {
	project: Project;
}

/** Join / pending / member state for non-owners on the project page. */
export const JoinProjectCard = ({ project }: JoinProjectCardProps) => {
	const { data: user } = useGetUserQuery();
	const { data: viewerStatus, isPending } = useGetProjectViewerStatusQuery(project.id);

	const withdrawMutation = useWithdrawApplicationMutation();
	const leaveMutation = useRemoveProjectMemberMutation();

	const [isRequestOpen, setIsRequestOpen] = useState(false);
	const [isLeaveOpen, setIsLeaveOpen] = useState(false);
	const [errorMessage, setErrorMessage] = useState('');

	if (isPending || !viewerStatus || viewerStatus.isOwner) {
		return null;
	}

	const pendingApplication = viewerStatus.pendingApplication;

	const handleWithdraw = async () => {
		if (!pendingApplication) {
			return;
		}

		setErrorMessage('');

		try {
			await withdrawMutation.mutateAsync({ projectId: project.id, applicationId: pendingApplication.id });
		} catch (error) {
			const apiError = error as APIError;
			setErrorMessage(getApplicationErrorMessage(apiError.code, apiError.message || 'Unable to withdraw.'));
		}
	};

	const handleLeave = async () => {
		if (!user) {
			return;
		}

		setErrorMessage('');

		try {
			await leaveMutation.mutateAsync({ projectId: project.id, userId: user.id });
			setIsLeaveOpen(false);
		} catch (error) {
			setErrorMessage((error as APIError).message || 'Unable to leave the project.');
		}
	};

	const renderContent = () => {
		if (viewerStatus.isMember) {
			return (
				<>
					<div className="flex items-start gap-3">
						<CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
						<p className="text-sm">You&apos;re on the team. Time to build!</p>
					</div>

					<Button variant="ghost" size="sm" className="w-full text-muted-foreground" onClick={() => setIsLeaveOpen(true)}>
						Leave project
					</Button>
				</>
			);
		}

		if (pendingApplication) {
			return (
				<>
					<div className="flex items-start gap-3">
						<Clock className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
						<div className="space-y-1">
							<p className="text-sm font-medium">Request sent</p>
							<p className="text-xs text-muted-foreground">
								{dayjs(pendingApplication.createdAt).format('MMM D, YYYY')} · waiting for the owner to respond.
							</p>
						</div>
					</div>

					<Button
						variant="outline"
						size="sm"
						className="w-full"
						onClick={handleWithdraw}
						disabled={withdrawMutation.isPending}
					>
						{withdrawMutation.isPending ? 'Withdrawing...' : 'Withdraw request'}
					</Button>
				</>
			);
		}

		if (!project.isRecruiting) {
			return (
				<div className="flex items-start gap-3">
					<Hand className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
					<p className="text-sm text-muted-foreground">
						This project isn&apos;t looking for collaborators right now.
					</p>
				</div>
			);
		}

		return (
			<>
				<p className="text-sm text-muted-foreground">
					Like what you see? Ask to join the team and start building together.
				</p>

				<Button className="w-full" onClick={() => setIsRequestOpen(true)}>
					<UserPlus className="mr-1 h-4 w-4" />
					Request to join
				</Button>
			</>
		);
	};

	return (
		<Card className="border-primary/30">
			<CardHeader className="px-6">
				<CardTitle className="text-base">Collaborate</CardTitle>
			</CardHeader>

			<CardContent className="space-y-4">
				{renderContent()}

				{errorMessage && !isLeaveOpen && (
					<p role="alert" className="text-sm text-destructive">{errorMessage}</p>
				)}
			</CardContent>

			<RequestToJoinDialog
				open={isRequestOpen}
				onClose={() => setIsRequestOpen(false)}
				project={project}
			/>

			<ConfirmDialog
				open={isLeaveOpen}
				onClose={() => {
					setIsLeaveOpen(false);
					setErrorMessage('');
				}}
				onConfirm={handleLeave}
				title="Leave this project?"
				description={<>You&apos;ll be removed from the {project.name} team. You can request to join again later.</>}
				confirmLabel="Leave project"
				pendingLabel="Leaving..."
				isPending={leaveMutation.isPending}
				errorMessage={isLeaveOpen ? errorMessage : undefined}
				destructive
			/>
		</Card>
	);
};
