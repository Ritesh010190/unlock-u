import React, { Fragment, useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@material-ui/core';
import { AllOkrsIcon, TeamIcon } from '../../../../config/svg/MyGoalSvg';

const OkrTabPanel: React.FC<any> = (props) => {
	const { children, value, index, ...other } = props;

	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`notification-tabpanel-${index}`}
			aria-labelledby={`notification-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={3}>{children}</Box>}
		</Box>
	);
};

OkrTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: any) {
	return {
		id: `okr-tab-${index}`,
		'aria-controls': `okr-tabpanel-${index}`,
	};
}

export const OkrListingTabs: React.FC<any> = (props) => {
	const [tabValue, setTabValue] = useState<Number>(0);
	const handleTabChange = (event: any, newValue: Number) => {
		setTabValue(newValue);
	};
	return (
		<Fragment>
			<Tabs className='okr-lists-tabs' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
				<Tab icon={<AllOkrsIcon />} label='All' />
				<Tab icon={<TeamIcon />} label='Team OKRs' />
			</Tabs>
			<OkrTabPanel value={tabValue} index={0}>
				test 1
			</OkrTabPanel>
			<OkrTabPanel value={tabValue} index={0}>
				test 2
			</OkrTabPanel>
		</Fragment>
	);
};
