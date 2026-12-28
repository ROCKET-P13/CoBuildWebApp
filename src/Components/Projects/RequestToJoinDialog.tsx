import { Link } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@ui/Dialog';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useSubmitApplicationMutation } from '@/hooks/mutations/useSubmitApplicationMutation';
import { APIError } from '@/hooks/useProjectsAPI';
import { Project } from '@/types/Project';
import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

import { APPLICATION_MESSAGE_MAX_LENGTH, getApplicationErrorMessage } from './applicationStatus';

interface RequestToJoinDialogProps {
	open: boolean;
	onClose: () => void;
	project: Project;
}

export const RequestToJoinDialog = ({ open, onClose, project }: RequestToJoinDialogProps) => {
	const submitApplicationMutation = useSubmitApplicationMutation();

	const [message, setMessage] = useState('');
	const [apiError, setApiError] = useState<APIError | null>(null);

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		setApiError(null);

		try {
			await submitApplicationMutation.mutateAsync({
				projectId: project.id,
				message: message.trim() || null,
			});
			onClose();
		} catch (error) {
			setApiError(error as APIError);
		}
	};

	const handleExited = () => {
		setMessage('');
		setApiError(null);
	};

	return (
		<Dialog open={open} onClose={onClose} onExited={handleExited}>
			<DialogContent className="max-w-xl">
				<DialogHeader>
					<DialogTitle className="mb-0">Request to join {project.name}</DialogTitle>

					<DialogDescription>
						Introduce yourself to {project.owner.displayName ?? 'the owner'}. They&apos;ll see your
						profile along with your message.
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="mt-6 space-y-4">
					<div className="space-y-2">
						<label htmlFor="applicationMessage" className="text-sm font-medium leading-none">
							Message
						</label>

						<textarea
							id="applicationMessage"
							rows={5}
							value={message}
							onChange={(event) => {
								setMessage(event.target.value);
								setApiError(null);
							}}
							maxLength={APPLICATION_MESSAGE_MAX_LENGTH}
							placeholder="What would you like to work on? What experience or skills do you bring? How much time can you commit?"
							className={
								mergeTailwindClasses(
									'flex w-full resize-y rounded-md border border-input bg-background px-3 py-2 mt-1 text-sm text-foreground',
									'placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
									'focus-visible:ring-offset-2 focus-visible:ring-offset-background'
								)
							}
						/>

						<div className="flex justify-between text-xs text-muted-foreground">
							<span>Optional, but it helps your request stand out.</span>
							<span>{message.length}/{APPLICATION_MESSAGE_MAX_LENGTH}</span>
						</div>
					</div>

					{apiError && (
						<div
							role="alert"
							className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
						>
							{getApplicationErrorMessage(apiError.code, apiError.message || 'Unable to send your request.')}
							{apiError.code === 'developer_profile_required' && (
								<>
									{' '}
									<Link to={Routes.PROFILE} className="font-medium underline" onClick={onClose}>
										Create your profile
									</Link>
								</>
							)}
						</div>
					)}

					<DialogFooter className="border-t border-border px-0">
						<Button
							type="button"
							variant="outline"
							onClick={onClose}
							disabled={submitApplicationMutation.isPending}
						>
							Cancel
						</Button>

						<Button type="submit" disabled={submitApplicationMutation.isPending}>
							{submitApplicationMutation.isPending ? 'Sending...' : 'Send request'}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
