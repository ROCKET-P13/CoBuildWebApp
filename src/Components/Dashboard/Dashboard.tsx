import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';

import { useGetDeveloperProfileQuery } from '@/hooks/queries/useGetDeveloperProfileQuery';
import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';

import { CreateDeveloperProfileForm } from '../DeveloperProfiles/CreateDeveloperProfileForm';
import { DeveloperProfileCard } from '../DeveloperProfiles/DeveloperProfileCard';

export const Dashboard = () => {
	const { data: user } = useGetUserQuery();

	const {
		data: developerProfile,
		isPending,
		isError,
		error,
		refetch,
	} = useGetDeveloperProfileQuery();

	if (isPending) {
		return (
			<div className='flex min-h-[50vh] items-center justify-center'>
				<p className='text-sm text-muted-foreground'>
					Loading your developer profile...
				</p>

			</div>
		);
	}

	if (isError) {
		return (
			<Card className="mx-auto max-w-md">
				<CardHeader className="px-6">
					<CardTitle>
						Unable to load your profile
					</CardTitle>

					<CardDescription>
						Something went wrong while retrieving your
						developer profile.
					</CardDescription>
				</CardHeader>

				<CardContent className="space-y-4">
					<p className="text-sm text-destructive">
						{error.message}
					</p>

					<Button onClick={() => refetch()}>
						Try again
					</Button>
				</CardContent>
			</Card>
		);
	}

	if (!developerProfile) {
		return (
			<div className="mx-auto max-w-2xl space-y-6">
				<div className="space-y-2">
					<h1 className="text-2xl font-bold tracking-tight">
						Welcome, {user?.firstName}
					</h1>

					<p className="text-muted-foreground">
						Let&apos;s get your developer profile set up.
					</p>
				</div>

				<CreateDeveloperProfileForm />
			</div>
		);
	}
	return (
		<div className="space-y-6">
			<div className="space-y-2">
				<h1 className="text-2xl font-bold tracking-tight">
					Welcome back, {developerProfile.displayName}
				</h1>

				<p className="text-muted-foreground">
					Here&apos;s what&apos;s happening in your developer workspace.
				</p>
			</div>

			<div className="grid gap-6 lg:grid-cols-2">
				<DeveloperProfileCard
					developerProfile={developerProfile}
				/>
			</div>
		</div>
	);
};