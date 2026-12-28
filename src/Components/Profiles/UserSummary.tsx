import { Link } from '@tanstack/react-router';
import { Avatar } from '@ui/Avatar';
import { ReactNode } from 'react';

import { Routes } from '@/Common/routes';

interface UserSummaryProps {
	userName: string | null;
	displayName: string | null;
	avatarUrl: string | null;
	size?: 'sm' | 'md' | 'lg';
	/** Link the name to the builder's public profile (don't use inside another link). */
	linkToProfile?: boolean;
	/** Replaces the default "@userName" second line. */
	subtitle?: ReactNode;
}

export const UserSummary = (
	{
		userName,
		displayName,
		avatarUrl,
		size = 'sm',
		linkToProfile = false,
		subtitle,
	}: UserSummaryProps
) => {
	const name = displayName ?? 'Unknown builder';
	const canLink = linkToProfile && !!userName;

	return (
		<div className="flex min-w-0 items-center gap-2">
			<Avatar src={avatarUrl ?? undefined} name={name} size={size} />

			<div className="min-w-0">
				{canLink ? (
					<Link
						to={Routes.PROFILE_DETAILS}
						params={{ userName: userName! }}
						className="block truncate text-sm font-medium hover:text-primary hover:underline"
					>
						{name}
					</Link>
				) : (
					<p className="truncate text-sm font-medium">{name}</p>
				)}

				{subtitle ?? (userName && (
					<p className="truncate text-xs text-muted-foreground">@{userName}</p>
				))}
			</div>
		</div>
	);
};
