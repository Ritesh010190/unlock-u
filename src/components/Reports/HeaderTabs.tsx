import React from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { ReportsIcon, TeamReportsIcon, OrgReportsIcon } from './svg/CommonSvgIcon';

export const ReportTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`admin-tab-${index}`}
			aria-labelledby={`admin-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

ReportTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `report-tabpanel-${index}`,
		'aria-controls': `admin-tabpanel-${index}`,
	};
}

export const HeaderTabs: React.FC<any> = (props) => {
	const { handleTabChange = {}, tabSelected = 0 } = props;
	const { t } = useTranslation();
	return (
		<Tabs className='admin-tabs report-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Report Tabs'>
			<Tab icon={<ReportsIcon />} label={t('myReportsLabel')} value={0} {...a11yProps(0)} />
			<Tab icon={<TeamReportsIcon />} label={t('teamReportsLabel')} value={1} {...a11yProps(1)} />
			<Tab icon={<OrgReportsIcon />} label={t('orgReportLabel')} value={2} {...a11yProps(2)} />
		</Tabs>
	);
};
