import React from 'react';
import { Typography } from '@material-ui/core';

export const ChatTile = (props) => {
	const { nodeWidth, nodeHeight, record } = props;

	return (
		<foreignObject width={nodeWidth} height={nodeHeight}>
			<Typography>{record?.teamName}</Typography>
			<Typography>{record?.id}</Typography>
		</foreignObject>
	);
};
