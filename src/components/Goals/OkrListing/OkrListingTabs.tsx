import React from 'react';
import PropTypes from 'prop-types';
import { Badge, Box, Tab, Tabs, Tooltip } from '@material-ui/core';
import { ObjectiveIcon, TeamIcon, DirectReportsIcon, CheckInsIcon } from '../../../config/svg/MyGoalSvg';
import { CheckinInfoIcon, InfoIcon, OrgChartIcon } from '../../../config/svg/CommonSvg';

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
	const { t, tabValue, handleTabChange, userDetail, isTeamTabVisible, okrType } = props;
	return (
		<Tabs className='okr-tabs' value={tabValue} onChange={handleTabChange} aria-label='OKR Tabs'>
			<Tab className='my-okr-tab' icon={<ObjectiveIcon />} label={t('AllTabLabel')} value={0} {...a11yProps(0)} />
			{isTeamTabVisible === true && (
				<Tab disabled={okrType === 1} icon={<TeamIcon />} value={1} label={t('TeamOkrsLabel')} {...a11yProps(1)} />
			)}
			{userDetail.directReports === true || props.isFutureCycle != true && (
				<Tab
					disabled={okrType === 1}
					icon={<DirectReportsIcon />}
					label={t('DirectReportsLable')}
					value={2}
					{...a11yProps(2)}
				/>
			)}
			{props.isFutureCycle != true && (
			<Tab
				icon={<CheckInsIcon />}
				label={
					<>
						<Badge
							className='badge-icon'
							overlap='rectangular'
							badgeContent={props.checkInResult?.isAlert && <CheckinInfoIcon />}
						>
							{t('checkInsLabel')}
						</Badge>
					</>
				}
				value={3}
				className='check-ins-tab'
				{...a11yProps(3)}
			/>
			)}
			{props.isFutureCycle != true && (
			<Tab
				className='btn-circle-white'
				label={
					<Tooltip title={t('orgChartLabel')} arrow>
						<span>
							<OrgChartIcon />
						</span>
					</Tooltip>
				}
				value={4}
				{...a11yProps(4)}
			/>
			)}
		</Tabs>
		
	);
};
