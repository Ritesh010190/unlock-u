import React from 'react';
import { Box, Chip, List, ListItem, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';

export const OkrStatus: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<Box className='okr-progress-status'>
			<Typography variant='h6'>{t('keyResultStatus')}</Typography>
			<List disablePadding>
				<ListItem>
					<Typography variant='h5'>4</Typography>
					<Chip className='chip-text on-track' label={t('InsightsCategoriesOnTrack')} />
				</ListItem>
				<ListItem>
					<Typography variant='h5'>2</Typography>
					<Chip className='chip-text at-risk' label={t('InsightsCategoriesAtRisk')} />
				</ListItem>
				<ListItem>
					<Typography variant='h5'>2</Typography>
					<Chip className='chip-text lagging' label={t('InsightsCategoriesLagging')} />
				</ListItem>
				<ListItem>
					<Typography variant='h5'>2</Typography>
					<Chip className='chip-text not-started' label={t('MyGoalPdfNotStarted')} />
				</ListItem>
			</List>
		</Box>
	);
};
