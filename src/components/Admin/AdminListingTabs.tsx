import React from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@material-ui/core';
import { AllOkrsIcon } from '../../config/svg/MyGoalSvg';
import { useTranslation } from 'react-i18next';
import { OrgIcon, PermissionIcon, UserIcon } from './CommonComponent/CommonSvgIcon';

export const AdminTabPanel: React.FC<any> = (props: any) => {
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

AdminTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `admin-tab-${index}`,
		'aria-controls': `admin-tabpanel-${index}`,
	};
}

export const AdminListingTabs: React.FC<any> = (props) => {
	const { handleTabChange = {}, tabSelected = 0 } = props;
	const { t } = useTranslation();
	return (
		<Tabs className='admin-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Admin Tabs'>
			<Tab disabled={tabSelected === 0} icon={<UserIcon />} label={t('manageUsers')} value={0} {...a11yProps(0)} />
			<Tab
				disabled={tabSelected === 1}
				icon={<PermissionIcon />}
				label={t('role&Permission')}
				value={1}
				{...a11yProps(1)}
			/>
			<Tab disabled={tabSelected === 2} icon={<OrgIcon />} label={t('organizations')} value={2} {...a11yProps(2)} />
		</Tabs>
	);
};
