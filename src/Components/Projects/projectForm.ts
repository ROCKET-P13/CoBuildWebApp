import _ from 'lodash';

import { Project, ProjectStatus, ProjectStatuses, ProjectWriteRequest } from '@/types/Project';

export interface ProjectFormValues {
	name: string;
	summary: string;
	description: string;
	status: ProjectStatus;
	isRecruiting: boolean;
	repositoryUrl: string;
	websiteUrl: string;
}

export type ProjectFormErrors = Partial<Record<keyof ProjectFormValues, string>>;

export const ProjectFieldLimits = Object.freeze({
	name: 100,
	summary: 280,
	description: 5000,
	url: 2048,
});

export const getInitialProjectFormValues = (project?: Project): ProjectFormValues => ({
	name: project?.name ?? '',
	summary: project?.summary ?? '',
	description: project?.description ?? '',
	status: project?.status ?? ProjectStatuses.IDEA,
	isRecruiting: project?.isRecruiting ?? true,
	repositoryUrl: project?.repositoryUrl ?? '',
	websiteUrl: project?.websiteUrl ?? '',
});

const isValidHttpUrl = (value: string): boolean => {
	try {
		const url = new URL(value);
		return ['http:', 'https:'].includes(url.protocol);
	} catch {
		return false;
	}
};

export const validateProjectForm = (values: ProjectFormValues): ProjectFormErrors => {
	const errors: ProjectFormErrors = {};
	const name = values.name.trim();
	const summary = values.summary.trim();

	if (!name) {
		errors.name = 'Project name is required.';
	} else if (name.length > ProjectFieldLimits.name) {
		errors.name = `Project name cannot exceed ${ProjectFieldLimits.name} characters.`;
	}

	if (!summary) {
		errors.summary = 'A short summary is required.';
	} else if (summary.length > ProjectFieldLimits.summary) {
		errors.summary = `Summary cannot exceed ${ProjectFieldLimits.summary} characters.`;
	}

	if (values.description.length > ProjectFieldLimits.description) {
		errors.description = `Description cannot exceed ${ProjectFieldLimits.description} characters.`;
	}

	if (values.repositoryUrl.trim() && !isValidHttpUrl(values.repositoryUrl.trim())) {
		errors.repositoryUrl = 'Enter a valid HTTP or HTTPS URL.';
	}

	if (values.websiteUrl.trim() && !isValidHttpUrl(values.websiteUrl.trim())) {
		errors.websiteUrl = 'Enter a valid HTTP or HTTPS URL.';
	}

	return errors;
};

export const isProjectFormValid = (errors: ProjectFormErrors): boolean => _.isEmpty(errors);

export const toProjectWriteRequest = (values: ProjectFormValues): ProjectWriteRequest => ({
	name: values.name.trim(),
	summary: values.summary.trim(),
	description: values.description.trim() || null,
	status: values.status,
	isRecruiting: values.isRecruiting,
	repositoryUrl: values.repositoryUrl.trim() || null,
	websiteUrl: values.websiteUrl.trim() || null,
});
