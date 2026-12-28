import { SVGProps, useId } from 'react';

import { mergeTailwindClasses } from '@/utils/mergeTailwindClasses';

interface LogoMarkProps extends SVGProps<SVGSVGElement> {
	size?: number;
}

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
	markSize?: number;
	className?: string;
}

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