import React from 'react';
import { Button, Tooltip } from '@material-ui/core';

type Color = 'inherit' | 'primary' | 'secondary' | 'default';

interface OKRButtonProps {
	className?: string;
	title?: React.ReactNode | String;
	text?: React.ReactNode | String;
	handleClick?: (event: any) => void;
	disabled?: boolean;
	icon?: React.ReactNode;
	color?: Color;
	percentage?: any;
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, percentage, text, handleClick, disabled, icon, title } = props;

	return (
		<Tooltip title={title || ''} arrow>
			<Button className={className || ''} onClick={handleClick} disabled={disabled || false}>
				<span className='icon'>{icon}</span> <span>{text || ''}</span>
				{!isNaN(percentage) && (
					<span
						className={
							percentage === 0
								? 'percentage notStarted'
								: percentage <= 5
								? 'percentage atRisk'
								: percentage <= 7
								? 'percentage lagging'
								: 'percentage completed'
						}
					>{`${percentage}%`}</span>
				)}
			</Button>
		</Tooltip>
	);
};
