import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';

import { CreateDeveloperProfileForm } from '../DeveloperProfiles/CreateDeveloperProfileForm';

export const Dashboard = () => {
	const { data: user } = useGetUserQuery();

	return (
		<div className="font-white">
			<h1>Welcome, {user?.firstName}</h1>
			<CreateDeveloperProfileForm />
			<p>{user?.email}</p>
		</div>
	);
};