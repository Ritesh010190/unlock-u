import React, { Fragment, useEffect, useState } from 'react';
import { Box, List, ListItem, ListItemText, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { AlignIcon, OrgChartIcon, TeamIcon } from '../../config/svg/CommonSvg';
import { DirectReportsIcon, ObjectiveIcon } from '../../config/svg/MyGoalSvg';

export const LeftSubMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='left-sub-menu-dropdown'>
			<List className='left-sub-menu' disablePadding>
				<ListItem>
					<ObjectiveIcon />
					<Typography variant='h5'>{t('myOkrsLabel')}</Typography>
				</ListItem>
				<ListItem>
					<TeamIcon />
					<Typography variant='h5'>{t('TeamOkrsLabel')}</Typography>
				</ListItem>
				<ListItem>
					<DirectReportsIcon />
					<Typography variant='h5'>{t('DirectReportsLable')}</Typography>
				</ListItem>
				<ListItem>
					<AlignIcon />
					<Typography variant='h5'>{t('alignmentMap')}</Typography>
				</ListItem>
				<ListItem>
					<OrgChartIcon />
					<Typography variant='h5'>{t('orgChartLabel')}</Typography>
				</ListItem>
			</List>
		</Box>
	);
};
