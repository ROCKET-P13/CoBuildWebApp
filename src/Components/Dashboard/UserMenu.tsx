import { useAuth0 } from '@auth0/auth0-react';
import { Link } from '@tanstack/react-router';
import { Avatar } from '@ui/Avatar';
import { LogOut, UserRound, UserRoundSearch } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { Routes } from '@/Common/routes';
import { useGetDeveloperProfileQuery } from '@/hooks/queries/useGetDeveloperProfileQuery';
import { useGetUserQuery } from '@/hooks/queries/useGetUserQuery';
import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

const menuItemClasses = mergeTailwindClasses(
	'flex w-full cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm text-foreground',
	'hover:bg-accent focus-visible:bg-accent focus-visible:outline-none'
);

const triggerClasses = mergeTailwindClasses(
	'flex cursor-pointer rounded-full',
	'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'
);

/** Account menu in the app bar: who you are, profile links, and log out. */
export const UserMenu = () => {
	const { logout } = useAuth0();
	const { data: user } = useGetUserQuery();
	const { data: developerProfile } = useGetDeveloperProfileQuery();

	const [open, setOpen] = useState(false);
	const containerRef = useRef<HTMLDivElement>(null);
	const triggerRef = useRef<HTMLButtonElement>(null);

	useEffect(() => {
		if (!open) {
			return;
		}

		const handlePointerDown = (event: PointerEvent) => {
			if (!containerRef.current?.contains(event.target as Node)) {
				setOpen(false);
			}
		};

		const handleKeyDown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				setOpen(false);
				triggerRef.current?.focus();
			}
		};

		document.addEventListener('pointerdown', handlePointerDown);
		document.addEventListener('keydown', handleKeyDown);

		return () => {
			document.removeEventListener('pointerdown', handlePointerDown);
			document.removeEventListener('keydown', handleKeyDown);
		};
	}, [open]);

	const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ');
	const displayName = developerProfile?.displayName || fullName || 'Your account';
	const close = () => setOpen(false);

	return (
		<div ref={containerRef} className="relative">
			<button
				ref={triggerRef}
				type="button"
				onClick={() => setOpen((current) => !current)}
				aria-label="Account menu"
				aria-haspopup="menu"
				aria-expanded={open}
				className={triggerClasses}
			>
				<Avatar src={developerProfile?.avatarUrl ?? undefined} name={displayName} size="sm" />
			</button>

			{open && (
				<div
					role="menu"
					aria-label="Account"
					className="absolute right-0 z-50 mt-2 w-60 rounded-lg border border-border bg-popover p-1 text-popover-foreground shadow-lg"
				>
					<div className="border-b border-border px-3 py-2">
						<p className="truncate text-sm font-medium">{displayName}</p>
						<p className="truncate text-xs text-muted-foreground">
							{developerProfile ? `@${developerProfile.userName}` : user?.email}
						</p>
					</div>

					<div className="py-1">
						{developerProfile && (
							<Link
								role="menuitem"
								to={Routes.PROFILE_DETAILS}
								params={{ userName: developerProfile.userName }}
								onClick={close}
								className={menuItemClasses}
							>
								<UserRoundSearch className="h-4 w-4 text-muted-foreground" />
								View public profile
							</Link>
						)}

						<Link role="menuitem" to={Routes.PROFILE} onClick={close} className={menuItemClasses}>
							<UserRound className="h-4 w-4 text-muted-foreground" />
							{developerProfile ? 'My profile' : 'Create your profile'}
						</Link>
					</div>

					<div className="border-t border-border pt-1">
						<button
							role="menuitem"
							type="button"
							onClick={() => logout({ logoutParams: { returnTo: window.location.origin } })}
							className={menuItemClasses}
						>
							<LogOut className="h-4 w-4 text-muted-foreground" />
							Log out
						</button>
					</div>
				</div>
			)}
		</div>
	);
};
