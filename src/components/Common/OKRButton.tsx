import React from 'react';
import { Button, Tooltip } from '@material-ui/core';
import { minTwoDigits } from '../../config/utils';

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
	style?: any;
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, percentage, text, handleClick, disabled, icon, title, style } = props;

	return (
		<Tooltip title={title || ''} arrow>
			<Button className={className || ''} onClick={handleClick} disabled={disabled || false} style={style || {}}>
				<span className='icon'>{icon}</span> {text || ''}
				{percentage && !isNaN(percentage?.teamScore) && (
					<span style={{ background: `#${percentage.progressCode}` }} className='percentage'>
						{minTwoDigits(percentage.teamScore)}%
					</span>
				)}
			</Button>
		</Tooltip>
	);
};
