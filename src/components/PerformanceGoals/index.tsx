import React from 'react';
import { Box, Chip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const PerformanceGoals: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		// <Box className='okr-tab-panel'>
		<Box className='okr-listing-head pad-container'>
			<Box className='okr-listing-head-left'>
				<Typography className='sort-obj-title' variant='h2'>
					{t('goalsLabel')}
				</Typography>
				<Chip className='default-gray-chip' label={t('defaultLabel')} />
			</Box>
			<Box className='okr-listing-head-left'></Box>
		</Box>
		// </Box>
	);
};
