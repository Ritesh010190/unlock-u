import React from 'react';
import { Button } from '@material-ui/core';

type Color = 'inherit' | 'primary' | 'secondary' | 'default';

interface OKRButtonProps {
	className?: string;
	text?: React.ReactNode | String;
	handleClick?: (event: any) => void;
	disabled?: boolean;
	icon?: React.ReactNode;
	color?: Color;
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, text, handleClick, disabled, icon, color } = props;

	return (
		<Button className={className || ''} color={color} onClick={handleClick} disabled={disabled || false}>
			{icon} {text || ''}
		</Button>
	);
};
