import { Button } from '@ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@ui/Dialog';
import { ReactNode } from 'react';

interface ConfirmDialogProps {
	open: boolean;
	onClose: () => void;
	onConfirm: () => void;
	title: string;
	description: ReactNode;
	confirmLabel: string;
	pendingLabel?: string;
	isPending?: boolean;
	errorMessage?: string;
	destructive?: boolean;
}

export const ConfirmDialog = (
	{
		open,
		onClose,
		onConfirm,
		title,
		description,
		confirmLabel,
		pendingLabel,
		isPending = false,
		errorMessage,
		destructive = false,
	}: ConfirmDialogProps
) => {
	return (
		<Dialog open={open} onClose={onClose}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle className="mb-0">{title}</DialogTitle>
					<DialogDescription>{description}</DialogDescription>
				</DialogHeader>

				{errorMessage && (
					<p role="alert" className="mt-4 text-sm text-destructive">{errorMessage}</p>
				)}

				<DialogFooter className="mt-2">
					<Button variant="outline" onClick={onClose} disabled={isPending}>
						Cancel
					</Button>

					<Button
						variant={destructive ? 'destructive' : 'default'}
						onClick={onConfirm}
						disabled={isPending}
					>
						{isPending ? (pendingLabel ?? confirmLabel) : confirmLabel}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
