import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@ui/Dialog';

import { Project } from '@/types/Project';

import { ProjectEditorForm } from './ProjectEditorForm';

interface ProjectFormDialogProps {
	open: boolean;
	onClose: () => void;
	onSaved?: (project: Project) => void;
	/** The project being edited. Creating a project happens on its own page (`Routes.NEW_PROJECT`). */
	project: Project;
}

export const ProjectFormDialog = ({ open, onClose, onSaved, project }: ProjectFormDialogProps) => {
	return (
		<Dialog open={open} onClose={onClose}>
			{/* DialogContent unmounts its children once the exit animation ends, so the form state resets on its own. */}
			<DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
				<DialogHeader>
					<DialogTitle className="mb-0">Edit project</DialogTitle>

					<DialogDescription>
						Keep your project details up to date so collaborators know where things stand.
					</DialogDescription>
				</DialogHeader>

				<ProjectEditorForm
					project={project}
					onCancel={onClose}
					onSaved={(savedProject) => {
						onSaved?.(savedProject);
						onClose();
					}}
					className="mt-6"
					footerClassName="pb-4"
				/>
			</DialogContent>
		</Dialog>
	);
};
