import React from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs, Badge } from '@material-ui/core';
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
		t,
		tabValue,
		handleTabChange,
		setTabFilter,
		setTabButtonFilter,
		userDetail,
		addAlignmentFilter,
		addOrganisationFilter,
		addTeamOkrFilter,
	} = props;

	const getTabText = (tab: Number) => {
		const { alignResult } = props;
		let myOkr = alignResult && alignResult.length > 0 && alignResult.filter((item: any) => item.isMyOkr);
		//==== for Team Okr
		if (tab === 1) {
			myOkr = myOkr && myOkr.length > 0 && myOkr.filter((item: any) => item.teamId > 0);
		}

		const unreadFeedback =
			myOkr &&
			myOkr.length > 0 &&
			myOkr.filter((item: any) => {
				if (item.isUnreadFeedback) {
					return true;
				}

				const krList =
					item.okrViewKeyResults.length > 0 && item.okrViewKeyResults.filter((kr: any) => kr.isUnreadFeedback);
				if (krList && krList.length > 0) {
					return true;
				}
				return false;
			});

		const text = tab === 1 ? 'Team OKRs' : 'All';
		return unreadFeedback && unreadFeedback.length > 0 ? (
			<Badge variant='dot' className='chat-bubble' color='secondary'>
				{text}
			</Badge>
		) : (
			text
		);
	};

	return (
		<Tabs className='okr-tabs' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
			<Tab
				icon={<AllOkrsIcon />}
				label={getTabText(0)}
				onClick={() => {
					addTeamOkrFilter(null);
					addAlignmentFilter([]);
					setTabButtonFilter('okrView');
					setTabFilter('compact');
				}}
				{...a11yProps(0)}
			/>
			{
				<Tab
					icon={<TeamIcon />}
					label={getTabText(1)}
					onClick={() => {
						addTeamOkrFilter(null);
						addAlignmentFilter([]);
						setTabFilter('compact');
					}}
					{...a11yProps(1)}
				/>
			}
			{userDetail.directReports === true && (
				<Tab
					icon={<DirectReportsIcon />}
					label={t('DirectReportsLable')}
					onClick={() => {
						addTeamOkrFilter(null);
						addAlignmentFilter([]);
						addOrganisationFilter([]);
						setTabFilter('compact');
						setTabButtonFilter('directReport');
					}}
					{...a11yProps(2)}
				/>
			)}
		</Tabs>
	);
};
