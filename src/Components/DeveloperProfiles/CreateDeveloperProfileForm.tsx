import { useState } from 'react';

import { Button } from '@/Components/ui/Button';
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from '@/Components/ui/Card';
import { Input } from '@/Components/ui/Input';
import { useCreateDeveloperProfileMutation } from '@/hooks/mutations/useCreateDeveloperProfileMutation';
import { CreateDeveloperProfileRequest } from '@/types/DeveloperProfile';

interface FormValues {
	userName: string;
	displayName: string;
	bio: string;
	avatarUrl: string;
	availableHoursPerWeek: string;
	timezone: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

interface APIError {
	status: number;
	code?: string;
	message: string;
}

const initialValues: FormValues = {
	userName: '',
	displayName: '',
	bio: '',
	avatarUrl: '',
	availableHoursPerWeek: '',
	timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
};

export const CreateDeveloperProfileForm = () => {
	const createDeveloperProfileMutation = useCreateDeveloperProfileMutation();

	const [values, setValues] = useState<FormValues>(initialValues);
	const [errors, setErrors] = useState<FormErrors>({});
	const [errorMessage, setErrorMessage] = useState('');

	const handleChange = <K extends keyof FormValues>(
		field: K,
		value: FormValues[K]
	) => {
		setValues((currentValues) => ({
			...currentValues,
			[field]: value,
		}));

		setErrors((currentErrors) => ({
			...currentErrors,
			[field]: undefined,
		}));

		setErrorMessage('');
	};

	const validate = (): boolean => {
		const validationErrors: FormErrors = {};

		const userName = values.userName.trim();
		const displayName = values.displayName.trim();
		const availableHours = values.availableHoursPerWeek;

		if (!userName) {
			validationErrors.userName = 'Username is required.';
		} else if (userName.length < 3 || userName.length > 50) {
			validationErrors.userName
				= 'Username must be between 3 and 50 characters.';
		} else if (!/^[a-zA-Z0-9_-]+$/.test(userName)) {
			validationErrors.userName
				= 'Username can only contain letters, numbers, underscores, and hyphens.';
		}

		if (!displayName) {
			validationErrors.displayName = 'Display name is required.';
		} else if (displayName.length > 100) {
			validationErrors.displayName
				= 'Display name cannot exceed 100 characters.';
		}

		if (values.bio.length > 2000) {
			validationErrors.bio = 'Bio cannot exceed 2000 characters.';
		}

		if (values.avatarUrl.trim()) {
			try {
				const url = new URL(values.avatarUrl.trim());

				if (!['http:', 'https:'].includes(url.protocol)) {
					validationErrors.avatarUrl
						= 'Avatar URL must use HTTP or HTTPS.';
				}
			} catch {
				validationErrors.avatarUrl = 'Enter a valid avatar URL.';
			}
		}

		if (availableHours !== '') {
			const hours = Number(availableHours);

			if (!Number.isInteger(hours) || hours < 0 || hours > 168) {
				validationErrors.availableHoursPerWeek
					= 'Available hours must be between 0 and 168.';
			}
		}

		if (!values.timezone.trim()) {
			validationErrors.timezone = 'Timezone is required.';
		} else {
			try {
				new Intl.DateTimeFormat('en-US', {
					timeZone: values.timezone,
				});
			} catch {
				validationErrors.timezone = 'Enter a valid timezone.';
			}
		}

		setErrors(validationErrors);

		return Object.keys(validationErrors).length === 0;
	};

	const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		setErrorMessage('');

		if (!validate()) {
			return;
		}

		const request: CreateDeveloperProfileRequest = {
			userName: values.userName.trim(),
			displayName: values.displayName.trim(),
			bio: values.bio.trim() || null,
			avatarUrl: values.avatarUrl.trim() || null,
			availableHoursPerWeek:
				values.availableHoursPerWeek === ''
					? null
					: Number(values.availableHoursPerWeek),
			timezone: values.timezone.trim(),
		};

		try {
			await createDeveloperProfileMutation.mutateAsync(request);
		} catch (error) {
			const apiError = error as APIError;

			switch (apiError.code) {
				case 'username_already_taken':
					setErrors((currentErrors) => ({
						...currentErrors,
						userName: 'This username is already taken.',
					}));
					break;

				case 'developer_profile_already_exists':
					setErrorMessage(
						'You already have a developer profile.'
					);
					break;

				default:
					setErrorMessage(
						apiError.message || 'Something went wrong while creating your profile.'
					);
			}
		}
	};

	return (
		<Card className="mx-auto max-w-2xl">
			<CardHeader className="px-6">
				<CardTitle>Create your developer profile</CardTitle>

				<CardDescription>
					Tell the community about yourself, your skills, and your
					availability. Your profile will help other developers find
					you for their projects.
				</CardDescription>
			</CardHeader>

			<CardContent>
				<form onSubmit={handleSubmit} className="space-y-6">
					{/* Username */}
					<div>
						<Input
							id="userName"
							name="userName"
							label="Username"
							placeholder="e.g. leonardo_dev"
							value={values.userName}
							onChange={(event) =>
								handleChange('userName', event.target.value)
							}
							required
							minLength={3}
							maxLength={50}
							error={errors.userName}
						/>

						<p className="mt-2 text-xs text-muted-foreground">
							3–50 characters. Letters, numbers, underscores,
							and hyphens are allowed.
						</p>
					</div>

					<Input
						id="displayName"
						name="displayName"
						label="Display name"
						placeholder="How should other developers know you?"
						value={values.displayName}
						onChange={(event) =>
							handleChange('displayName', event.target.value)
						}
						required
						maxLength={100}
						error={errors.displayName}
					/>

					<div className="space-y-2">
						<label
							htmlFor="bio"
							className="text-sm font-medium leading-none text-foreground"
						>
							About you
						</label>

						<textarea
							id="bio"
							name="bio"
							value={values.bio}
							onChange={(event) =>
								handleChange('bio', event.target.value)
							}
							placeholder="Tell other developers about your experience, interests, and what you enjoy building..."
							maxLength={2000}
							rows={5}
							aria-invalid={!!errors.bio}
							// eslint-disable-next-line max-len
							className={`flex w-full resize-y rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
								errors.bio
									? 'border-destructive focus-visible:ring-destructive'
									: 'border-input'
							}`}
						/>

						<div className="flex items-center justify-between">
							{errors.bio ? (
								<p className="text-xs text-destructive">
									{errors.bio}
								</p>
							) : (
								<p className="text-xs text-muted-foreground">
									Share a little about your development experience.
								</p>
							)}

							<span className="text-xs text-muted-foreground">
								{values.bio.length}/2000
							</span>
						</div>
					</div>

					<Input
						id="avatarUrl"
						name="avatarUrl"
						label="Avatar URL"
						type="url"
						placeholder="https://example.com/avatar.png"
						value={values.avatarUrl}
						onChange={(event) =>
							handleChange('avatarUrl', event.target.value)
						}
						error={errors.avatarUrl}
					/>

					<Input
						id="availableHoursPerWeek"
						name="availableHoursPerWeek"
						label="Available hours per week"
						type="number"
						placeholder="e.g. 10"
						value={values.availableHoursPerWeek}
						onChange={(event) =>
							handleChange(
								'availableHoursPerWeek',
								event.target.value
							)
						}
						min={0}
						max={168}
						error={errors.availableHoursPerWeek}
					/>

					<Input
						id="timezone"
						name="timezone"
						label="Timezone"
						placeholder="e.g. America/New_York"
						value={values.timezone}
						onChange={(event) =>
							handleChange('timezone', event.target.value)
						}
						required
						error={errors.timezone}
					/>

					{errorMessage && (
						<div
							role="alert"
							className="rounded-md border border-destructive/30 bg-destructive/10 p-3 text-sm text-destructive"
						>
							{errorMessage}
						</div>
					)}

					<div className="flex justify-end border-t border-border pt-6">
						<Button
							type="submit"
							disabled={createDeveloperProfileMutation.isPending}
						>
							{createDeveloperProfileMutation.isPending
								? 'Creating profile...'
								: 'Create profile'}
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
};