import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';

export const Dashboard = () => {
	const { data: user } = useGetUserQuery();

	return (
		<div className="font-white">
			<h1>Welcome, {user?.firstName}</h1>
			<p>{user?.email}</p>
		</div>
	);
};