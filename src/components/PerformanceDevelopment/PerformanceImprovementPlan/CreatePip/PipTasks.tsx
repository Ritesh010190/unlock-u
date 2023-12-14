import React, { useState, useEffect, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';

export const PerformanceImprovementPlan = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='pip-tasks-area'>
			<Typography>
				Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet blandit leo
				lobortis eget. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse malesuada lacus ex, sit amet
				blandit leo lobortis eget.
			</Typography>
		</Box>
	);
};
