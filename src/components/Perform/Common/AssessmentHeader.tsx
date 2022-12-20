import { Box, Button, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	CommittedColoredIcon,
	FinalAssessmentIcon,
	ManagerAssessmentIcon,
	SelfAssessmentIcon,
} from '../../../config/svg/AssessmentSvg';
import { PerformanceIcon } from '../../../config/svg/CommonSvg';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import '../../../styles/pages/perform/assessmentHeaderBox.scss';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';

export const AssessmentHeader = (props: any) => {
	const { employeeAssessmentResponse } = props;
	const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { teamAssessmentResponse } = useSelector((state: any) => state.performReducer);
	const dispatch = useDispatch();
	//let userDetail = getUserDetails();
	const { t } = useTranslation();
	useEffect(() => {}, []);
	const [open, setOpen] = React.useState<Boolean>(false);
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);

	const handleClick = (type: number) => {
		setOpen(true);
	};
	const handleClickAway = () => {
		setOpen(false);
		setOpenFinalRating(false);
	};
	const handleRatingDropdown = () => {
		setOpenFinalRating((prev: Boolean) => !prev);
	};
	const handleRatingClickAway = () => {
		setOpenFinalRating(false);
	};
	return (
		<Box className='assessment-area-top'>
			<Box className='assessment-area-top-left'>
				<Box className='assessment-box assessment-box-type-1 active'>
					<Box className='box-head'>
						<SelfAssessmentIcon />
						<Typography variant='h2'>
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
						<ManagerAssessmentIcon />
						<Typography variant='h2'>
							{employeeAssessmentResponse.managerAssessmentScore
								? employeeAssessmentResponse.managerAssessmentScore
								: '- -'}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>Manager Assessment</Typography>
						<Typography variant='h6'>Score is based on your strengths, weekness, and performance</Typography>
					</Box>
				</Box>
				<Box className='assessment-box assessment-box-type-2'>
					<Box className='box-head'>
						<CommittedColoredIcon />
						<Typography variant='h2'>
							{employeeAssessmentResponse.okrScore ? employeeAssessmentResponse.okrScore : '- -'}
						</Typography>
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>Committed OKRs</Typography>
						<Typography variant='h6'>Number of committed team objectives completed</Typography>
					</Box>
				</Box>
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box
						className={`assessment-box assessment-box-type-2 ${open ? 'open-final-rating' : ''}`}
						onClick={(e: any) => handleClick(e)}
					>
						<Box className='default-final-rating'>
							<Box className='box-head'>
								<FinalAssessmentIcon />
								<Typography variant='h2'>
									{employeeAssessmentResponse.finalRating ? employeeAssessmentResponse.finalRating : '- -'}
								</Typography>
							</Box>
							<Box className='box-content'>
								<Typography variant='h5'>Final Rating</Typography>
								<Typography variant='h6'>Review helps you identify potential areas of improvement</Typography>
							</Box>
						</Box>
						{open && (
							<Box className='expand-final-rating'>
								<Box className='box-head'>
									<FinalAssessmentIcon />
									<Typography variant='h2'>
										{employeeAssessmentResponse.finalRating ? employeeAssessmentResponse.finalRating : '- -'}
										{open && <span className='overall-txt'>Overall</span>}
									</Typography>
								</Box>
								<Box className='box-content'>
									<Typography variant='h5'>Final Rating</Typography>
									<Box className='final-assessment-selection-box'>
										<Box className={`ques-type-selection custom-type-dropdown-top ${openFinalRating ? 'active' : ''}`}>
											<OKRButton
												className={'dropdown-button button-placeholder'}
												text={'- Select -'}
												icon={<BottomArrowIcon />}
												handleClick={() => handleRatingDropdown()}
											></OKRButton>
											{openFinalRating && (
												<ClickAwayListener onClickAway={handleRatingClickAway}>
													<Box className='ques-type-dropdown'>
														<List component='div' disablePadding>
															<ListItem component='div'>
																<Typography>3.0</Typography>
															</ListItem>
															<ListItem component='div'>
																<Typography>4.0</Typography>
															</ListItem>
															<ListItem component='div'>
																<Typography>5.0</Typography>
															</ListItem>
														</List>
													</Box>
												</ClickAwayListener>
											)}
										</Box>
										<Typography variant='h6'>Review will be based on all the parameters</Typography>
										<Box className='final-rating-action'>
											<OKRButton className={'btn-link'} text={t('Cancel')} />
											<OKRButton className='btn-primary' text={t('Submit')} />
										</Box>
									</Box>
								</Box>
							</Box>
						)}
					</Box>
				</ClickAwayListener>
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
							<FinalAssessmentIcon />
						</Box>
						<Typography variant='h5'>Request 1on1</Typography>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
