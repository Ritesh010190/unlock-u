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
} from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { useTranslation } from 'react-i18next';
import { UserSnapshotDrawer } from '../Snapshot/UserSnapshotDrawer';
import { getUserDetails } from '../../../config/utils';
import { getFinalRatingMasterData, saveEmployeesFinalRating } from '../../../action/perform';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import { UserSnapshot } from '../../Common/UserSnapshot';

export const AssessmentHeader = (props: any) => {
	const { employeeAssessmentResponse, handleOneOnOneClick, ref1, ref2, okrMasterData } = props;
	// const { userSelectedCycle, currentEngageTab, dashboardCurrentTab } = useSelector((state: any) => state.commonReducer);
	const { finalRatingMastreData, performanceCycle, employeeFinalRatingData, teamAssessmentResponse } = useSelector(
		(state: any) => state.performReducer
	);
	const [finalRatingList, setFinalRatingList] = React.useState<any>([]);
	const [isShowTakeAssessment, setIsShowTakeAssessment] = useState<boolean>(false);
	const [finalActiveClass, setFinalActiveClass] = useState(false);
	const dispatch = useDispatch();
	const userDetail = getUserDetails();
	const { t } = useTranslation();
	useEffect(() => {
		if (props.isFinalRating) {
			setOpen(true);
			setFinalActiveClass(true);
		}
	}, [props.isFinalRating]);

	useEffect(() => {
		if (props.isFinalRating && employeeFinalRatingData && employeeFinalRatingData.length) {
			setFinalRatingList(employeeFinalRatingData);
			dispatch(showLoader(false));
		} else {
			// if (employeeAssessmentResponse?.isSelfRatingPercentage) {
			// 	const { isSelfAssessmentDone, isManagerAssessmentDone } = employeeAssessmentResponse;
			// 	if (isSelfAssessmentDone && isManagerAssessmentDone) {
			// 		if (employeeFinalRatingData && employeeFinalRatingData.length) {
			// 			setFinalRatingList(employeeFinalRatingData);
			// 			dispatch(showLoader(false));
			// 		}
			// 	}
			// } else if (employeeAssessmentResponse?.isManagerAssessmentDone) {
			// 	dispatch(getFinalRatingMasterData());
			// 	setIsShowTakeAssessment(true);
			// 	if (employeeFinalRatingData && employeeFinalRatingData.length) {
			// 		setFinalRatingList(employeeFinalRatingData);
			// 		dispatch(showLoader(false));
			// 	}
			// }
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [employeeFinalRatingData]);

	useEffect(() => {
		if (props.isFinalRating && finalRatingMastreData && !finalRatingMastreData.length) {
			dispatch(getFinalRatingMasterData());
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);

	// useEffect(() => {
	// 	if (employeeAssessmentResponse?.isSelfRatingPercentage) {
	// 		const { isSelfAssessmentDone, isManagerAssessmentDone } = employeeAssessmentResponse;
	// 		if (isSelfAssessmentDone && isManagerAssessmentDone) {
	// 			// if (setIsFinalRating) {
	// 			// setIsFinalRating(true);
	// 			dispatch(getFinalRatingMasterData());
	// 			setIsShowTakeAssessment(true);
	// 			// }
	// 		}
	// 	} else if (employeeAssessmentResponse?.isManagerAssessmentDone) {
	// 		// if (setIsFinalRating) {
	// 		// setIsFinalRating(true);
	// 		dispatch(getFinalRatingMasterData());
	// 		setIsShowTakeAssessment(true);
	// 		// }
	// 	}
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, []);

	const [open, setOpen] = React.useState<Boolean>(false);
	const [openFinalRating, setOpenFinalRating] = React.useState<Boolean>(false);
	const [openSnapshot, setOpenSnapshot] = useState(false);
	const [selectedUser, setSelectedUser] = useState<any>(userDetail);
	const handleClick = (e: any) => {
		if (props.isFinalRating && !e.target.classList.contains('MuiButton-label')) {
			setOpen(true);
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

	const handleSnapshot = (e: any) => {
		if (props.fromTeamAssessment) {
			setSelectedUser(employeeAssessmentResponse?.employeeDetailsResponse);
		}
		setOpenSnapshot(true);
	};

	const handleDrawerClose = (e: any, type: any) => {
		setOpenSnapshot(false);
	};

	const handleSelectFinalRating = (e: any, rating: any) => {
		e.preventDefault();
		let updateData = [...finalRatingList];
		updateData[0].finalRatingId = rating.finalRatingId;
		updateData[0].ratingName = rating.name;
		updateData[0].open = false;
		setFinalRatingList(updateData);
		setOpenFinalRating(false);
	};

	const saveRating = async () => {
		let data = {
			finalRatingScoreRequest: finalRatingList.filter((item: any) => item.finalRatingId > 0),
		};
		if (data && data.finalRatingScoreRequest.length > 0) {
			data.finalRatingScoreRequest[0].commitedOkrScore = data.finalRatingScoreRequest[0].okrScore;
			let response: any = await dispatch(saveEmployeesFinalRating(data));
			if (response.data.status === Enums.STATUS_SUCCESS) {
				dispatch(showLoader(false));
				props.getEmployeeList();
			}
		}
	};

	const handleOneOnOneRedirection = (e: any) => {
		let clickType = 'MyAssessMentTab';
		let employeeId = 0;
		if (props?.fromTeamAssessment) {
			employeeId = props?.employeeId || 0;
			clickType = 'MyAssessmentList';
		}
		handleOneOnOneClick(e, clickType, employeeId);
	};

	return (
		<Box className='assessment-area-top'>
			<Box className='assessment-area-top-left'>
				{employeeAssessmentResponse?.isSelfVisibleEnabled || employeeAssessmentResponse?.isSelfRatingPercentage ? (
					<Box
						className={`assessment-box assessment-box-type-1 ${
							!props.fromTeamAssessment || (props.fromTeamAssessment && props.showManagerEvaluation) ? 'active' : ''
						} ${
							(props.fromTeamAssessment &&
								employeeAssessmentResponse.isSelfAssessmentDone &&
								employeeAssessmentResponse.isManagerAssessmentDone) ||
							!props.fromTeamAssessment
								? ''
								: 'disable-box'
						}`}
						onClick={() => {
							props.fromTeamAssessment &&
								employeeAssessmentResponse.isSelfAssessmentDone &&
								employeeAssessmentResponse.isManagerAssessmentDone &&
								props.setShowManagerEvaluation(!props.showManagerEvaluation);
						}}
					>
						<Box className='box-head'>
							<SelfAssessmentIcon />
							{props.fromTeamAssessment && employeeAssessmentResponse.isSelfAssessmentDone ? (
								<Typography variant='h2'>
									{employeeAssessmentResponse.isManagerAssessmentDone
										? employeeAssessmentResponse.selfAssessmentScore
										: 'Done'}
								</Typography>
							) : !props.fromTeamAssessment && employeeAssessmentResponse.selfAssessmentScore ? (
								<Typography variant='h2'>{employeeAssessmentResponse.selfAssessmentScore}</Typography>
							) : (
								<Typography variant='h2'>- -</Typography>
							)}
						</Box>
						<Box className='box-setting-des'>
							{!props.fromTeamAssessment && !employeeAssessmentResponse.isSelfAssessmentDone && (
								<OKRButton
									className={`${!employeeAssessmentResponse?.isSelfVisibleEnabled ? 'grey-btn' : ''} btn-link`}
									text={t('takeAssessment')}
									buttonType={!employeeAssessmentResponse?.isSelfVisibleEnabled ? 'disableButtonTooltip' : null}
									icon={''}
									title={
										!employeeAssessmentResponse?.isSelfVisibleEnabled
											? 'Cannot take assessment as the last day for self-assessment is over'
											: null
									}
									disabled={!employeeAssessmentResponse?.isSelfVisibleEnabled}
								/>
							)}
							{employeeAssessmentResponse.selfRatingPercentage && props.isFinalRating && (
								<Typography variant='h6' className='font-weight-normal'>
									{t('performsubText', { performsubText: employeeAssessmentResponse.selfRatingPercentage })}
								</Typography>
							)}
						</Box>
						<Box className='box-content'>
							<Typography variant='h5'>{t('selfAssessment')}</Typography>
							<Typography variant='h6'>
								{okrMasterData?.performanceAssessmentTextResponses[0]?.constantDescription || ''}
							</Typography>
						</Box>
					</Box>
				) : (
					<></>
				)}
				<Box
					className={`assessment-box assessment-box-type-1 ${
						props.fromTeamAssessment ||
						(!props.fromTeamAssessment &&
							employeeAssessmentResponse.isManagerAssessmentDone &&
							props.showManagerEvaluation)
							? 'active'
							: !props.fromTeamAssessment &&
							  employeeAssessmentResponse.isSelfAssessmentDone &&
							  employeeAssessmentResponse.isManagerAssessmentDone
							? ''
							: 'disable-box'
					}`}
					onClick={() => {
						!props.fromTeamAssessment &&
							employeeAssessmentResponse.isSelfAssessmentDone &&
							employeeAssessmentResponse.isManagerAssessmentDone &&
							props.setShowManagerEvaluation(!props.showManagerEvaluation);
					}}
				>
					<Box className='box-head'>
						<ManagerAssessmentIcon />
						{!props.fromTeamAssessment ? (
							<Typography variant='h2'>
								{!employeeAssessmentResponse.isVisibleIfEachCompleted &&
								!employeeAssessmentResponse.isVisibleIfFinalCompleted &&
								!employeeAssessmentResponse.isVisibleOnlyFinalIfFinalCompleted ? (
									<>{employeeAssessmentResponse.isManagerAssessmentDone ? 'Done' : '- -'}</>
								) : employeeAssessmentResponse.isVisibleIfFinalCompleted ? (
									<>
										{!employeeAssessmentResponse.isManagerAssessmentDone
											? '- -'
											: employeeAssessmentResponse.finalRatingId !== 0 &&
											  employeeAssessmentResponse.isManagerAssessmentDone
											? employeeAssessmentResponse.managerAssessmentScore
											: 'Done'}
									</>
								) : employeeAssessmentResponse.isVisibleOnlyFinalIfFinalCompleted ? (
									<>{employeeAssessmentResponse.isManagerAssessmentDone ? 'Done' : '- -'}</>
								) : employeeAssessmentResponse.isVisibleIfEachCompleted &&
								  employeeAssessmentResponse.isManagerAssessmentDone ? (
									employeeAssessmentResponse.managerAssessmentScore
								) : (
									<>- -</>
								)}
							</Typography>
						) : props.fromTeamAssessment && employeeAssessmentResponse.managerAssessmentScore ? (
							<Typography variant='h2'>{employeeAssessmentResponse.managerAssessmentScore}</Typography>
						) : (
							<Typography variant='h2'>- -</Typography>
						)}
					</Box>
					<Box className='box-setting-des'>
						{props.fromTeamAssessment && !employeeAssessmentResponse.isManagerAssessmentDone && (
							<OKRButton className={'btn-link'} text={t('takeAssessment')} />
						)}
						{employeeAssessmentResponse.managerRatingPercentage && props.isFinalRating && (
							<Typography variant='h6' className='font-weight-normal'>
								{t('performsubText', { performsubText: employeeAssessmentResponse.managerRatingPercentage })}
							</Typography>
						)}
					</Box>
					<Box className='box-content'>
						<Typography variant='h5'>{t('managerAssessment')}</Typography>
						<Typography variant='h6'>
							{okrMasterData?.performanceAssessmentTextResponses[1]?.constantDescription || ''}
						</Typography>
					</Box>
				</Box>
				{/* {(employeeAssessmentResponse.isThreeSixtyEnabled || employeeAssessmentResponse.isThreeSixtyVisible) && (
					<Box className={`assessment-box assessment-box-type-1 disable-box`}>
						<Box className='box-head'>
							<Assessment360DegreeIcon />
							<Typography variant='h2'>
								{employeeAssessmentResponse.isVisibleThreeSixtyCompleted
									? employeeAssessmentResponse.isThreeSixtyScoreDone &&
									  //props.fromTeamAssessment &&
									  employeeAssessmentResponse.threeSixtyScore
										? employeeAssessmentResponse.threeSixtyScore
										: '- -'
									: employeeAssessmentResponse.isThreeSixtyScoreDone && !props.fromTeamAssessment
									? 'Done'
									: '- -'}
							</Typography>
						</Box>
						{employeeAssessmentResponse?.nomineeTotalCount > 0 ? (
							<Box className='box-setting-des'>
								<Typography variant='h6' className='font-weight-normal'>
									{employeeAssessmentResponse?.nomineeApproveCount}/{employeeAssessmentResponse?.nomineeTotalCount}{' '}
									Assessed{' '}
								</Typography>
							</Box>
						) : (
							<Box className='box-setting-des'>
								<Typography variant='h6' className='font-weight-normal'></Typography>
							</Box>
						)}
						<Box className='box-content'>
							<Typography variant='h5' dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></Typography>
							<Typography variant='h6'>
								{okrMasterData?.performanceAssessmentTextResponses[2]?.constantDescription ||
									t('assessment360degreeDes')}
							</Typography>
						</Box>
					</Box>
				)} */}
				{employeeAssessmentResponse?.isOkrProgressPercentage ? (
					<Box className='assessment-box assessment-box-type-2 disable-box'>
						<Box className='box-head'>
							<CommittedColoredIcon />
							<Typography variant='h2'>
								{employeeAssessmentResponse.okrScore
									? employeeAssessmentResponse.okrScore + '%'
									: employeeAssessmentResponse.okrScore === 0
									? `${employeeAssessmentResponse.okrScore}%`
									: '- -'}
							</Typography>
						</Box>
						<Box className='box-setting-des'>
							{employeeAssessmentResponse.okrProgressPercentage && props.isFinalRating && (
								<Typography variant='h6' className='font-weight-normal'>
									{t('performsubText', { performsubText: employeeAssessmentResponse.okrProgressPercentage })}
								</Typography>
							)}
						</Box>
						<Box className='box-content'>
							<Typography variant='h5'>{t('committedOKRs')}</Typography>
							<Typography variant='h6'>
								{okrMasterData?.performanceAssessmentTextResponses[3]?.constantDescription || ''}
							</Typography>
						</Box>
					</Box>
				) : (
					<></>
				)}
				<ClickAwayListener onClickAway={handleClickAway}>
					<Box
						className={`assessment-box assessment-box-type-2 ${open ? 'open-final-rating' : ''} ${
							finalActiveClass ? 'enable-box' : 'disable-box'
						}`}
						onClick={(e: any) => handleClick(e)}
					>
						<Box className='default-final-rating'>
							<Box className='box-head'>
								<FinalAssessmentIcon />
								<Typography variant='h2'>
									{!props.fromTeamAssessment &&
									!employeeAssessmentResponse.isVisibleIfEachCompleted &&
									!employeeAssessmentResponse.isVisibleIfFinalCompleted &&
									!employeeAssessmentResponse.isVisibleOnlyFinalIfFinalCompleted ? (
										<>{employeeAssessmentResponse.finalRatingId !== 0 ? 'Done' : '- -'}</>
									) : props.isFinalRating &&
									  employeeFinalRatingData &&
									  employeeFinalRatingData.length > 0 &&
									  employeeFinalRatingData[0].finalScore ? (
										employeeFinalRatingData[0].finalScore
									) : employeeAssessmentResponse.finalRatingId !== 0 ? (
										employeeAssessmentResponse.finalScore
									) : employeeAssessmentResponse.isVisibleIfEachCompleted &&
									  employeeAssessmentResponse.finalRatingId !== 0 ? (
										employeeAssessmentResponse.finalScore
									) : (
										'- -'
									)}
								</Typography>
							</Box>
							<Box className='box-setting-des'>
								{props.fromTeamAssessment &&
									((employeeAssessmentResponse.finalRatingId === 0 && props.isFinalRating) ||
										(employeeAssessmentResponse.finalRatingId === 0 && isShowTakeAssessment)) && (
										<OKRButton
											className={'btn-link'}
											text={t('takeAssessment')}
											handleClick={(e: any) => {
												if (props.isFinalRating || isShowTakeAssessment) {
													setOpen(true);
												}
											}}
										/>
									)}
								<Typography variant='h6' className='font-weight-normal'>
									{employeeAssessmentResponse.finalRating ? employeeAssessmentResponse.finalRating : ''}
								</Typography>
							</Box>

							<Box className='box-content'>
								<Typography variant='h5'>{t('finalAssessment')}</Typography>
								<Typography variant='h6'>
									{okrMasterData?.performanceAssessmentTextResponses[4]?.constantDescription || ''}
								</Typography>
							</Box>
						</Box>
						{open && (
							<Box className='expand-final-rating'>
								<Box className='box-head'>
									<FinalAssessmentIcon />
									<Typography variant='h2'>
										{props.isFinalRating &&
										employeeFinalRatingData &&
										employeeFinalRatingData.length > 0 &&
										employeeFinalRatingData[0].finalScore
											? employeeFinalRatingData[0].finalScore
											: employeeAssessmentResponse.finalRatingId !== 0
											? employeeAssessmentResponse.finalScore
											: '- -'}
									</Typography>
									{props.fromTeamAssessment && employeeAssessmentResponse.finalRatingId === 0 ? (
										<></>
									) : (
										<Typography variant='h2'>
											{open && <span className='overall-txt'>{t('overallLabel')}</span>}
										</Typography>
									)}
								</Box>
								<Box className='box-content'>
									<Typography variant='h5'>{t('finalAssessment')}</Typography>
									<Box className='final-assessment-selection-box'>
										<Box className={`ques-type-selection custom-type-dropdown-top ${openFinalRating ? 'active' : ''}`}>
											<OKRButton
												className={'dropdown-button button-placeholder'}
												text={
													employeeFinalRatingData &&
													employeeFinalRatingData.length > 0 &&
													employeeFinalRatingData[0].ratingName
														? employeeFinalRatingData[0].ratingName
														: '- Select -'
												}
												icon={<BottomArrowIcon />}
												handleClick={() => handleRatingDropdown()}
											></OKRButton>
											{openFinalRating && (
												<ClickAwayListener onClickAway={handleRatingClickAway}>
													<Box className='ques-type-dropdown'>
														<List component='div' disablePadding>
															{finalRatingMastreData &&
																finalRatingMastreData.length > 0 &&
																finalRatingMastreData.map((rating: any) => (
																	<ListItem
																		component='div'
																		onClick={(e: any) => handleSelectFinalRating(e, rating)}
																		className={
																			employeeFinalRatingData?.finalRatingId === rating.finalRatingId ? 'active' : ''
																		}
																	>
																		<Typography>{rating.name}</Typography>
																	</ListItem>
																))}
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
												handleClick={() => {
													saveRating();
												}}
											/>
										</Box>
									</Box>
								</Box>
							</Box>
						)}
					</Box>
				</ClickAwayListener>
			</Box>
			{props?.employeeId === userDetail?.employeeId ? (
				<></>
			) : (
				<Box
					className={`assessment-area-top-right ${performanceCycle?.isCycleCompleted ? 'only-one-tile' : ''} ${
						!performanceCycle?.isCycleCompleted && !employeeAssessmentResponse?.isOneToOneReview ? 'only-one-tile' : ''
					}`}
				>
					{performanceCycle?.isCycleCompleted ? (
						<></>
					) : (
						<div className='assessment-right-box' onClick={handleSnapshot} ref={ref1}>
							<Box className='box-content'>
								<Box className='icon performance-icon'>
									<PerformanceIcon />
								</Box>
								<Typography variant='h5'>{t('performanceSnapshot')}</Typography>
							</Box>
						</div>
					)}
					{employeeAssessmentResponse?.isOneToOneReview ? (
						<div className='assessment-right-box' onClick={handleOneOnOneRedirection} ref={ref2}>
							<Box className='box-content'>
								<Box className='icon request-1on1-icon'>
									<RequestOneOnOneIcon2 />
								</Box>
								<Typography variant='h5'>{t('requestOnetoOne')}</Typography>
							</Box>
						</div>
					) : (
						<></>
					)}
				</Box>
			)}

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
		</Box>
	);
};
