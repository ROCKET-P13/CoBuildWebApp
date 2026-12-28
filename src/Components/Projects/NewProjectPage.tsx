import { Link, useCanGoBack, useNavigate, useRouter } from '@tanstack/react-router';
import { Card, CardContent } from '@ui/Card';
import { ArrowLeft } from 'lucide-react';

import { Routes } from '@/Common/routes';

import { ProjectEditorForm } from './ProjectEditorForm';

export const NewProjectPage = () => {
	const navigate = useNavigate();
	const router = useRouter();
	const canGoBack = useCanGoBack();

	const handleCancel = () => {
		if (canGoBack) {
			router.history.back();
			return;
		}

		navigate({ to: Routes.MY_PROJECTS });
	};

	return (
		<div className="mx-auto max-w-3xl space-y-6">
			<Link
				to={Routes.MY_PROJECTS}
				className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
			>
				<ArrowLeft className="h-4 w-4" />
				Back to my projects
			</Link>

			<div className="space-y-2">
				<h1 className="text-2xl font-bold tracking-tight">Start a new project</h1>

				<p className="text-muted-foreground">
					Share what you want to build. A clear summary helps the right people find you.
				</p>
			</div>

			<Card className="hover:shadow-sm">
				<CardContent className="pt-6">
					<ProjectEditorForm
						onCancel={handleCancel}
						onSaved={(project) => navigate({
							to: Routes.PROJECT_DETAILS,
							params: { projectId: project.id },
							replace: true,
						})}
					/>
				</CardContent>
			</Card>
		</div>
	);
};
