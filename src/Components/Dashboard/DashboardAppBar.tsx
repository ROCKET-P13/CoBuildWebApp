import { AppBar, AppBarLeft, AppBarRight, AppBarTitle } from '@ui/AppBar';
import { Icon } from '@ui/Icon';
import { Logo } from '@ui/Logo';
import { ThemeToggle } from '@ui/ThemeToggle';
import { MenuIcon } from 'lucide-react';

import { dashboardStore } from '@/stores/dashboardStore';

import { UserMenu } from './UserMenu';

export const DashboardAppBar = () => {
	const toggleDrawer = dashboardStore((state) => state.toggleDrawer);

	return (
		<AppBar>
			<AppBarLeft>
				<button
					type="button"
					onClick={() => toggleDrawer(true)}
					aria-label="Open navigation"
					className="p-2 rounded-md hover:bg-accent cursor-pointer"
				>
					<Icon as={MenuIcon} />
				</button>

				<AppBarTitle>
					<Logo markSize={24} className="text-lg" />
				</AppBarTitle>
			</AppBarLeft>

			<AppBarRight className="gap-3">
				<ThemeToggle />
				<UserMenu />
			</AppBarRight>
		</AppBar>
	);
};