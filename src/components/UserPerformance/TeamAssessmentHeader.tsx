import { Box, ClickAwayListener, List, ListItem, Typography } from '@material-ui/core';
import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
	Assessment360DegreeIcon,
	CommittedColoredIcon,
	FinalAssessmentIcon,
	ManagerAssessmentIcon,
	PerformanceIcon,
	SelfAssessmentIcon,
} from '../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../config/svg/PersonalFeedbackSvg';
import { useSnackbar } from 'notistack';
import { OKRButton } from '../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { BottomArrowIcon } from '../../config/svg/CommonSvgIcon';
import { AlertInfoIcon } from '../../config/svg/CommonSvg';
// import { UserSnapshotDrawer } from '../Perform/Snapshot/UserSnapshotDrawer';
import { UserSnapshot } from '../Common/UserSnapshot';
import { getMonthDateYearTime } from '../../config/utils';
import { saveEmployeesFinalRating, setTeamUserDataCompleted } from '../../action/perform';
import { Enums } from '../../config/enums';

export const TeamAssessmentHeader = (props: any) => {
	const {
		ref1,
		ref2,
		handleOneOnOneClick,
		userDetails,
		// performanceCycle,
		fromTeamAssessment,
		employeeId,
		getRatingData,
		assessmentType = '', //  Manager OR FinalAssessment
		isThreeSixty,
		// isFinalRating,
		refSelf,
		refManager,
		refThreeSixty,
	} = props;
	const { t } = useTranslation();
	const [open, setOpen] = React.useState<Boolean>(false);
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);
	const [openSnapshot, setOpenSnapshot] = useState(false);
	const [selectedUser, setSelectedUser] = useState<any>(userDetails);
	const [selectedRating, setSelectedRating] = useState<any>(null);
	const { enqueueSnackbar } = useSnackbar();
	const { okrMasterData } = useSelector((state: any) => state?.okrReducer);
	const [activeTile, setActiveTile] = useState(2);

	const { employeeFinalRatingData, takeAssessmentData, teamAssessmentResponse } = useSelector(
		(state: any) => state.performReducer
	);
	const [finalRatingList, setFinalRatingList] = React.useState<any>([]);
	const [finalRatingScore, setFinalRatingScore] = React.useState<any>(0);
	const [finalRating, setFinalRating] = React.useState<any>('');
	const dispatch = useDispatch();
	useEffect(() => {
		if (props.isFinalRating && employeeFinalRatingData && employeeFinalRatingData.length) {
			setFinalRatingList(employeeFinalRatingData);
			setFinalRatingScore(employeeFinalRatingData[0].finalScore);
			setFinalRating(employeeFinalRatingData[0].finalRating);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [employeeFinalRatingData]);
	useEffect(() => {
		if (assessmentType === 'FinalAssessment') {
			setOpen(true);
			setSelectedRating(null);
			setActiveTile(5);
		}
	}, [assessmentType]);

	useEffect(() => {
		if (isThreeSixty) {
			setActiveTile(3);
		}
	}, [isThreeSixty]);
	const handleClick = (e: any) => {
		if (!e.target.classList.contains('MuiButton-label')) {
			setOpen(true);
			setActiveTile(5);
		}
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
	const handleOneOnOneRedirection = (e: any) => {
		let clickType = 'MyAssessMentTab';
		let empId = 0;
		if (fromTeamAssessment) {
			empId = employeeId || 0;
			clickType = 'MyAssessmentList';
		}
		handleOneOnOneClick(e, clickType, empId);
	};
	const handleSnapshot = (e: any) => {
		if (fromTeamAssessment) {
			setSelectedUser(userDetails);
		}
		setOpenSnapshot(true);
	};
	const handleDrawerClose = (e: any, type: any) => {
		setOpenSnapshot(false);
	};
	const handleFinalRatingClick = (e: any, rating: any) => {
		e.preventDefault();
		setSelectedRating(rating || null);
		setOpenFinalRating(false);
		let updateData = [...finalRatingList];
		updateData[0].finalRatingId = rating.performanceRatingId;
		updateData[0].ratingName = rating.ratingName;
		updateData[0].open = false;
		setFinalRatingList(updateData);
	};
	const handleFinalRatingSubmitClick = async () => {
		try {
			let data = {
				finalRatingScoreRequest: finalRatingList.filter((item: any) => item.finalRatingId > 0),
			};
			if (data && data.finalRatingScoreRequest.length > 0) {
				data.finalRatingScoreRequest[0].commitedOkrScore = data.finalRatingScoreRequest[0].okrScore;
				let response: any = await dispatch(saveEmployeesFinalRating(data));
				if (response.data.status === Enums.STATUS_SUCCESS) {
					getRatingData(activeTile === 5 ? 2 : activeTile);
					setFinalRatingScore(finalRatingList[0].finalScore);
					setFinalRating(employeeFinalRatingData[0].ratingName);
					setOpen(false);
					enqueueSnackbar(response.data.messageList.assessment, {
						variant: 'success',
						autoHideDuration: 2000,
					});
					dispatch(
						setTeamUserDataCompleted({ ...takeAssessmentData, ...response.data.entity.finalRatingScoreRequest[0] })
					);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};

	const showSelfRating = () => {
		setActiveTile(1);
		getRatingData(1);
	};
	const showManagerRating = () => {
		setActiveTile(2);
		getRatingData(2);
	};
	const showThreeSixtyRating = () => {
		setActiveTile(3);
		getRatingData(3);
	};
	return (
		<>
			<Box className='user-assessment-box-area'>
				{teamAssessmentResponse && (
					<Box className='user-assessment-box-area-inner'>
						<Box className='user-assessment-box-area-left'>
							{teamAssessmentResponse?.myTeamsAssessment?.isSelfTileDisplay && (
								<div
									className={`assessment-box ${activeTile === 1 && 'active'} ${
										takeAssessmentData.isSelfScoreVisible ? 'enable-box' : ''
									}`}
									onClick={() => {
										if (takeAssessmentData.isSelfScoreVisible) {
											showSelfRating();
										}
									}}
									ref={refSelf}
								>
									<Box className='box-outer-head'>
										<Box className='box-head'>
											<SelfAssessmentIcon />
											<Box className='box-head-right'>
												{takeAssessmentData.isSelfScoreVisible ? (
													<Typography variant='h2'>{takeAssessmentData.selfAssessmentScore}</Typography>
												) : takeAssessmentData.isSelfAssessmentCompleted && !takeAssessmentData.isSelfScoreVisible ? (
													<Typography variant='h2'>Done</Typography>
												) : (
													<Typography variant='h2' className='blank-text'>
														- -
													</Typography>
												)}
											</Box>
										</Box>
									</Box>
									<Box className='box-setting-des'>
										<Typography variant='h6' className='font-weight-normal'>
											{t('performsubText', {
												performsubText: teamAssessmentResponse?.myTeamsAssessment?.selfRatingPercentage,
											})}
										</Typography>
									</Box>
									<Box
										className={`box-content ${
											teamAssessmentResponse?.myTeamsAssessment?.isSelfAssessmentAlert && 'alert-box-content'
										}`}
									>
										<Typography variant='h5'>
											{teamAssessmentResponse?.myTeamsAssessment?.isSelfAssessmentAlert && <AlertInfoIcon />}{' '}
											{t('selfAssessment')}
										</Typography>
										<Typography variant='h6'>
											{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.selfRatingStartDate)} to{' '}
											{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.selfRatingEndDate)}
										</Typography>
									</Box>
								</div>
							)}
							<div
								className={`assessment-box enable-box ${activeTile === 2 && 'active'}`}
								onClick={() => {
									showManagerRating();
								}}
								ref={refManager}
							>
								<Box className='box-outer-head'>
									<Box className='box-head'>
										<ManagerAssessmentIcon />
										<Box className='box-head-right'>
											{takeAssessmentData.isManagerScoreVisible ? (
												<Typography variant='h2'>{takeAssessmentData?.managerAssessmentScore}</Typography>
											) : (
												<OKRButton
													className={`btn-link take-assessment`}
													text={
														userDetails?.managerStatus === Enums.ZERO ? t('takeAssessment') : t('Resume Assessment')
													}
													icon={''}
												/>
											)}
										</Box>
									</Box>
								</Box>
								<Box className='box-setting-des'>
									<Typography variant='h6' className='font-weight-normal'>
										{t('performsubText', {
											performsubText: teamAssessmentResponse?.myTeamsAssessment?.managerRatingPercentage,
										})}
									</Typography>
								</Box>
								<Box
									className={`box-content ${
										teamAssessmentResponse?.myTeamsAssessment?.isManagerAssessmentAlert && 'alert-box-content'
									}`}
								>
									<Typography variant='h5'>
										{teamAssessmentResponse?.myTeamsAssessment?.isManagerAssessmentAlert && <AlertInfoIcon />}{' '}
										{t('managerAssessment')}
									</Typography>
									<Typography variant='h6'>
										{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.managerRatingStartDate)} to{' '}
										{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.managerRatingEndDate)}
									</Typography>
								</Box>
							</div>
							{teamAssessmentResponse?.myTeamsAssessment?.isThreeSixtyTileDisplay && (
								<div
									className={`assessment-box ${activeTile === 3 && 'active'} ${
										takeAssessmentData.isThreeSixtyScoreVisible ? 'enable-box' : ''
									}`}
									onClick={() => {
										if (takeAssessmentData.isThreeSixtyScoreVisible) {
											showThreeSixtyRating();
										}
									}}
									ref={refThreeSixty}
								>
									<Box className='box-outer-head'>
										<Box className='box-head'>
											<Assessment360DegreeIcon />
											<Box className='box-head-right'>
												{takeAssessmentData?.isThreeSixtyScoreVisible ? (
													<Typography variant='h2'>{takeAssessmentData.threeSixtyScore}</Typography>
												) : (
													<Typography variant='h2' className='blank-text'>
														- -
													</Typography>
												)}
												<OKRButton
													className={`btn-link`}
													text={`${
														takeAssessmentData?.nomineeApproveCount + '/' + takeAssessmentData.nomineeTotalCount
													} Assessed`}
													icon={''}
												/>
											</Box>
										</Box>
									</Box>
									<Box className='box-setting-des'>
										<Typography variant='h6' className='font-weight-normal'>
											{t('performsubText', {
												performsubText: teamAssessmentResponse?.myTeamsAssessment?.threeSixtyPercentage,
											})}
										</Typography>
									</Box>
									<Box
										className={`box-content ${
											teamAssessmentResponse?.myTeamsAssessment?.isThreeSixtyAssessmentALert && 'alert-box-content'
										}`}
									>
										<Typography variant='h5'>
											{teamAssessmentResponse?.myTeamsAssessment?.isThreeSixtyAssessmentALert && <AlertInfoIcon />}
											<span dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></span>
										</Typography>
										<Typography variant='h6'>
											{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.threeSixtyStartDate)} to{' '}
											{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.threeSixtyEndDate)}
										</Typography>
									</Box>
								</div>
							)}
							{teamAssessmentResponse?.myTeamsAssessment?.isOkrTileDisplay && (
								<Box className='assessment-box  '>
									<Box className='box-outer-head'>
										<Box className='box-head'>
											<CommittedColoredIcon />
											<Box className='box-head-right'>
												{<Typography variant='h2'>{takeAssessmentData?.okrScore}</Typography>}
											</Box>
										</Box>
									</Box>
									<Box className='box-setting-des'>
										<Typography variant='h6' className='font-weight-normal'>
											{t('performsubText', {
												performsubText: teamAssessmentResponse?.myTeamsAssessment?.okrProgressPercentage,
											})}
										</Typography>
									</Box>
									<Box className='box-content'>
										<Typography variant='h5'>{t('committedOKRs')}</Typography>
										<Typography variant='h6'></Typography>
									</Box>
								</Box>
							)}
							<ClickAwayListener onClickAway={handleClickAway}>
								<Box
									className={`assessment-box assessment-box-type-2 ${open ? 'open-final-rating' : ''}
									${activeTile === 5 && 'active'}
									 ${assessmentType === 'FinalAssessment' ? 'enable-box' : ''} `}
									onClick={(e: any) => {
										if (assessmentType === 'FinalAssessment') {
											handleClick(e);
										}
									}}
								>
									<Box className='default-final-rating'>
										<Box className='box-outer-head'>
											<Box className='box-head'>
												<FinalAssessmentIcon />
												<Box className='box-head-right'>
													<Typography variant='h2'>
														{assessmentType === 'FinalAssessment'
															? finalRatingScore
															: takeAssessmentData.isFinalRatingScoreVisible
															? takeAssessmentData.finalScore
															: '--'}
													</Typography>
													{assessmentType === 'FinalAssessment' ? (
														finalRating ? (
															finalRating
														) : (
															<Typography variant='h6' className='overall-txt'>
																{t('overallLabel')}
															</Typography>
														)
													) : takeAssessmentData.isFinalRatingScoreVisible ? (
														<Typography variant='h6' className='overall-txt'>
															{takeAssessmentData.finalRating}
														</Typography>
													) : (
														<Typography variant='h6' className='overall-txt'>
															{t('overallLabel')}
														</Typography>
													)}
												</Box>
											</Box>
										</Box>
										<Box className='box-setting-des'></Box>

										<Box
											className={`box-content ${
												teamAssessmentResponse?.myTeamsAssessment?.isFinalRatingAlert && 'alert-box-content'
											}`}
										>
											<Typography variant='h5'>
												{teamAssessmentResponse?.myTeamsAssessment?.isFinalRatingAlert && <AlertInfoIcon />}{' '}
												{t('finalRating')}
											</Typography>
											<Typography variant='h6'>
												{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.finalRatingStartDate)} to{' '}
												{getMonthDateYearTime(teamAssessmentResponse?.myTeamsAssessment?.finalRatingEndDate)}
											</Typography>
										</Box>
									</Box>
									{open && (
										<Box className='expand-final-rating'>
											<Box className='box-outer-head'>
												<Box className='box-head'>
													<FinalAssessmentIcon />
													<Typography variant='h2'>
														{assessmentType === 'FinalAssessment'
															? finalRatingScore
															: takeAssessmentData.isFinalRatingScoreVisible
															? takeAssessmentData.finalScore
															: '--'}
													</Typography>
												</Box>
											</Box>
											<Box className='box-content'>
												<Typography variant='h5'>{t('finalRating')}</Typography>
												<Box className='final-assessment-selection-box'>
													<Box
														className={`ques-type-selection custom-type-dropdown-top ${
															openFinalRating ? 'active' : ''
														}`}
													>
														<OKRButton
															className={'dropdown-button button-placeholder'}
															text={selectedRating?.ratingName || '- Select -'}
															icon={<BottomArrowIcon />}
															handleClick={() => handleRatingDropdown()}
														></OKRButton>
														{openFinalRating && (
															<ClickAwayListener onClickAway={handleRatingClickAway}>
																<Box className='ques-type-dropdown'>
																	<List component='div' disablePadding>
																		{okrMasterData?.performanceRatings && okrMasterData.performanceRatings?.length ? (
																			okrMasterData?.performanceRatings.map((rating: any) => (
																				<ListItem
																					component='div'
																					className={
																						rating?.performanceRatingId === selectedRating?.performanceRatingId
																							? 'active'
																							: ''
																					}
																					onClick={(e) => handleFinalRatingClick(e, rating)}
																				>
																					<Typography>{rating?.ratingName || ''}</Typography>
																				</ListItem>
																			))
																		) : (
																			<></>
																		)}
																	</List>
																</Box>
															</ClickAwayListener>
														)}
													</Box>
													<Typography variant='h6'>{t('finalRatingDes')}</Typography>
													<Box className='final-rating-action'>
														<OKRButton
															className={'btn-link'}
															text={t('cancelBtn')}
															handleClick={(e: any) => {
																e.preventDefault();
																handleClickAway();
															}}
														/>
														<OKRButton
															className='btn-secondary'
															text={t('submit')}
															handleClick={handleFinalRatingSubmitClick}
														/>
													</Box>
												</Box>
											</Box>
										</Box>
									)}
								</Box>
							</ClickAwayListener>
						</Box>
						<Box
							className={`user-assessment-box-area-right ${
								teamAssessmentResponse?.myTeamsAssessment?.isOneToOneReview ? '' : 'only-one-tile'
							}`}
						>
							<div className='assessment-right-box' onClick={handleSnapshot} ref={ref1}>
								<Box className='box-content'>
									<Box className='icon performance-icon'>
										<PerformanceIcon />
									</Box>
									<Typography variant='h5'>{t('performanceSnapshot')}</Typography>
								</Box>
							</div>
							{teamAssessmentResponse?.myTeamsAssessment?.isOneToOneReview && (
								<div className='assessment-right-box' onClick={handleOneOnOneRedirection} ref={ref2}>
									<Box className='box-content'>
										<Box className='icon request-1on1-icon'>
											<RequestOneOnOneIcon2 />
										</Box>
										<Typography variant='h5'>{t('requestOnetoOne')}</Typography>
									</Box>
								</div>
							)}
						</Box>
						<Box className='score-info'>
							<Typography variant='h6' className='font-weight-normal'>
								{t('scoreInfo1')}
								{teamAssessmentResponse?.myTeamsAssessment?.scoreCalculatedUpon}
							</Typography>
							<Typography variant='h6' className='font-weight-normal'>
								{t('scoreInfo2')}
							</Typography>
						</Box>
					</Box>
				)}
			</Box>
			{/* <UserSnapshotDrawer
				openSnapshot={openSnapshot}
				selectedUser={selectedUser}
				performanceCycle={performanceCycle}
				handleDrawerClose={handleDrawerClose}
				isTeamAssessment={props.fromTeamAssessment ? true : false}
			/> */}
			{openSnapshot ? (
				<UserSnapshot
					openSnapshot={openSnapshot}
					selectedUser={selectedUser}
					// performanceCycle={performanceCycle}
					handleDrawerClose={handleDrawerClose}
					// isTeamAssessment={props.fromTeamAssessment ? true : false}
				/>
			) : (
				<></>
			)}
		</>
	);
};
