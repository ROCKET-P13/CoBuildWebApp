import { Button } from '@ui/Button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@ui/Card';

import { useGetDeveloperProfileQuery } from '@/hooks/queries/useGetDeveloperProfileQuery';
import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';

import { CreateDeveloperProfileForm } from '../DeveloperProfiles/CreateDeveloperProfileForm';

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

			<Card>
				<CardHeader className="px-6">
					<CardTitle>Your developer profile</CardTitle>

					<CardDescription>
						Manage how other developers see you on CoBuild.
					</CardDescription>
				</CardHeader>

				<CardContent className="space-y-4">
					<div>
						<p className="text-sm font-medium">
							{developerProfile.displayName}
						</p>

						<p className="text-sm text-muted-foreground">
							@{developerProfile.userName}
						</p>
					</div>

					{developerProfile.bio && (
						<p className="text-sm">
							{developerProfile.bio}
						</p>
					)}

					<div className="grid gap-4 sm:grid-cols-2">
						<div>
							<p className="text-xs text-muted-foreground">
								Availability
							</p>

							<p className="text-sm font-medium">
								{developerProfile.availableHoursPerWeek !== null
									? `${developerProfile.availableHoursPerWeek} hours per week`
									: 'Not specified'}
							</p>
						</div>

						<div>
							<p className="text-xs text-muted-foreground">
								Timezone
							</p>

							<p className="text-sm font-medium">
								{developerProfile.timezone}
							</p>
						</div>
					</div>
				</CardContent>
			</Card>
		</div>
	);
};