import { Button } from '@ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@ui/Dialog';
import { useState } from 'react';

import { useDeleteProjectMutation } from '@/hooks/mutations/useDeleteProjectMutation';
import { APIError } from '@/hooks/useProjectsAPI';
import { Project } from '@/types/Project';

interface DeleteProjectDialogProps {
	open: boolean;
	onClose: () => void;
	onDeleted?: () => void;
	project: Project;
}

export const DeleteProjectDialog = ({ open, onClose, onDeleted, project }: DeleteProjectDialogProps) => {
	const deleteProjectMutation = useDeleteProjectMutation();
	const [errorMessage, setErrorMessage] = useState('');

	const handleDelete = async () => {
		setErrorMessage('');

		try {
			await deleteProjectMutation.mutateAsync(project.id);
			onClose();
			onDeleted?.();
		} catch (error) {
			const apiError = error as APIError;
			setErrorMessage(apiError.message || 'Unable to delete the project.');
		}
	};

	return (
		<Dialog open={open} onClose={onClose} onExited={() => setErrorMessage('')}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle className="mb-0">Delete project?</DialogTitle>

					<DialogDescription>
						<span className="font-medium text-foreground">{project.name}</span> will be
						permanently removed. This can&apos;t be undone.
					</DialogDescription>
				</DialogHeader>

				{errorMessage && (
					<p role="alert" className="mt-4 text-sm text-destructive">{errorMessage}</p>
				)}

				<DialogFooter className="mt-2">
					<Button variant="outline" onClick={onClose} disabled={deleteProjectMutation.isPending}>
						Cancel
					</Button>

					<Button
						variant="destructive"
						onClick={handleDelete}
						disabled={deleteProjectMutation.isPending}
					>
						{deleteProjectMutation.isPending ? 'Deleting...' : 'Delete project'}
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
