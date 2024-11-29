import React, { useState } from 'react';
import PropTypes from 'prop-types';
import { Box, Tab, Tabs, Badge } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { FinalRatingIcon2, PerformanceAssessmentIcon } from '../../config/svg/CommonSvgIcon';
import { ReviewGoalListing } from './ReviewGoalListing';
import { TeamReviewFinalRating } from './TeamReviewFinalRating';
import { TeamReviewTrainings } from './TeamReviewTrainings';
import { TeamReviewTrainingsSearch } from './TeamReviewTrainingsSearch';

export const TeamFinalRatingTabPanel: React.FC<any> = (props: any) => {
	const { children, teamReviewUserListResponse, value, index, ...other } = props;
	return (
		<Box
			role='tabpanel'
			hidden={value !== index}
			id={`team-final-rating-tabpanel-${index}`}
			aria-labelledby={`team-final-rating-tab-${index}`}
			{...other}
		>
			{value === index && <Box p={0}>{children}</Box>}
		</Box>
	);
};

TeamFinalRatingTabPanel.propTypes = {
	children: PropTypes.node,
	index: PropTypes.any.isRequired,
	value: PropTypes.any.isRequired,
};

function a11yProps(index: number) {
	return {
		id: `team-final-rating-tab-${index}`,
		'aria-controls': `team-final-rating-tabpanel-${index}`,
	};
}

export const TeamFinalRatingTabs: React.FC<any> = (props) => {
	const { drUserData, fromTeamDetails, isDrSelfReviewData, users, performanceGoalsList, setPerformanceGoalsList } =
		props;
	const { t } = useTranslation();
	const [tabSelected, setTabSelected] = useState<Number>(0);
	const [addMoreClicked, setAddMoreClicked] = useState<Boolean>(false);
	const [trainingDataFinal, setTrainingDataFinal] = useState<any>([]);

	const handleTabChange = (event: any, newValue: Number) => {
		setTabSelected(newValue);
	};
	const handleNext = () => {
		setTabSelected(1);
	};
	const handleAddMoreTraining = () => {
		setAddMoreClicked(true);
	};
	const handleAddMoreTrainingCancel = () => {
		setAddMoreClicked(false);
	};
	const selectCourses = (data: any) => {
		const keys = Object.keys(data);
		const trainingData = keys.map((item) => data[item]);
		setTrainingDataFinal([...trainingDataFinal, ...trainingData]);
		setAddMoreClicked(false);
	};

	return (
		<Box className='user-tabpanel-inner'>
			<Box className='user-tabpanel-head'>
				<Box className='user-tabpanel-head-left'>
					<Tabs
						className='okr-tab-button'
						value={tabSelected}
						onChange={handleTabChange}
						aria-label='Team Final Review and Rating'
					>
						<Tab icon={<PerformanceAssessmentIcon />} label={t('reviewLabel')} value={0} {...a11yProps(0)} />
						<Tab
							icon={<FinalRatingIcon2 />}
							label={t('finalRatingRecommendationLabel')}
							value={1}
							{...a11yProps(1)}
							disabled={!performanceGoalsList.isManagerRatingDone}
						/>
					</Tabs>
				</Box>
				<Box className='user-tabpanel-head-right'></Box>
			</Box>
			<TeamFinalRatingTabPanel value={tabSelected} index={0}>
				<ReviewGoalListing
					drUserData={drUserData}
					fromTeamDetails={fromTeamDetails}
					isDrSelfReviewData={isDrSelfReviewData}
					fromReviewTab={true}
					handleNext={handleNext}
					performanceGoalsList={performanceGoalsList}
					setPerformanceGoalsList={setPerformanceGoalsList}
				/>
			</TeamFinalRatingTabPanel>

			<TeamFinalRatingTabPanel value={tabSelected} index={1}>
				{addMoreClicked ? (
					<TeamReviewTrainingsSearch
						handleAddMoreTrainingCancel={handleAddMoreTrainingCancel}
						drUserData={drUserData}
						setAddMoreClicked={setAddMoreClicked}
						selectCourses={selectCourses}
						trainingDataFinal={trainingDataFinal}
					/>
				) : (
					<>
						<TeamReviewTrainings
							handleAddMoreTraining={handleAddMoreTraining}
							trainingDataFinal={trainingDataFinal}
							setTrainingDataFinal={setTrainingDataFinal}
						/>
						<TeamReviewFinalRating
							drUserData={drUserData}
							fromTeamDetails={fromTeamDetails}
							isDrSelfReviewData={isDrSelfReviewData}
							users={users}
							trainingDataFinal={trainingDataFinal}
						/>
					</>
				)}
			</TeamFinalRatingTabPanel>
		</Box>
	);
};
