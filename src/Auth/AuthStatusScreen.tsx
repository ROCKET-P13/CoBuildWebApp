import { Logo } from '@ui/Logo';
import { Loader2 } from 'lucide-react';
import { ReactNode } from 'react';

interface AuthStatusScreenProps {
	/** Shown under the logo; a spinner is rendered unless `children` are provided. */
	message: string;
	title?: string;
	children?: ReactNode;
}

/** Full-page, branded status shown while authenticating or when account setup fails. */
export const AuthStatusScreen = ({ message, title, children }: AuthStatusScreenProps) => {
	return (
		<div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
			<div className="flex w-full max-w-sm flex-col items-center gap-4 text-center">
				<Logo markSize={32} className="text-2xl" />

				{title && <h1 className="text-lg font-semibold">{title}</h1>}

				{!children && <Loader2 className="h-6 w-6 animate-spin text-primary" aria-hidden />}

				<p role="status" aria-live="polite" className="text-sm text-muted-foreground">{message}</p>

				{children}
			</div>
		</div>
	);
};
