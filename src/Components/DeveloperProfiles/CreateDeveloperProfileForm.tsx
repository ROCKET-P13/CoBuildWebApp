import { Select } from '@ui/Select';
import _ from 'lodash';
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
import { createDeveloperProfileStore } from '@/stores/createDeveloperProfileStore';
import { CreateDeveloperProfileRequest } from '@/types/DeveloperProfile';

interface FormValues {
	userName: string;
	displayName: string;
	bio: string;
	avatarUrl: string;
	availableHoursPerWeek: string;
	timezone: string;
}

interface APIError {
	status: number;
	code?: string;
	message: string;
}

const supportedTimezones: string[] = [
	'UTC',
	...Intl.supportedValuesOf('timeZone'),
];

export const CreateDeveloperProfileForm = () => {
	const createDeveloperProfileMutation = useCreateDeveloperProfileMutation();

	const { developerProfile, updateData: updateCreateDeveloperProfileData, validate: validateModal, validationErrors } = createDeveloperProfileStore();
	const [errorMessage, setErrorMessage] = useState('');

	const handleChange = <K extends keyof FormValues>(
		field: K,
		value: FormValues[K]
	) => {
		updateCreateDeveloperProfileData({ [field]: value });

		setErrorMessage('');
	};

	const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
		event.preventDefault();

		setErrorMessage('');

		if (!validateModal()) {
			return;
		}

		const request: CreateDeveloperProfileRequest = {
			userName: developerProfile.userName.trim(),
			displayName: developerProfile.displayName.trim(),
			bio: developerProfile.bio.trim() || null,
			avatarUrl: developerProfile.avatarUrl.trim() || null,
			availableHoursPerWeek:
				developerProfile.availableHoursPerWeek === ''
					? null
					: Number(developerProfile.availableHoursPerWeek),
			timezone: developerProfile.timezone.trim(),
		};

		try {
			await createDeveloperProfileMutation.mutateAsync(request);
		} catch (error) {
			const apiError = error as APIError;
			switch (apiError.code) {
				case 'username_already_taken':
					setErrorMessage(
						'That username is already taken. Please choose another.'
					);
					break;

				case 'developer_profile_already_exists':
					setErrorMessage(
						'You already have a developer profile.'
					);
					break;

				default:
					setErrorMessage(
						apiError.message
				|| 'Something went wrong while creating your profile.'
					);
					break;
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
					<div>
						<Input
							id="userName"
							name="userName"
							label="Username"
							value={developerProfile.userName}
							onChange={(event) =>
								handleChange('userName', event.target.value)
							}
							required
							minLength={3}
							maxLength={50}
							error={validationErrors.userName}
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
						value={developerProfile.displayName}
						onChange={(event) =>
							handleChange('displayName', event.target.value)
						}
						required
						maxLength={100}
						error={validationErrors.displayName}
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
							value={developerProfile.bio}
							onChange={(event) =>
								handleChange('bio', event.target.value)
							}
							placeholder="Tell other developers about your experience, interests, and what you enjoy building..."
							maxLength={2000}
							rows={5}
							aria-invalid={!!validationErrors.bio}
							// eslint-disable-next-line max-len
							className={`flex w-full resize-y rounded-md border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
								validationErrors.bio
									? 'border-destructive focus-visible:ring-destructive'
									: 'border-input'
							}`}
						/>

						<div className="flex items-center justify-between">
							{validationErrors.bio ? (
								<p className="text-xs text-destructive">
									{validationErrors.bio}
								</p>
							) : (
								<p className="text-xs text-muted-foreground">
									Share a little about your development experience.
								</p>
							)}

							<span className="text-xs text-muted-foreground">
								{developerProfile.bio.length}/2000
							</span>
						</div>
					</div>

					<Input
						id="avatarUrl"
						name="avatarUrl"
						label="Avatar URL"
						type="url"
						placeholder="https://example.com/avatar.png"
						value={developerProfile.avatarUrl}
						onChange={(event) =>
							handleChange('avatarUrl', event.target.value)
						}
						error={validationErrors.avatarUrl}
					/>

					<Input
						id="availableHoursPerWeek"
						name="availableHoursPerWeek"
						label="Available hours per week"
						type="number"
						placeholder="e.g. 10"
						value={developerProfile.availableHoursPerWeek}
						onChange={(event) =>
							handleChange(
								'availableHoursPerWeek',
								event.target.value
							)
						}
						min={0}
						max={168}
						error={validationErrors.availableHoursPerWeek}
					/>

					<Select
						value={developerProfile.timezone}
						onChange={(value) =>
							handleChange('timezone', value)
						}
					>
						<Select.Trigger label='Timezone' placeholder='Select a timezone' required />
						<Select.Content maxHeight={80}>
							{
								_.map(supportedTimezones, (timezone) => (
									<Select.Item key={timezone} value={timezone}>
										{timezone}
									</Select.Item>
								))
							}
						</Select.Content>
						{validationErrors.timezone && (
							<p className="mt-2 text-xs text-destructive">
								{validationErrors.timezone}
							</p>
						)}
					</Select>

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