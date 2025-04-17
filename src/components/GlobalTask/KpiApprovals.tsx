import React, { Fragment, useState, useEffect, useRef } from 'react';
import { Box, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { TaskHeaderTabs, TaskTabPanel } from './TaskHeaderTabs';

export const KpiApprovals: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Fragment>
			<Box className='kpi-approvals-head'>
				<Box className='kpi-approvals-left'>
					<Typography variant='h2'>{t('approvalsLabel')}</Typography>
				</Box>
				<Box className='kpi-approvals-right'></Box>
			</Box>
			<Box className='kpi-approvals-body'>
				<Box className='kpi-approvals-list-head'>
					<Typography variant='h3'>{t('noDataAvailable')}</Typography>
				</Box>
				<Box className='kpi-approvals-list-content'>
					<Box className='kpi-approvals-list'></Box>
				</Box>
			</Box>
		</Fragment>
	);
};
