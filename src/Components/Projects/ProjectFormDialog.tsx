import { Link } from '@tanstack/react-router';
import { Button } from '@ui/Button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@ui/Dialog';
import { Input } from '@ui/Input';
import { Select } from '@ui/Select';
import { Switch } from '@ui/Switch';
import { useState } from 'react';

import { Routes } from '@/Common/routes';
import { useCreateProjectMutation } from '@/hooks/mutations/useCreateProjectMutation';
import { useUpdateProjectMutation } from '@/hooks/mutations/useUpdateProjectMutation';
import { APIError } from '@/hooks/useProjectsAPI';
import { Project } from '@/types/Project';
import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

import {
	getInitialProjectFormValues,
	isProjectFormValid,
	ProjectFieldLimits,
	ProjectFormErrors,
	ProjectFormValues,
	toProjectWriteRequest,
	validateProjectForm
} from './projectForm';
import { AllProjectStatuses, getStatusFromLabel, ProjectStatusLabels } from './projectStatus';

interface ProjectFormDialogProps {
	open: boolean;
	onClose: () => void;
	onSaved?: (project: Project) => void;
	/** When provided the dialog edits this project; otherwise it creates a new one. */
	project?: Project;
}

const textareaClasses = (hasError: boolean) => mergeTailwindClasses(
	'flex w-full resize-y rounded-md border bg-background px-3 py-2 mt-1 text-sm text-foreground',
	'placeholder:text-muted-foreground transition-colors',
	'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
	hasError ? 'border-destructive focus-visible:ring-destructive' : 'border-input'
);

export const ProjectFormDialog = ({ open, onClose, onSaved, project }: ProjectFormDialogProps) => {
	const isEditing = !!project;

	const createProjectMutation = useCreateProjectMutation();
	const updateProjectMutation = useUpdateProjectMutation();
	const isSaving = createProjectMutation.isPending || updateProjectMutation.isPending;

	const [values, setValues] = useState<ProjectFormValues>(() => getInitialProjectFormValues(project));
	const [errors, setErrors] = useState<ProjectFormErrors>({});
	const [apiError, setApiError] = useState<APIError | null>(null);

	const handleChange = <K extends keyof ProjectFormValues>(field: K, value: ProjectFormValues[K]) => {
		setValues((current) => ({ ...current, [field]: value }));
		setErrors((current) => ({ ...current, [field]: undefined }));
		setApiError(null);
	};

	const handleExited = () => {
		setValues(getInitialProjectFormValues(project));
		setErrors({});
		setApiError(null);
	};

	const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
		event.preventDefault();

		const validationErrors = validateProjectForm(values);
		setErrors(validationErrors);

		if (!isProjectFormValid(validationErrors)) {
			return;
		}

		const request = toProjectWriteRequest(values);

		try {
			const savedProject = isEditing
				? await updateProjectMutation.mutateAsync({ projectId: project.id, request })
				: await createProjectMutation.mutateAsync(request);

			onSaved?.(savedProject);
			onClose();
		} catch (error) {
			setApiError(error as APIError);
		}
	};

	const renderApiError = () => {
		if (!apiError) {
			return null;
		}

		if (apiError.code === 'developer_profile_required') {
			return (
				<>
					You need a developer profile before starting a project.{' '}
					<Link to={Routes.PROFILE} className="font-medium underline" onClick={onClose}>
						Create your profile
					</Link>
				</>
			);
		}

		if (apiError.status === 403) {
			return 'Only the project owner can edit this project.';
		}

		return apiError.message || 'Something went wrong while saving the project.';
	};

	return (
		<Dialog open={open} onClose={onClose} onExited={handleExited}>
			<DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
				<DialogHeader>
					<DialogTitle className="mb-0">
						{isEditing ? 'Edit project' : 'Start a new project'}
					</DialogTitle>

					<DialogDescription>
						{isEditing
							? 'Keep your project details up to date so collaborators know where things stand.'
							: 'Share what you want to build. A clear summary helps the right people find you.'}
					</DialogDescription>
				</DialogHeader>

				<form onSubmit={handleSubmit} className="mt-6 space-y-6" noValidate>
					<div>
						<Input
							id="projectName"
							label="Project name"
							placeholder="e.g. Open-source habit tracker"
							value={values.name}
							onChange={(event) => handleChange('name', event.target.value)}
							maxLength={ProjectFieldLimits.name}
							error={errors.name}
							required
						/>
						{errors.name && <p className="mt-2 text-xs text-destructive">{errors.name}</p>}
					</div>

					<div className="space-y-2">
						<label htmlFor="projectSummary" className="text-sm font-medium leading-none">
							Summary<span className="ml-1 text-destructive">*</span>
						</label>

						<textarea
							id="projectSummary"
							rows={2}
							placeholder="One or two sentences about what you're building."
							value={values.summary}
							onChange={(event) => handleChange('summary', event.target.value)}
							maxLength={ProjectFieldLimits.summary}
							aria-invalid={!!errors.summary}
							className={textareaClasses(!!errors.summary)}
						/>

						<div className="flex justify-between text-xs">
							<span className="text-destructive">{errors.summary}</span>
							<span className="text-muted-foreground">
								{values.summary.length}/{ProjectFieldLimits.summary}
							</span>
						</div>
					</div>

					<div className="space-y-2">
						<label htmlFor="projectDescription" className="text-sm font-medium leading-none">
							Description
						</label>

						<textarea
							id="projectDescription"
							rows={6}
							placeholder="Goals, scope, tech stack, the kind of help you're looking for..."
							value={values.description}
							onChange={(event) => handleChange('description', event.target.value)}
							maxLength={ProjectFieldLimits.description}
							aria-invalid={!!errors.description}
							className={textareaClasses(!!errors.description)}
						/>

						<div className="flex justify-between text-xs">
							<span className="text-destructive">{errors.description}</span>
							<span className="text-muted-foreground">
								{values.description.length}/{ProjectFieldLimits.description}
							</span>
						</div>
					</div>

					<div className="grid gap-6 sm:grid-cols-2">
						<Select
							value={ProjectStatusLabels[values.status]}
							onChange={(label) => {
								const status = getStatusFromLabel(label);
								if (status) {
									handleChange('status', status);
								}
							}}
						>
							<Select.Trigger label="Stage" required />
							<Select.Content maxHeight={100}>
								{AllProjectStatuses.map((status) => (
									<Select.Item key={status} value={ProjectStatusLabels[status]}>
										{ProjectStatusLabels[status]}
									</Select.Item>
								))}
							</Select.Content>
						</Select>

						<div className="space-y-4">
							<p className="text-sm font-medium leading-none">Collaboration</p>

							<label className="mt-1 flex h-10 cursor-pointer items-center gap-3 text-sm">
								<Switch
									checked={values.isRecruiting}
									onChange={(checked) => handleChange('isRecruiting', checked)}
									aria-label="Looking for collaborators"
								/>
								Looking for collaborators
							</label>
						</div>
					</div>

					<div className="grid gap-6 sm:grid-cols-2">
						<div>
							<Input
								id="projectRepositoryUrl"
								label="Repository URL"
								type="url"
								placeholder="https://github.com/you/project"
								value={values.repositoryUrl}
								onChange={(event) => handleChange('repositoryUrl', event.target.value)}
								maxLength={ProjectFieldLimits.url}
								error={errors.repositoryUrl}
							/>
							{errors.repositoryUrl && (
								<p className="mt-2 text-xs text-destructive">{errors.repositoryUrl}</p>
							)}
						</div>

						<div>
							<Input
								id="projectWebsiteUrl"
								label="Website URL"
								type="url"
								placeholder="https://your-project.dev"
								value={values.websiteUrl}
								onChange={(event) => handleChange('websiteUrl', event.target.value)}
								maxLength={ProjectFieldLimits.url}
								error={errors.websiteUrl}
							/>
							{errors.websiteUrl && (
								<p className="mt-2 text-xs text-destructive">{errors.websiteUrl}</p>
							)}
						</div>
					</div>

					{apiError && (
						<div
							role="alert"
							className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
						>
							{renderApiError()}
						</div>
					)}

					<DialogFooter className="border-t border-border px-0">
						<Button type="button" variant="outline" onClick={onClose} disabled={isSaving}>
							Cancel
						</Button>

						<Button type="submit" disabled={isSaving}>
							{isSaving && (isEditing ? 'Saving...' : 'Creating...')}
							{!isSaving && (isEditing ? 'Save changes' : 'Create project')}
						</Button>
					</DialogFooter>
				</form>
			</DialogContent>
		</Dialog>
	);
};
