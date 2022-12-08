import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs, Badge } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CheckInsIcon } from '../../config/svg/MyGoalSvg';
import { AlertInfoIcon } from '../../config/svg/CommonSvg';

export const EngagementTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;
	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`engagement-tabpanel-${index}`}
			aria-labelledby={`engagement-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

EngagementTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `engagement-tab-${index}`,
		'aria-controls': `engagement-tabpanel-${index}`,
	};
}

export const EngagementTabs: React.FC<any> = (props) => {
	const { tabSelected = 0, handleTabChange } = props;
	const { t } = useTranslation();
	return (
		<Tabs className='okr-tabs' value={tabSelected} onChange={handleTabChange} aria-label='Engagement Tabs'>
			{/* <Tab value={0} label={t('requestOnetoOne')} {...a11yProps(0)} /> */}
			<Tab
				icon={<CheckInsIcon />}
				label={
					<>
						<Badge
							className='badge-icon'
							overlap='rectangular'
							badgeContent={props.checkInResult?.isAlert && <AlertInfoIcon />}
						>
							{t('feedbackLabel')}
						</Badge>
					</>
				}
				value={1}
				// label={t('feedbackLabel')}
				{...a11yProps(1)}
			/>
			<Tab value={2} label={t('checkInsLabel')} {...a11yProps(2)} />
		</Tabs>
	);
};
