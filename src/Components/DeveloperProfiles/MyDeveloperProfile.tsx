import { RefreshCw } from 'lucide-react';

import { Button } from '@/Components/ui/Button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '@/Components/ui/Card';
import { useGetDeveloperProfileQuery } from '@/hooks/queries/useGetDeveloperProfileQuery';

import { CreateDeveloperProfileForm } from './CreateDeveloperProfileForm';
import { DeveloperProfileCard } from './DeveloperProfileCard';

export const MyDeveloperProfile = () => {
	const {
		data: developerProfile,
		isPending,
		isError,
		error,
		refetch,
	} = useGetDeveloperProfileQuery();

	if (isPending) {
		return (
			<div className="flex min-h-[50vh] items-center justify-center">
				<p className="text-sm text-muted-foreground">
					Loading your developer profile...
				</p>
			</div>
		);
	}

	if (isError) {
		return (
			<Card className="mx-auto max-w-md">
				<CardHeader className="px-6">
					<CardTitle>Unable to load your profile</CardTitle>

					<CardDescription>
						We couldn&apos;t retrieve your developer profile.
					</CardDescription>
				</CardHeader>

				<CardContent className="space-y-4">
					<p className="text-sm text-destructive">
						{error.message}
					</p>

					<Button
						variant="outline"
						onClick={() => refetch()}
					>
						<RefreshCw className="h-4 w-4" />
						Try again
					</Button>
				</CardContent>
			</Card>
		);
	}

	if (!developerProfile) {
		return <CreateDeveloperProfileForm />;
	}

	return (
		<div className="mx-auto max-w-3xl space-y-6">
			<div className="space-y-2">
				<h1 className="text-2xl font-bold tracking-tight">
					My profile
				</h1>

				<p className="text-muted-foreground">
					View and manage your developer profile.
				</p>
			</div>

			<DeveloperProfileCard
				developerProfile={developerProfile}
			/>
		</div>
	);
};