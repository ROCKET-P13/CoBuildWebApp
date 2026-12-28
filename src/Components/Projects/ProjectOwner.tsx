import { ProjectOwner as ProjectOwnerType } from '@/types/Project';

import { UserSummary } from '../Profiles/UserSummary';

interface ProjectOwnerProps {
	owner: ProjectOwnerType;
	size?: 'sm' | 'md';
	linkToProfile?: boolean;
}

export const ProjectOwner = ({ owner, size = 'sm', linkToProfile = false }: ProjectOwnerProps) => {
	return (
		<UserSummary
			userName={owner.userName}
			displayName={owner.displayName}
			avatarUrl={owner.avatarUrl}
			size={size}
			linkToProfile={linkToProfile}
		/>
	);
};
