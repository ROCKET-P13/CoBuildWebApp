import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';
import dayjs from 'dayjs';
import { CalendarClock, Check, Clock, Inbox, X } from 'lucide-react';
import { useState } from 'react';

import { useDecideApplicationMutation } from '@/hooks/mutations/useDecideApplicationMutation';
import { useGetProjectApplicationsQuery } from '@/hooks/queries/useGetProjectApplicationsQuery';
import { APIError } from '@/hooks/useProjectsAPI';
import { ApplicationDecision, ApplicationStatuses, ProjectApplication } from '@/types/Application';
import { Project } from '@/types/Project';
import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

import { getApplicationErrorMessage } from './applicationStatus';
import { ApplicationStatusBadge } from './ApplicationStatusBadge';
import { UserSummary } from '../Profiles/UserSummary';

interface ProjectApplicationsPanelProps {
	project: Project;
}

interface ApplicationItemProps {
	application: ProjectApplication;
	project: Project;
}

const ApplicationItem = ({ application, project }: ApplicationItemProps) => {
	const decideMutation = useDecideApplicationMutation();
	const [errorMessage, setErrorMessage] = useState('');
	const applicant = application.applicant;
	const isPending = application.status === ApplicationStatuses.PENDING;

	const pendingDecision = decideMutation.isPending ? decideMutation.variables?.decision : undefined;

	const handleDecide = async (decision: ApplicationDecision) => {
		setErrorMessage('');

		try {
			await decideMutation.mutateAsync({ projectId: project.id, applicationId: application.id, decision });
		} catch (error) {
			const apiError = error as APIError;
			setErrorMessage(getApplicationErrorMessage(apiError.code, apiError.message || 'Something went wrong.'));
		}
	};

	return (
		<li className="space-y-3 rounded-lg border border-border p-4">
			<div className="flex flex-wrap items-start justify-between gap-3">
				<UserSummary
					userName={applicant?.userName ?? null}
					displayName={applicant?.displayName ?? null}
					avatarUrl={applicant?.avatarUrl ?? null}
					size="md"
					linkToProfile
				/>

				{isPending ? (
					<span className="text-xs text-muted-foreground">
						{dayjs(application.createdAt).format('MMM D, YYYY')}
					</span>
				) : (
					<ApplicationStatusBadge status={application.status} />
				)}
			</div>

			{(applicant?.availableHoursPerWeek !== null || applicant?.timezone) && (
				<div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
					{applicant?.availableHoursPerWeek !== null && applicant?.availableHoursPerWeek !== undefined && (
						<span className="inline-flex items-center gap-1">
							<CalendarClock className="h-3.5 w-3.5" />
							{applicant.availableHoursPerWeek} hrs/week
						</span>
					)}
					{applicant?.timezone && (
						<span className="inline-flex items-center gap-1">
							<Clock className="h-3.5 w-3.5" />
							{applicant.timezone}
						</span>
					)}
				</div>
			)}

			{application.message ? (
				<p className="whitespace-pre-wrap rounded-md bg-muted/50 p-3 text-sm">{application.message}</p>
			) : (
				<p className="text-sm italic text-muted-foreground">No message included.</p>
			)}

			{applicant?.bio && (
				<p className="line-clamp-2 text-xs text-muted-foreground">
					<span className="font-medium text-foreground">About: </span>
					{applicant.bio}
				</p>
			)}

			{errorMessage && <p role="alert" className="text-sm text-destructive">{errorMessage}</p>}

			{isPending && (
				<div className="flex justify-end gap-2 pt-1">
					<Button
						variant="outline"
						size="sm"
						onClick={() => handleDecide('decline')}
						disabled={decideMutation.isPending}
					>
						<X className="mr-1 h-4 w-4" />
						{pendingDecision === 'decline' ? 'Declining...' : 'Decline'}
					</Button>

					<Button
						size="sm"
						onClick={() => handleDecide('accept')}
						disabled={decideMutation.isPending}
					>
						<Check className="mr-1 h-4 w-4" />
						{pendingDecision === 'accept' ? 'Accepting...' : 'Accept'}
					</Button>
				</div>
			)}
		</li>
	);
};

/** Owner-only: review requests to join the project. */
export const ProjectApplicationsPanel = ({ project }: ProjectApplicationsPanelProps) => {
	const [showHistory, setShowHistory] = useState(false);

	const status = showHistory ? undefined : ApplicationStatuses.PENDING;
	const { data: applications, isPending, isError, error, refetch } = useGetProjectApplicationsQuery(
		project.id,
		status,
		project.isOwner
	);

	const visibleApplications = showHistory
		? applications?.filter((application) => application.status !== ApplicationStatuses.PENDING)
		: applications;

	return (
		<Card>
			<CardHeader className="px-6">
				<div className="flex flex-wrap items-center justify-between gap-2">
					<CardTitle>Join requests</CardTitle>

					<div className="flex rounded-md border border-border p-0.5 text-xs">
						{[{ label: 'Pending', history: false }, { label: 'History', history: true }].map((tab) => (
							<button
								key={tab.label}
								type="button"
								onClick={() => setShowHistory(tab.history)}
								className={
									mergeTailwindClasses(
										'rounded px-2.5 py-1 font-medium cursor-pointer',
										showHistory === tab.history
											? 'bg-secondary text-secondary-foreground'
											: 'text-muted-foreground hover:text-foreground'
									)
								}
							>
								{tab.label}
							</button>
						))}
					</div>
				</div>

				<CardDescription>
					{showHistory
						? 'Requests you\'ve already responded to, or that were withdrawn.'
						: 'Review people who want to build with you. Accepting adds them to the team.'}
				</CardDescription>
			</CardHeader>

			<CardContent>
				{isPending && <div className="h-32 animate-pulse rounded-lg bg-muted/40" />}

				{isError && (
					<div className="space-y-2">
						<p className="text-sm text-destructive">{error.message}</p>
						<Button variant="outline" size="sm" onClick={() => refetch()}>Try again</Button>
					</div>
				)}

				{visibleApplications && visibleApplications.length === 0 && (
					<div className="flex flex-col items-center gap-2 py-8 text-center">
						<Inbox className="h-8 w-8 text-muted-foreground" />
						<p className="text-sm text-muted-foreground">
							{showHistory ? 'No past requests yet.' : 'No pending requests right now.'}
						</p>
						{!showHistory && !project.isRecruiting && (
							<p className="text-xs text-muted-foreground">
								Turn on &quot;Looking for collaborators&quot; to start receiving requests.
							</p>
						)}
					</div>
				)}

				{visibleApplications && visibleApplications.length > 0 && (
					<ul className="space-y-4">
						{visibleApplications.map((application) => (
							<ApplicationItem key={application.id} application={application} project={project} />
						))}
					</ul>
				)}
			</CardContent>
		</Card>
	);
};
