import React from 'react';
import { Button } from '@material-ui/core';

interface OKRButtonProps {
	className?: string;
	text?: String;
	handleClick?: (event: any) => void;
	disabled?: boolean;
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, text, handleClick, disabled } = props;

	return (
		<Button className={className || ''} onClick={handleClick} disabled={disabled || false}>
			{text || ''}
		</Button>
	);
};
