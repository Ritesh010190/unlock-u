import React from 'react';
import { NativeTooltip } from '../utils/NativeMui';
import { minTwoDigits } from '../../../config/utils';

type Color = 'inherit' | 'primary' | 'secondary' | 'default';

interface GoalsButtonProps {
	className?: string;
	title?: React.ReactNode | String;
	text?: React.ReactNode | String;
	handleClick?: (event: any) => void;
	disabled?: boolean;
	icon?: React.ReactNode;
	color?: Color;
	percentage?: any;
	style?: any;
	handleOver?: (event: any) => void;
	handleLeave?: (event: any) => void;
	tooltipClassName?: string;
	buttonType?: any;
	id?: string;
	tooltipPlacement?: any;
	disableRipple?: boolean;
	wrapClassName?: string;
	openTooltip?: boolean;
}

export const GoalsButton: React.FC<GoalsButtonProps> = (props) => {
	const {
		className,
		percentage,
		text,
		handleClick,
		disabled,
		icon,
		title,
		style,
		handleOver,
		handleLeave,
		tooltipClassName,
		buttonType,
		id,
		tooltipPlacement,
		wrapClassName,
		openTooltip = false,
	} = props;

	const buttonElement = (
		<button
			className={`MuiButtonBase-root MuiButton-root MuiButton-text inline-flex items-center justify-center relative box-border bg-transparent cursor-pointer outline-none border-0 m-0 select-none align-middle appearance-none no-underline ${className || ''} ${
				disabled ? 'Mui-disabled pointer-events-none opacity-50' : ''
			}`}
			onClick={disabled ? undefined : handleClick}
			disabled={disabled || false}
			style={style || {}}
			onMouseOver={handleOver}
			onMouseLeave={handleLeave}
			id={id || ''}
			type='button'
			aria-label='button'
		>
			<span className='MuiButton-label w-full flex items-center justify-center'>
				<span className='icon'>{icon}</span> {text || ''}
				{percentage && !isNaN(percentage?.teamScore) && (
					<span style={{ background: `#${percentage.progressCode}` }} className='percentage'>
						{minTwoDigits(percentage.teamScore)}%
					</span>
				)}
			</span>
		</button>
	);

	const getChildren = () => {
		if (buttonType === 'createOkr' || buttonType === 'disableButtonTooltip') {
			return <span className={wrapClassName || ''}>{buttonElement}</span>;
		}
		if (buttonType === 'hasBadge') {
			return (
				<span className='MuiBadge-root dot-bubble' style={{ position: 'relative', display: 'inline-flex' }}>
					{buttonElement}
					<span
						className='MuiBadge-dot MuiBadge-anchorOriginTopRightCircular'
						style={{
							position: 'absolute',
							top: 0,
							right: 0,
							width: 6,
							height: 6,
							borderRadius: '50%',
							backgroundColor: '#f50057',
						}}
					/>
				</span>
			);
		}
		return buttonElement;
	};

	return (
		<NativeTooltip title={title || ''} arrow classes={{ popper: tooltipClassName || '' }} placement={tooltipPlacement}>
			{getChildren()}
		</NativeTooltip>
	);
};

// Re-export with original name for drop-in replacement
export { GoalsButton as OKRButton };
