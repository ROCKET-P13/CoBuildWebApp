import { Button } from '@ui/Button';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface ProjectsPaginationProps {
	page: number;
	totalPages: number;
	totalCount: number;
	onPageChange: (page: number) => void;
}

export const ProjectsPagination = (
	{
		page,
		totalPages,
		totalCount,
		onPageChange,
	}: ProjectsPaginationProps
) => {
	if (totalPages <= 1) {
		return null;
	}

	return (
		<div className="flex items-center justify-between gap-4 border-t border-border pt-4">
			<p className="text-sm text-muted-foreground">
				Page {page} of {totalPages} · {totalCount} projects
			</p>

			<div className="flex gap-2">
				<Button
					variant="outline"
					size="sm"
					disabled={page <= 1}
					onClick={() => onPageChange(page - 1)}
					aria-label="Previous page"
				>
					<ChevronLeft className="h-4 w-4" />
					Previous
				</Button>

				<Button
					variant="outline"
					size="sm"
					disabled={page >= totalPages}
					onClick={() => onPageChange(page + 1)}
					aria-label="Next page"
				>
					Next
					<ChevronRight className="h-4 w-4" />
				</Button>
			</div>
		</div>
	);
};
