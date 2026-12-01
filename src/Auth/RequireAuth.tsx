import { useAuth0 } from '@auth0/auth0-react';
import { Navigate, Outlet } from '@tanstack/react-router';

import { Routes } from '@/Common/routes';
import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';

export const RequireAuth = () => {
	const { isAuthenticated, isLoading: isAuthLoading } = useAuth0();

	const { isPending, isError, error, refetch } = useGetUserQuery();

	if (isAuthLoading) {
		return <div>Loading authentication</div>;
	}

	if (!isAuthenticated) {
		return <Navigate to={Routes.LOGIN} />;
	}

	if (isPending) {
		return <div>Loading your account...</div>;
	}

	if (isError) {
		return (
			<div>
				<p>Unable to initialize your account.</p>
				<p>{error.message}</p>
				<button onClick={() => refetch()}>
                    Try again
				</button>
			</div>
		);
	}

	return <Outlet />;
};