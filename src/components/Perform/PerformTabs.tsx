import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs, Badge } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AlertInfoIcon } from '../../config/svg/CommonSvg';
import { useSelector } from 'react-redux';

export const PerformTabPanel: React.FC<any> = (props: any) => {
	const { children, value, index, ...other } = props;
	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`perform-tabpanel-${index}`}
			aria-labelledby={value === index ? `perform-tab-${index}` : undefined}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

PerformTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `perform-tab-${index}`,
		'aria-controls': `perform-tabpanel-${index}`,
	};
}

export const PerformTabs: React.FC<any> = (props) => {
	const { tabSelected = 0, handleTabChange } = props;
	const { t } = useTranslation();
	const { checkInData } = useSelector((state: any) => state.okrReducer);
	const { performanceAlert } = useSelector((state: any) => state.performReducer);

	return (
		<Tabs className='okr-tabs' value={tabSelected} onChange={handleTabChange} aria-label='perform Tabs'>
			<Tab
				value={0}
				label={
					<>
						{performanceAlert && performanceAlert.isSelfAssessmentAlert && tabSelected !== 0 ? (
							<>
								<Badge className='badge-icon' overlap='rectangular' badgeContent={<AlertInfoIcon />}>
									{t('myAssessment')}
								</Badge>
							</>
						) : (
							t('myAssessment')
						)}
					</>
				}
				{...a11yProps(0)}
			/>
			{props.userDetail?.directReports && (
				<Tab
					label={
						<>
							{performanceAlert && performanceAlert.isManagerAssessmentAlert && tabSelected !== 1 ? (
								<>
									<Badge className='badge-icon' overlap='rectangular' badgeContent={<AlertInfoIcon />}>
										{t('myTeamsAssessment')}
									</Badge>
								</>
							) : (
								t('myTeamsAssessment')
							)}
						</>
					}
					value={1}
					{...a11yProps(1)}
				/>
			)}
			<Tab
				label={
					<>
						<span dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></span>
					</>
				}
				value={2}
				{...a11yProps(2)}
			/>
		</Tabs>
	);
};
