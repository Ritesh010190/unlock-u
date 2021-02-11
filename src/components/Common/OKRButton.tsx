import React from 'react';
import { Button } from '@material-ui/core';

interface OKRButtonProps {
	className?: string;
	text?: React.ReactNode | String;
	handleClick?: (event: any) => void;
	disabled?: boolean;
	icon?: React.ReactNode;
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, text, handleClick, disabled, icon } = props;

	return (
		<Button className={className || ''} onClick={handleClick} disabled={disabled || false}>
			<span>{icon}</span> {text || ''}
		</Button>
	);
};
