import React from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs } from '@material-ui/core';
import { AllOkrsIcon, DirectReportsIcon, TeamIcon } from '../../../config/svg/MyGoalSvg';

export const AlignmentMapTabPanel: React.FC<any> = (props: any) => {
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

AlignmentMapTabPanel.propTypes = {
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

export const AlignmentMapTabs: React.FC<any> = (props) => {
	const {
		tabValue,
		handleTabChange,
		tabFilter,
		setTabFilter,
		setTabButtonFilter,
		tabButtonFilter,
		userDetail,
		addAlignmentFilter,
		addOrganisationFilter,
	} = props;
	return (
		<Tabs className='okr-tabs' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
			<Tab
				icon={<AllOkrsIcon />}
				label='All'
				onClick={() => {
					addAlignmentFilter([]);
					setTabButtonFilter('okrView');
					setTabFilter('relaxed');
				}}
				{...a11yProps(0)}
			/>
			{
				<Tab
					icon={<TeamIcon />}
					label='Team OKRs'
					onClick={() => {
						addAlignmentFilter([]);
						setTabFilter('relaxed');
					}}
					{...a11yProps(1)}
				/>
			}
			{userDetail.directReports === true ? (
				<Tab
					icon={<DirectReportsIcon />}
					label='Direct Reports'
					onClick={() => {
						addAlignmentFilter([]);
						addOrganisationFilter([]);
						setTabFilter('relaxed');
					}}
					{...a11yProps(2)}
				/>
			) : (
				<></>
			)}
		</Tabs>
	);
};
