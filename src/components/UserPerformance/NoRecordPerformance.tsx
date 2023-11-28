import { Box } from '@material-ui/core';
import React from 'react';

export const NoRecordPerformance: React.FC<any> = (props: any) => {
	const { message } = props;

	return <Box>{message}</Box>;
};
