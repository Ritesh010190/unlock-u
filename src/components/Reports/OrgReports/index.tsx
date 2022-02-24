/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, useRef } from 'react';
import { Box, Typography, Tooltip, Icon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { ReportsTooltipIcon } from '../svg/CommonSvgIcon';

import '../style/orgreport.scss';
import HeatChart from '../Charts/HeatChart';
import ProgressChart from '../Charts/ProgressChart';
import { getLocalStorageItem } from '../../../services/StorageService';
import * as orgReport from './orgData.json';

const OrgReports: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const [orgData, setOrgData] = useState<any>(orgReport);

	useEffect(() => {
		props.getOrgReportsDetails('cycleId=' + cycleId);
	}, []);

	useEffect(() => {
		console.log('TEST', props.orgReport);
		if (props.orgReport !== null) {
			setOrgData(props.orgReport);
		}
	}, [props.orgReport]);

	return (
		<>
			<Box className='reports-head'>
				<Box className='reports-head-left'>
					<Typography variant='h2'>{t('orgReportTitle')}</Typography>
					<Tooltip title={'Test'} arrow>
						<OKRButton icon={<ReportsTooltipIcon />} />
					</Tooltip>
				</Box>
			</Box>
			<Box className='reports-card col-full'>
				<Box className='report-col col-one-third'>
					<Box className='org-radial-report'>
						<Typography variant='h4'>{orgData?.entity?.teamName}</Typography>
						<ProgressChart
							progress={orgData?.entity?.teamProgress}
							memberCount={orgData?.entity?.memberCount}
							okrCount={orgData?.entity?.okrCount}
							krCount={orgData?.entity?.krCount}
							progressColor={'#E3E0AF'}
							t={t}
						/>
					</Box>
				</Box>
				<Box className='report-col col-two-thirds'>
					<HeatChart t={t} heatData={orgData?.entity?.teamProgressHeats} />
				</Box>
			</Box>
		</>
	);
};

export default OrgReports;
