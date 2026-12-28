import { useAuth0 } from '@auth0/auth0-react';
import { Navigate, Outlet } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { RefreshCw } from 'lucide-react';

import { Routes } from '@/Common/routes';
import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';

import { AuthStatusScreen } from './AuthStatusScreen';

export const RequireAuth = () => {
	const { isAuthenticated, isLoading: isAuthLoading, logout } = useAuth0();

	const { isPending, isError, error, refetch, isRefetching } = useGetUserQuery();

	if (isAuthLoading) {
		return <AuthStatusScreen message="Signing you in..." />;
	}

	if (!isAuthenticated) {
		return <Navigate to={Routes.LOGIN} />;
	}

	if (isPending) {
		return <AuthStatusScreen message="Loading your account..." />;
	}

	if (isError) {
		return (
			<AuthStatusScreen
				title="Unable to set up your account"
				message={error.message || 'Something went wrong while loading your account.'}
			>
				<div className="flex w-full flex-col gap-2 pt-2">
					<Button onClick={() => refetch()} disabled={isRefetching}>
						<RefreshCw className="mr-1 h-4 w-4" />
						{isRefetching ? 'Retrying...' : 'Try again'}
					</Button>

					<Button variant="ghost" onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}>
						Log out
					</Button>
				</div>
			</AuthStatusScreen>
		);
	}

	return <Outlet />;
};
