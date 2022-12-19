import { Box, Button, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	CommittedColoredIcon,
	FinalAssessmentIcon,
	ManagerAssessmentIcon,
	PerformanceIcon,
	SelfAssessmentIcon,
} from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import '../../../styles/pages/perform/assessmentHeaderBox.scss';

export const AssessmentHeader = (props: any) => {
	const { employeeAssessmentResponse } = props;
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	//let userDetail = getUserDetails();
	//const { t } = useTranslation();
	useEffect(() => {}, []);

	return (
		<Box className='assessment-area-top'>
			<Box className='assessment-area-top-left'>
				<Box className='assessment-box assessment-box-type-1 active'>
					<Box className='box-head'>
						<Typography variant='h2'>
							<SelfAssessmentIcon />
							{employeeAssessmentResponse.selfAssessmentScore ? employeeAssessmentResponse.selfAssessmentScore : '- -'}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>Self Assessment</Typography>
						<Typography variant='h6'>Gives you a more in-depth understanding of your strengths</Typography>
					</Box>
				</Box>
				<Box className='assessment-box assessment-box-type-1'>
					<Box className='box-head'>
						<Typography variant='h2'>
							<ManagerAssessmentIcon />
							{employeeAssessmentResponse.managerAssessmentScore ? employeeAssessmentResponse.managerAssessmentScore : '- -'}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>Manager Assessment</Typography>
						<Typography variant='h6'>Score is based on your strengths, weekness, and performance</Typography>
					</Box>
				</Box>
				<Box className='assessment-box assessment-box-type-2'>
					<Box className='box-head'>
						<Typography variant='h2'>
							<CommittedColoredIcon />
							{employeeAssessmentResponse.okrScore ? employeeAssessmentResponse.okrScore : '- -'}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>Committed OKRs</Typography>
						<Typography variant='h6'>Number of committed team objectives completed</Typography>
					</Box>
				</Box>
				<Box className='assessment-box assessment-box-type-2'>
					<Box className='box-head'>
						<Typography variant='h2'>
							<FinalAssessmentIcon />{employeeAssessmentResponse.finalRating ? employeeAssessmentResponse.finalRating : '- -'}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>Final Rating</Typography>
						<Typography variant='h6'>Review helps you identify potential areas of improvement</Typography>
					</Box>
				</Box>
			</Box>
			<Box className='assessment-area-top-right'>
				<Box className='assessment-right-box'>
					<Box className='box-content'>
						<Box className='icon performance-icon'>
							<PerformanceIcon />
						</Box>
						<Typography variant='h5'>Performance Snapshot</Typography>
					</Box>
				</Box>
				<Box className='assessment-right-box'>
					<Box className='box-content'>
						<Box className='icon request-1on1-icon'>
							<RequestOneOnOneIcon2 />
						</Box>
						<Typography variant='h5'>Request 1on1</Typography>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
