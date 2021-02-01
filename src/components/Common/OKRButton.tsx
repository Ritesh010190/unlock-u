import React from 'react';
import { Button } from '@material-ui/core';

interface OKRButtonProps {
	className?: string;
	text?: String;
	handleClick?: (event: any) => void;
}

export const OKRButton: React.FC<OKRButtonProps> = (props) => {
	const { className, text, handleClick } = props;

	return (
		<Button className={className || ''} onClick={handleClick}>
			{text || ''}
		</Button>
	);
};
