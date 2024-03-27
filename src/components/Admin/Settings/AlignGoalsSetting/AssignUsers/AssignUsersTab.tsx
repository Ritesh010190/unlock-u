import React from 'react';
import PropTypes from 'prop-types';
import { Box, FormControlLabel, Switch, Tab, Tabs } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DummyIcon } from '../../../../../config/svg/CommonSvgIcon';

export const AssignUsersTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`assign-user-${index}`}
			aria-labelledby={`assign-user-${index}`}
			{...other}
		>
			{value === index && <Box>{children}</Box>}
		</Box>
	);
};

AssignUsersTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `assign-user-tabpanel-${index}`,
		'aria-controls': `assign-user-tabpanel-${index}`,
	};
}

export const AssignUsersTab: React.FC<any> = (props) => {
	const { handleAssignUsersTabChange = {}, selectedAssignUsersTab = 0 } = props;
	const { t } = useTranslation();
	return (
		<>
			<Tabs
				className='okr-tab-button okr-tab-white-button'
				value={selectedAssignUsersTab}
				onChange={handleAssignUsersTabChange}
				aria-label='Assign user tabs'
			>
				<Tab icon={<DummyIcon />} label={t('byName')} value={0} {...a11yProps(0)} />
				{/* <Tab icon={<DummyIcon />} label={t('byGoalForm')} value={1} {...a11yProps(1)} /> */}
				<Tab icon={<DummyIcon />} label={t('byDateOfJoining')} value={2} {...a11yProps(2)} />
			</Tabs>
			<Box className='so-setting-switch switch-button'>
				<FormControlLabel
					control={<Switch name='isAllEmployees' />}
					label={t('assignAllEmployees')}
					labelPlacement='end'
					className='toggle-label'
				/>
			</Box>
		</>
	);
};
