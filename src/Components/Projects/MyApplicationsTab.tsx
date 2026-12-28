import { Link } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';
import dayjs from 'dayjs';
import { Compass, Send } from 'lucide-react';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useWithdrawApplicationMutation } from '@/hooks/mutations/useWithdrawApplicationMutation';
import { useGetMyApplicationsQuery } from '@/hooks/queries/useGetMyApplicationsQuery';
import { APIError } from '@/hooks/useProjectsAPI';
import { ApplicationStatuses, ProjectApplication } from '@/types/Application';

import { getApplicationErrorMessage } from './applicationStatus';
import { ApplicationStatusBadge } from './ApplicationStatusBadge';
import { ProjectsEmptyState } from './ProjectGrid';

const MyApplicationRow = ({ application }: { application: ProjectApplication }) => {
	const withdrawMutation = useWithdrawApplicationMutation();
	const [errorMessage, setErrorMessage] = useState('');

	const handleWithdraw = async () => {
		setErrorMessage('');

		try {
			await withdrawMutation.mutateAsync({ projectId: application.projectId, applicationId: application.id });
		} catch (error) {
			const apiError = error as APIError;
			setErrorMessage(getApplicationErrorMessage(apiError.code, apiError.message || 'Unable to withdraw.'));
		}
	};

	return (
		<li className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
			<div className="min-w-0 space-y-1">
				<Link
					to={Routes.PROJECT_DETAILS}
					params={{ projectId: application.projectId }}
					className="block truncate font-medium hover:text-primary hover:underline"
				>
					{application.project?.name ?? 'Project'}
				</Link>

				<p className="text-xs text-muted-foreground">
					Sent {dayjs(application.createdAt).format('MMM D, YYYY')}
					{application.decidedAt && ` · Updated ${dayjs(application.decidedAt).format('MMM D, YYYY')}`}
				</p>

				{errorMessage && <p role="alert" className="text-sm text-destructive">{errorMessage}</p>}
			</div>

			<div className="flex shrink-0 items-center gap-3">
				<ApplicationStatusBadge status={application.status} />

				{application.status === ApplicationStatuses.PENDING && (
					<Button variant="outline" size="sm" onClick={handleWithdraw} disabled={withdrawMutation.isPending}>
						{withdrawMutation.isPending ? 'Withdrawing...' : 'Withdraw'}
					</Button>
				)}
			</div>
		</li>
	);
};

export const MyApplicationsTab = () => {
	const { data: applications, isPending, isError, error, refetch } = useGetMyApplicationsQuery();

	if (isPending) {
		return <div className="h-48 animate-pulse rounded-xl border border-border bg-muted/40" />;
	}

	if (isError) {
		return (
			<Card className="mx-auto max-w-md">
				<CardHeader className="px-6">
					<CardTitle>Unable to load your requests</CardTitle>
					<CardDescription>{error.message}</CardDescription>
				</CardHeader>
				<CardContent>
					<Button variant="outline" onClick={() => refetch()}>Try again</Button>
				</CardContent>
			</Card>
		);
	}

	if (applications.length === 0) {
		return (
			<ProjectsEmptyState
				icon={<Send className="h-6 w-6" />}
				title="No join requests yet"
				description="When you ask to join a project, you can track the response here."
				action={
					<Link to={Routes.PROJECTS}>
						<Button>
							<Compass className="mr-1 h-4 w-4" />
							Discover projects
						</Button>
					</Link>
				}
			/>
		);
	}

	return (
		<Card>
			<CardContent className="pt-2">
				<ul className="divide-y divide-border">
					{applications.map((application) => (
						<MyApplicationRow key={application.id} application={application} />
					))}
				</ul>
			</CardContent>
		</Card>
	);
};
