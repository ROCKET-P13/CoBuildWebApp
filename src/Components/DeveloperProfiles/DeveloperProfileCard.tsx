import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@ui/Card';
import { CalendarClock, Clock, Code2 } from 'lucide-react';

import { DeveloperProfile } from '@/types/DeveloperProfile';

interface DeveloperProfileCardProps {
	developerProfile: DeveloperProfile;
}

export const DeveloperProfileCard = ({ developerProfile }: DeveloperProfileCardProps) => {
	const initials = developerProfile.displayName
		.trim()
		.split(/\s+/)
		.slice(0, 2)
		.map((name) => name.charAt(0).toUpperCase())
		.join('');
	return (
		<Card>
			<CardHeader className="px-6">
				<CardTitle>Your developer profile</CardTitle>

				<CardDescription>
					This is how other developers will see you on CoBuild.
				</CardDescription>
			</CardHeader>

			<CardContent className="space-y-6">
				<div className="flex items-center gap-4">
					<div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary/10 text-lg font-semibold text-primary">
						{developerProfile.avatarUrl ? (
							<img
								src={developerProfile.avatarUrl}
								alt={developerProfile.displayName}
								className="h-full w-full object-cover"
							/>
						) : (
							initials
						)}
					</div>

					<div className="min-w-0">
						<h3 className="truncate text-lg font-semibold">
							{developerProfile.displayName}
						</h3>

						<p className="truncate text-sm text-muted-foreground">
							@{developerProfile.userName}
						</p>
					</div>
				</div>

				<div className="space-y-2">
					<p className="text-sm font-medium">About me</p>

					<p className="whitespace-pre-wrap text-sm text-muted-foreground">
						{developerProfile.bio || 'No bio added yet.'}
					</p>
				</div>

				<div className="grid gap-4 border-t border-border pt-4 sm:grid-cols-2">
					<div className="flex items-start gap-3">
						<CalendarClock
							className="mt-0.5 h-4 w-4 text-muted-foreground"
						/>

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
					</div>

					<div className="flex items-start gap-3">
						<Clock
							className="mt-0.5 h-4 w-4 text-muted-foreground"
						/>

						<div>
							<p className="text-xs text-muted-foreground">
								Timezone
							</p>

							<p className="text-sm font-medium">
								{developerProfile.timezone}
							</p>
						</div>
					</div>
				</div>

				<div className="flex items-center gap-2 rounded-md bg-muted p-3">
					<Code2 className="h-4 w-4 text-muted-foreground" />

					<p className="text-xs text-muted-foreground">
						Your profile is ready for collaboration.
					</p>
				</div>
			</CardContent>
		</Card>
	);
};