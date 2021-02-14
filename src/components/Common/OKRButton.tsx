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
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, text, handleClick, disabled, icon, title } = props;

	return (
		<Tooltip title={title || ''} arrow>
			<Button className={className || ''} onClick={handleClick} disabled={disabled || false}>
				<span>{icon}</span> {text || ''}
			</Button>
		</Tooltip>
	);
};
