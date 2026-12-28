import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { createRootRoute, createRoute, createRouter, Navigate, Outlet, RouterProvider } from '@tanstack/react-router';

import { RequireAuth } from './Auth/RequireAuth';
import { Routes } from './Common/routes';
import { Dashboard } from './Components/Dashboard/Dashboard';
import { DashboardDrawer } from './Components/Dashboard/DashboardDrawer';
import { MyDeveloperProfile } from './Components/DeveloperProfiles/MyDeveloperProfile';
import { LoginPage } from './Components/Login/LoginPage';
import { PublicProfilePage } from './Components/Profiles/PublicProfilePage';
import { MyProjectsPage } from './Components/Projects/MyProjectsPage';
import { NewProjectPage } from './Components/Projects/NewProjectPage';
import { ProjectDetailsPage } from './Components/Projects/ProjectDetailsPage';
import { ProjectsPage } from './Components/Projects/ProjectsPage';

const rootRoute = createRootRoute({
	component: () => (
		<>
			<Outlet />
		</>
	),
});

const queryClient = new QueryClient();

const indexRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: '/',
	component: () => <Navigate to={Routes.DASHBOARD}/>,
});

const loginRoute = createRoute({
	getParentRoute: () => rootRoute,
	path: Routes.LOGIN,
	component: LoginPage,
});

const protectedRoute = createRoute({
	getParentRoute: () => rootRoute,
	id: 'protected',
	component: RequireAuth,
});

const dashboardRoute = createRoute({
	getParentRoute: () => protectedRoute,
	path: Routes.DASHBOARD,
	component: DashboardDrawer,
});

const dashboardIndexRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: '/',
	component: Dashboard,
});

const myDeveloperProfileRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: 'profile',
	component: MyDeveloperProfile,
});

const projectsRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: 'projects',
	component: ProjectsPage,
});

const myProjectsRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: 'my-projects',
	component: MyProjectsPage,
});

const newProjectRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: 'projects/new',
	component: NewProjectPage,
});

const projectDetailsRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: 'projects/$projectId',
	component: ProjectDetailsPage,
});

const publicProfileRoute = createRoute({
	getParentRoute: () => dashboardRoute,
	path: 'profiles/$userName',
	component: PublicProfilePage,
});

dashboardRoute.addChildren([
	dashboardIndexRoute,
	myDeveloperProfileRoute,
	projectsRoute,
	myProjectsRoute,
	newProjectRoute,
	projectDetailsRoute,
	publicProfileRoute,
]);
protectedRoute.addChildren([dashboardRoute]);

const routeTree = rootRoute.addChildren([
	indexRoute,
	loginRoute,
	protectedRoute,
]);

const router = createRouter({
	routeTree,
	defaultPreload: 'intent',
	defaultPreloadStaleTime: 0,
	scrollRestoration: true,
	context: {
		queryClient,
	},
});

export const AppRouter = () => {
	return (
		<QueryClientProvider client={queryClient}>
			<RouterProvider
				router={router}
				context={{
					queryClient,
				}}
			/>
		</QueryClientProvider>
	);
};