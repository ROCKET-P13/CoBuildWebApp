import { useNavigate } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { Tab, TabPanel, Tabs } from '@ui/Tabs';
import { Plus } from 'lucide-react';

import { Routes } from '@/Common/routes';

import { JoinedProjectsTab } from './JoinedProjectsTab';
import { MyApplicationsTab } from './MyApplicationsTab';
import { OwnedProjectsTab } from './OwnedProjectsTab';

const MyProjectsTabs = Object.freeze({
	OWNED: 'owned',
	JOINED: 'joined',
	REQUESTS: 'requests',
});

export const MyProjectsPage = () => {
	const navigate = useNavigate();
	const goToNewProject = () => navigate({ to: Routes.NEW_PROJECT });

	return (
		<div className="mx-auto max-w-6xl space-y-8">
			<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div className="space-y-2">
					<h1 className="text-2xl font-bold tracking-tight">My projects</h1>

					<p className="text-muted-foreground">
						Projects you&apos;ve started, teams you&apos;re on, and requests you&apos;ve sent.
					</p>
				</div>

				<Button onClick={goToNewProject}>
					<Plus className="mr-1 h-4 w-4" />
					New project
				</Button>
			</div>

			<Tabs defaultValue={MyProjectsTabs.OWNED}>
				<div className="flex gap-2 overflow-x-auto border-b border-border">
					<Tab value={MyProjectsTabs.OWNED}>Owned</Tab>
					<Tab value={MyProjectsTabs.JOINED}>Joined</Tab>
					<Tab value={MyProjectsTabs.REQUESTS}>Requests</Tab>
				</div>

				<TabPanel value={MyProjectsTabs.OWNED} className="mt-6">
					<OwnedProjectsTab onCreate={goToNewProject} />
				</TabPanel>

				<TabPanel value={MyProjectsTabs.JOINED} className="mt-6">
					<JoinedProjectsTab />
				</TabPanel>

				<TabPanel value={MyProjectsTabs.REQUESTS} className="mt-6">
					<MyApplicationsTab />
				</TabPanel>
			</Tabs>
		</div>
	);
};
