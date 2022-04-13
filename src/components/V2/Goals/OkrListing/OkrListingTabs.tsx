import React from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@material-ui/core';
import { AllOkrsIcon, TeamIcon, DirectReportsIcon } from '../../../../config/svg/MyGoalSvg';
import { OrgChartIcon } from '../../../../config/svg/CommonSvg';
import { checkPermission } from '../../../../config/rolePermission';
import { viewOrganizationManagementPage } from '../../../Admin/AdminConstant';

export const OkrTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`notification-tabpanel-${index}`}
			aria-labelledby={`notification-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

OkrTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `okr-tab-${index}`,
		'aria-controls': `okr-tabpanel-${index}`,
	};
}

export const OkrListingTabs: React.FC<any> = (props) => {
	const { t, tabValue, handleTabChange, userDetail, isTeamTabVisible, okrType, getPermissionResult } = props;
	return (
		<Tabs className='okr-tabs' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
			<Tab icon={<AllOkrsIcon />} label={t('AllTabLabel')} value={0} {...a11yProps(0)} />
			{isTeamTabVisible === true && (
				<Tab disabled={okrType === 1} icon={<TeamIcon />} value={1} label={t('TeamOkrsLabel')} {...a11yProps(1)} />
			)}
			{userDetail.directReports === true && (
				<Tab
					disabled={okrType === 1}
					icon={<DirectReportsIcon />}
					label={t('DirectReportsLable')}
					value={2}
					{...a11yProps(2)}
				/>
			)}
			{checkPermission(getPermissionResult?.employeePermissions, viewOrganizationManagementPage) ? (
				<Tab className='org-chart-tab' icon={<OrgChartIcon />} value={3} {...a11yProps(0)} />
			) : (
				<></>
			)}
		</Tabs>
	);
};
