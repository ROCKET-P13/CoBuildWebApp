import { time } from 'node:console';
import { availableMemory } from 'node:process';

import _ from 'lodash';
import { create } from 'zustand';

interface CreateDeveloperProfileFormValues {
	userName: string;
	displayName: string;
	bio: string;
	avatarUrl: string;
	availableHoursPerWeek: string;
	timezone: string;
}

type FormErrors = Partial<Record<keyof CreateDeveloperProfileFormValues, string>>;

interface CreateDeveloperProfileStore {
	isModalOpen: boolean;
	developerProfile: CreateDeveloperProfileFormValues,
	openModal: () => void;
	closeModal: () => void;
	clearModal: () => void;
	updateData: (data: Partial<CreateDeveloperProfileFormValues>) => void;
	validate: () => boolean;
	validationErrors: FormErrors;
}

const initialFormValues: CreateDeveloperProfileFormValues = {
	userName: '',
	displayName: '',
	bio: '',
	avatarUrl: '',
	availableHoursPerWeek: '',
	timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};

export const createDeveloperProfileStore = create<CreateDeveloperProfileStore>((set, get) => ({
	isModalOpen: false,
	developerProfile: initialFormValues,
	validationErrors: {},
	openModal: () => set({ isModalOpen: true }),
	closeModal: () => set({ isModalOpen: false }),
	clearModal: () => set({ developerProfile: initialFormValues }),
	updateData: (data) => {
		set((state) => ({
			developerProfile: {
				...state.developerProfile,
				...data,
			},
			validationErrors: {},
		}));
	},
	validate: () => {
		const developerProfile = get().developerProfile;
		const userName = developerProfile.userName.trim();
		const displayName = developerProfile.displayName.trim();
		const timeZone = developerProfile.timezone.trim();

		const validationErrors: FormErrors = {};

		if (!userName) {
			validationErrors.userName = 'Username is required';
		}

		if (userName && (userName.length < 3 || userName.length > 50)) {
			validationErrors.userName = 'Username must be between 3 and 50 characters';
		}

		if (userName && !/^[a-zA-Z0-9_-]+$/.test(userName)) {
			validationErrors.userName = 'Username can only contain letters, numbers, underscores and hyphens';
		}

		if (!displayName) {
			validationErrors.displayName = 'Display name is required';
		}

		if (displayName && displayName.length > 100) {
			validationErrors.displayName = 'Display name cannot exceed 100 characters';
		}

		if (developerProfile.bio.length > 2000) {
			validationErrors.bio = 'Bio cannot exceed 2000 characters.';
		}

		if (developerProfile.avatarUrl.trim()) {
			try {
				const url = new URL(developerProfile.avatarUrl.trim());

				if (!['http:', 'https:'].includes(url.protocol)) {
					validationErrors.avatarUrl
						= 'Avatar URL must use HTTP or HTTPS.';
				}
			} catch {
				validationErrors.avatarUrl = 'Enter a valid avatar URL.';
			}
		}

		if (developerProfile.availableHoursPerWeek !== '') {
			const hours = parseInt(developerProfile.availableHoursPerWeek);

			if (_.isNaN(hours) || hours > 168) {
				validationErrors.availableHoursPerWeek = 'Available hours must be between 0 and 168.';
			}
		}

		if (!timeZone) {
			validationErrors.timezone = 'Timezone is required.';
		}

		if (timeZone) {
			try {
				new Intl.DateTimeFormat('en-US', { timeZone });
			} catch {
				validationErrors.timezone = 'Enter a valid timezone.';
			}
		}

		console.log({ validationErrors });

		set({ validationErrors });

		return _.isEmpty(validationErrors);
	},
}));