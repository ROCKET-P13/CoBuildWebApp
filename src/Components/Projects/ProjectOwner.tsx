import { Avatar } from '@ui/Avatar';

import { ProjectOwner as ProjectOwnerType } from '@/types/Project';

interface ProjectOwnerProps {
	owner: ProjectOwnerType;
	size?: 'sm' | 'md';
}

export const ProjectOwner = ({ owner, size = 'sm' }: ProjectOwnerProps) => {
	const displayName = owner.displayName ?? 'Unknown builder';

	return (
		<div className="flex min-w-0 items-center gap-2">
			<Avatar
				src={owner.avatarUrl ?? undefined}
				name={displayName}
				size={size}
			/>

			<div className="min-w-0">
				<p className="truncate text-sm font-medium">{displayName}</p>

				{owner.userName && (
					<p className="truncate text-xs text-muted-foreground">@{owner.userName}</p>
				)}
			</div>
		</div>
	);
};
