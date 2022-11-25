import React, { Fragment, useEffect, useState } from 'react';
import { Box, List, ListItem, ListItemText, Typography } from '@material-ui/core';

import { useTranslation } from 'react-i18next';
import { AlignIcon, OrgChartIcon, TeamIcon } from '../../config/svg/CommonSvg';
import { DirectReportsIcon, ObjectiveIcon } from '../../config/svg/MyGoalSvg';
import { HOME } from '../../config/app-url';

export const LeftSubMenu: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	const handleMenuClick = (e: any, tabToOpen: number) => {
		debugger;
		props.currentDashboardTab(tabToOpen);
		if (props.currentRoute !== '/unlock-me') {
			props.switchUser(e, 'user', HOME);
		}
	};

	return (
		<Box className='left-sub-menu-dropdown'>
			<List className='left-sub-menu' disablePadding>
				<ListItem onClick={(e) => handleMenuClick(e, 0)}>
					<ObjectiveIcon />
					<Typography variant='h5'>{t('myOkrsLabel')}</Typography>
				</ListItem>
				<ListItem onClick={(e) => handleMenuClick(e, 1)}>
					<TeamIcon />
					<Typography variant='h5'>{t('TeamOkrsLabel')}</Typography>
				</ListItem>
				<ListItem onClick={(e) => handleMenuClick(e, 2)}>
					<DirectReportsIcon />
					<Typography variant='h5'>{t('DirectReportsLable')}</Typography>
				</ListItem>
				<ListItem>
					<AlignIcon />
					<Typography variant='h5'>{t('alignmentMap')}</Typography>
				</ListItem>
				<ListItem onClick={(e) => handleMenuClick(e, 4)}>
					<OrgChartIcon />
					<Typography variant='h5'>{t('orgChartLabel')}</Typography>
				</ListItem>
			</List>
		</Box>
	);
};
