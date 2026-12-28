import { SVGProps, useId } from 'react';

import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

interface LogoMarkProps extends SVGProps<SVGSVGElement> {
	size?: number;
}

/**
 * The "Overlap" mark: two blocks sharing one space.
 * Primary + brand accent come from theme tokens; the overlap uses currentColor,
 * so it follows the surrounding text color (ink in light mode, paper in dark).
 */
export const LogoMark = ({ size = 28, className = '', ...props }: LogoMarkProps) => {
	const clipId = useId();

	return (
		<svg
			viewBox="0 0 64 64"
			width={size}
			height={size}
			aria-hidden
			className={mergeTailwindClasses('shrink-0', className)}
			{...props}
		>
			<defs>
				<clipPath id={clipId}>
					<rect x="6" y="6" width="34" height="34" rx="9" />
				</clipPath>
			</defs>
			<rect x="6" y="6" width="34" height="34" rx="9" className="fill-primary" />
			<rect x="24" y="24" width="34" height="34" rx="9" className="fill-brand-accent" />
			<rect x="24" y="24" width="34" height="34" rx="9" fill="currentColor" clipPath={`url(#${clipId})`} />
		</svg>
	);
};

interface LogoProps {
	/** Mark size in px; the wordmark scales with the text size set via `className`. */
	markSize?: number;
	className?: string;
}

/** Mark + "CoBuild" wordmark ("Co" light, "Build" heavy) in the display face. */
export const Logo = ({ markSize = 28, className = '' }: LogoProps) => {
	return (
		<span
			className={mergeTailwindClasses(
				'inline-flex items-center gap-2 font-display text-xl leading-none tracking-tight',
				className
			)}
		>
			<LogoMark size={markSize} />
			<span>
				<span className="font-normal">Co</span>
				<span className="font-extrabold">Build</span>
			</span>
		</span>
	);
};
