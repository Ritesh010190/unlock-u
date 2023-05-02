import React, { useState, useEffect, Fragment, useRef } from 'react';
import {
	Avatar,
	Box,
	Link,
	Typography,
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	TextareaAutosize,
	Tooltip,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { OKRButton } from '../../Common/OKRButton';
import _ from 'lodash';
import { DraftIcon, EditIcon } from '../../../config/svg/CommonSvg';
import { useDispatch, useSelector } from 'react-redux';
import { getEmployeeAssessment, saveSelfAssessment } from '../../../action/perform';
import { Enums } from '../../../config/enums';
import { checkUnSavePopUpVisible, getPerformanceRatings, getUserName } from '../../../config/utils';
import { useSnackbar } from 'notistack';
import AlertDialog from '../../Common/Dialog';

export const ThreeSixtyAssessment = (props: any) => {
	const {
		setLoader,
		employeeId,
		backClicked,
		// handleOneOnOneClick,
		// performanceRoleId,
		// getThreeSixtyAssessment,
		selectedUserAssessment,
		// okrMasterData,
		performanceRatings,
		// setPerformanceRatings,
		canEditQuestionsWithRating,
		assessmentType,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const ref = useRef<any>(null);
	const dispatch = useDispatch();
	const { performanceCycle } = useSelector((state: any) => state.performReducer);

	// const [userExcluded, setUserExcluded] = useState<any>(null);
	const [employeeAssessmentQuestionsDetails, setEmployeeAssessmentQuestionsDetails] = useState<any>(null);
	// const [reviewerDetails, setReviewerDetails] = useState<any>(null);
	const [nomineeDetails, setNomineeDetails] = useState<any>(null);
	const [canEdit, setCanEdit] = useState<boolean>(false);
	const [buttonDisabled, setButtonDisabled] = useState<boolean>(false);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [employeeData, setEmployeeData] = useState<any>(null);
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {} });

	useEffect(() => {
		if (performanceCycle) {
			fetchEmployee();
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [performanceCycle]);
	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
		return () => {
			document.removeEventListener('click', handleClickOutside, true);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isFormEdited]);

	const handleClickOutside = (event: any) => {
		if (
			ref.current &&
			(!ref.current?.contains(event.target) || event.target.id === 'back-btn') &&
			checkUnSavePopUpVisible(event) &&
			isFormEdited
		) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({ open: true, event: event });
			}
		} else {
		}
	};
	const handleCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			await setIsFormEdited(false);
			const { target } = modalProps.event;
			const clonedNativeEvent = document.createEvent('HTMLEvents');
			clonedNativeEvent.initEvent('click', true, false);
			target.dispatchEvent(clonedNativeEvent);
		} else {
		}
		setModalProps({ open: false, event: {} });
	};
	const fetchEmployee = async () => {
		try {
			setLoader(true);
			const cycleId: any = performanceCycle?.performanceCycleId ? performanceCycle?.performanceCycleId : 1;
			const data = `empId=${employeeId}&performanceCycleId=${cycleId}&typeId=${Enums.THREE}`;
			const response: any = await dispatch(getEmployeeAssessment(data));
			setLoader(false);
			if (response && response?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response?.data;
				if (entity) {
					const { threeSixtyAssessmentQuestions, employeeDetailsResponse } = entity;

					threeSixtyAssessmentQuestions &&
						threeSixtyAssessmentQuestions.length &&
						setEmployeeAssessmentQuestionsDetails(threeSixtyAssessmentQuestions);
					employeeDetailsResponse && setNomineeDetails([{ ...employeeDetailsResponse }]);
					setEmployeeData(entity);
				}
			}
		} catch (error) {
			setLoader(false);
			console.log(error);
		}
	};
	const handleUpdateRating = (e: any, value: any, item: any) => {
		setIsFormEdited(true);
		const updatedData = [...employeeAssessmentQuestionsDetails].map((rec: any) => {
			let record = { ...rec };
			if (record?.performanceRoleLinkedFormDetailsId === item?.performanceRoleLinkedFormDetailsId) {
				record.ratingValue = value;
			}
			return record;
		});

		setEmployeeAssessmentQuestionsDetails([...updatedData]);
	};
	const handleFeedbackUpdate = (e: any, value: any, item: any) => {
		const updatedValue = value;
		handleUpdateRating(e, updatedValue, item);
	};
	const handleSubmitAssessment = async (saveLater: boolean) => {
		try {
			setButtonDisabled(true);
			setLoader(true);
			const requestPayload = {
				ratingAssessmentId: employeeData?.ratingAssessmentId,
				employeeId: employeeData?.employeeId,
				reportingTo: employeeData?.reportingTo,
				performanceCycleId: performanceCycle?.performanceCycleId,
				isRequestOneToOneDone: employeeData?.isRequestOneToOne,
				isSelfAssessmentDone: employeeData?.isSelfAssessmentDone,
				selfAssessmentScore: employeeData?.selfAssessmentScore,
				isManagerAssessmentDone: employeeData?.isManagerAssessmentDone,
				managerSelfAssessmentScore: employeeData?.managerAssessmentScore,
				commitedOkrScore: employeeData?.okrScore,
				finalRatingId: employeeData?.finalRatingId,
				finalScore: employeeData?.finalScore,
				status: saveLater ? Enums.ONE : Enums.TWO,
				ratingAssessmentType: Enums.THREE,
				selfRatingAssessmentDetailRequest: [...employeeAssessmentQuestionsDetails].map((item: any) => {
					return {
						...item,
						ratingAssessmentType: Enums.THREE,
						ratingValue: item?.ratingValue ? item?.ratingValue.toString() : '',
					};
				}),
			};

			const response: any = await dispatch(saveSelfAssessment(requestPayload));
			if (response && response?.status === Enums.STATUS_SUCCESS) {
				if (!saveLater) {
					enqueueSnackbar(`${t('threeSixtyAssessmentSaved')}`, {
						variant: 'success',
						autoHideDuration: 5000,
					});
				} else {
					enqueueSnackbar(`${t('dataSavedSuccess')}`, {
						variant: 'success',
						autoHideDuration: 5000,
					});
				}
				backClicked(true);
			} else {
				enqueueSnackbar(`${t('someErrorOccurred')}`, {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
			setLoader(false);
			setButtonDisabled(false);
		} catch (error) {
			setLoader(false);
			setButtonDisabled(false);
			enqueueSnackbar(`${t('someErrorOccurred')}`, {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const checkButtonIsDisabled = () => {
		const { threeSixtyStatusId, threeSixtyScore } = selectedUserAssessment;
		let isDisabled =
			employeeAssessmentQuestionsDetails &&
			employeeAssessmentQuestionsDetails.length &&
			employeeAssessmentQuestionsDetails.filter((item: any) => {
				return !item.ratingValue || (item.questionsType === 1 && item.ratingValue === '0');
			}).length;

		if (assessmentType === 'add' && threeSixtyStatusId === Enums.ONE && threeSixtyScore && !isDisabled) {
			return false;
		} else {
			return !isFormEdited || isDisabled || buttonDisabled;
		}
	};
	const checkSaveLaterDisabled = () => {
		const { threeSixtyStatusId, threeSixtyScore } = selectedUserAssessment;
		if (assessmentType === 'add' && threeSixtyStatusId === Enums.ONE && threeSixtyScore) {
			return false;
		} else {
			return !isFormEdited || buttonDisabled;
		}
	};
	const isQuestionAvailable = (statusType: number) => {
		const isExist =
			employeeAssessmentQuestionsDetails && employeeAssessmentQuestionsDetails?.length
				? [...employeeAssessmentQuestionsDetails]?.find((record: any) => record?.questionsType === statusType)
				: null;
		return isExist ? true : false;
	};

	return (
		<>
			<div ref={ref}>
				<Box className='page-sub-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn' onClick={() => backClicked(true)}>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2' dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></Typography>
				</Box>
				{nomineeDetails && nomineeDetails.length ? (
					<Box className='perform-assess-content-area'>
						<Box className='assessment-ques-list-area'>
							<TableContainer>
								<Table stickyHeader>
									<TableHead>
										<TableRow className='assessment-table-head'>
											<TableCell>
												<Box className='cell-wrap'>
													<Typography variant='subtitle1'></Typography>
												</Box>
											</TableCell>
											<TableCell>
												<Box className='cell-wrap'>
													<Typography variant='subtitle1'></Typography>
												</Box>
											</TableCell>
											{nomineeDetails && nomineeDetails.length > 0 ? (
												nomineeDetails.map((user: any, index: number) => (
													<TableCell key={`${index}_${user?.employeeId}`}>
														<Box className='cell-wrap'>
															<Box className='user-info'>
																<Box className='user-info-details'>
																	<Box className='user-img'>
																		{user?.imagePath ? (
																			<Avatar src={user?.imagePath} />
																		) : (
																			<Avatar>
																				{getUserName({
																					fullName: '',
																					firstName: user?.firstName,
																					lastName: user?.lastName,
																				})}
																			</Avatar>
																		)}
																	</Box>
																	{(user?.firstName + user?.lastName).length > 40 ? (
																		<Tooltip title={user?.firstName + ' ' + user?.lastName} arrow>
																			<Typography variant='h4'>
																				{(user?.firstName + ' ' + user?.lastName).substring(0, 40)}
																				...
																			</Typography>
																		</Tooltip>
																	) : (
																		<Typography variant='h4'>{`${user?.firstName} ${user?.lastName}`}</Typography>
																	)}
																</Box>
																{!canEdit && assessmentType === 'edit' ? (
																	<OKRButton
																		className='edit-btn'
																		icon={<EditIcon />}
																		title={t('editLabel')}
																		handleClick={() => {
																			setCanEdit(true);
																		}}
																	/>
																) : (
																	<></>
																)}
															</Box>
														</Box>
													</TableCell>
												))
											) : (
												<></>
											)}
										</TableRow>
									</TableHead>
									<TableBody>
										<Fragment>
											<TableRow className='assessment-ques-header'>
												<TableCell colSpan={nomineeDetails.length + 2}>
													{isQuestionAvailable(Enums.ONE) ? (
														<TableRow>
															<TableCell>
																<Box className='cell-wrap'>
																	<Typography variant='subtitle1'>Performance Evaluation Questions</Typography>
																</Box>
															</TableCell>
														</TableRow>
													) : (
														<></>
													)}
												</TableCell>
											</TableRow>
											<TableRow className='assessment-ques-list'>
												<TableCell colSpan={nomineeDetails.length + 2}>
													<Table style={{ width: '100%' }}>
														{employeeAssessmentQuestionsDetails && employeeAssessmentQuestionsDetails?.length ? (
															[...employeeAssessmentQuestionsDetails]
																?.filter((record: any) => record?.questionsType === Enums.ONE)
																.map((rec: any, index: number) => (
																	<>
																		<TableRow key={`${index}_evaluation_ques`} className='assessment-ques-row'>
																			<TableCell>
																				<Box className='cell-wrap'>
																					<Typography className='assessment-preview-index'>{index + 1}</Typography>
																				</Box>
																			</TableCell>
																			<TableCell>
																				<Box className='cell-wrap'>
																					<Typography>{rec?.question}</Typography>
																				</Box>
																			</TableCell>
																			<TableCell>
																				<Box className='cell-wrap'>
																					<Box className='assessment-rating-box'>
																						{(canEdit && assessmentType === 'edit') || assessmentType === 'add' ? (
																							<>
																								<Rating
																									name={`rating_${index}`}
																									value={rec.ratingValue}
																									precision={1}
																									size='large'
																									icon={<StarFilledIcon />}
																									emptyIcon={<StarBorderIcon />}
																									onChange={(e, value) => handleUpdateRating(e, value, rec)}
																									disabled={performanceCycle.status === 3}
																								/>
																								<Typography variant='h6'>
																									{getPerformanceRatings(performanceRatings, rec.ratingValue)}
																								</Typography>
																							</>
																						) : !canEditQuestionsWithRating ? (
																							<>Rating Not Done</>
																						) : rec.ratingValue ? (
																							<Typography variant='h5' className='font-weight-normal'>
																								{getPerformanceRatings(performanceRatings, rec.ratingValue)}
																							</Typography>
																						) : (
																							<></>
																						)}
																					</Box>
																				</Box>
																			</TableCell>
																		</TableRow>
																		<TableRow>
																			<TableCell colSpan={nomineeDetails.length + 2} className='row-space'></TableCell>
																		</TableRow>
																	</>
																))
														) : (
															<></>
														)}
													</Table>
												</TableCell>
											</TableRow>
											<>
												<TableRow className='assessment-ques-header'>
													<TableCell colSpan={nomineeDetails.length + 2}>
														{isQuestionAvailable(Enums.TWO) ? (
															<TableRow>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Typography variant='subtitle1'>Performance Feedback Questions</Typography>
																	</Box>
																</TableCell>
															</TableRow>
														) : (
															<></>
														)}
													</TableCell>
												</TableRow>
												<TableRow className='assessment-ques-list'>
													<TableCell colSpan={nomineeDetails.length + 2}>
														<Table style={{ width: '100%' }}>
															{employeeAssessmentQuestionsDetails && employeeAssessmentQuestionsDetails?.length ? (
																[...employeeAssessmentQuestionsDetails]
																	?.filter((record: any) => record?.questionsType === Enums.TWO)
																	?.map((rec: any, index: number) => (
																		<>
																			<TableRow key={`${index}_feedback_ques`} className='assessment-ques-row'>
																				<TableCell>
																					<Box className='cell-wrap'>
																						<Typography className='assessment-preview-index'>{index + 1}</Typography>
																					</Box>
																				</TableCell>
																				<TableCell>
																					<Box className='cell-wrap'>
																						<Typography>{rec?.question}</Typography>
																					</Box>
																				</TableCell>
																				<TableCell>
																					<Box className='cell-wrap'>
																						{(canEdit && assessmentType === 'edit') || assessmentType === 'add' ? (
																							<TextareaAutosize
																								className='response-input-field'
																								aria-label='minimum height'
																								minRows={3}
																								placeholder='Write your response'
																								onChange={(e) => handleFeedbackUpdate(e, e?.target?.value, rec)}
																								name={'feedback' + index}
																								value={rec.ratingValue}
																								disabled={performanceCycle.status === 3}
																							/>
																						) : !canEditQuestionsWithRating ? (
																							<>Rating Not Done</>
																						) : rec.ratingValue ? (
																							<Typography variant='h5' className='font-weight-normal'>
																								{rec.ratingValue}
																							</Typography>
																						) : (
																							<></>
																						)}
																					</Box>
																				</TableCell>
																			</TableRow>
																			<TableRow>
																				<TableCell
																					colSpan={nomineeDetails.length + 2}
																					className='row-space'
																				></TableCell>
																			</TableRow>
																		</>
																	))
															) : (
																<></>
															)}
														</Table>
													</TableCell>
												</TableRow>
											</>
										</Fragment>
									</TableBody>
								</Table>
							</TableContainer>
							{canEditQuestionsWithRating ? (
								<Box className='assessment-table-footer'>
									<Box className='assessment-notes-txt'>
										<Typography variant='h6' className='font-weight-normal'>
											{t('Note: You can not modify your responses after submitting.')}
										</Typography>
										<Typography variant='h6' className='font-weight-normal'>
											{t('Your manager and HR will be able to see your assessment responses.')}
										</Typography>
									</Box>
									{employeeAssessmentQuestionsDetails &&
									employeeAssessmentQuestionsDetails.length &&
									(assessmentType === 'add' || assessmentType === 'edit') ? (
										<Box className='assessment-footer-action'>
											<OKRButton
												handleClick={(e) => handleSubmitAssessment(true)}
												className='btn-link'
												icon={<DraftIcon />}
												id={'btn-save'}
												text={t('saveSubmitLater')}
												disabled={checkSaveLaterDisabled()}
											/>
											<OKRButton
												handleClick={(e) => handleSubmitAssessment(false)}
												className='btn-primary'
												id={'btn-save'}
												text={'Submit'}
												disabled={checkButtonIsDisabled()}
												buttonType={'disableButtonTooltip'}
											/>
										</Box>
									) : (
										// employeeAssessmentQuestionsDetails &&
										//   employeeAssessmentQuestionsDetails.length &&
										//   assessmentType === 'edit' &&
										//   canEdit ? (
										// 	<>
										// 		<OKRButton
										// 			handleClick={(e) => handleSubmitAssessment(false)}
										// 			className='btn-primary'
										// 			id={'btn-save'}
										// 			text={'Submit'}
										// 			disabled={!isFormEdited || checkButtonIsDisabled() || buttonDisabled}
										// 			buttonType={'disableButtonTooltip'}
										// 		/>
										// 	</>
										// ) :
										<></>
									)}
								</Box>
							) : (
								<></>
							)}
						</Box>
					</Box>
				) : (
					<></>
				)}
			</div>
			{modalProps.open && (
				<AlertDialog
					message={t('checkinUnsavedMessage')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
