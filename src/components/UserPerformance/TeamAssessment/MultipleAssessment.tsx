import {
	Avatar,
	Box,
	Button,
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
import React, { useState, useEffect, Fragment, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { checkUnSavePopUpVisible, getPerformanceRatings, getUserName } from '../../../config/utils';
import { saveRatingFeedbackAPI } from '../../../services/OkrService';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { OKRButton } from '../../Common/OKRButton';
import AlertDialog from '../../Common/Dialog';
import { resetTeamAssessmentList, saveMultipleEmployeesRating } from '../../../action/perform';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import _ from 'lodash';
import { DraftIcon } from '../../../config/svg/CommonSvg';
import { ratingLabels } from '../../../config/constant';

export const MultipleAssessment = (props: any) => {
	const { multipleAssessmentResponse, performanceCycle, performanceRoleId, performanceRatings } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [questionList, setQuestionList] = useState<any>({});
	const [multipleAssessResponse, setMultipleAssessResponse] = useState<any>([]);
	const [employeeList, setEmployeeList] = useState<any>([]);
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		message: '',
	});
	const ratingLabelsData: any = ratingLabels;
	const [isFormEdited, setIsFormEdited] = useState<any>(false);
	const [submitMode, setSubmitMode] = useState<any>(null);
	const [validData, setValidData] = useState<any>(false);
	const { enqueueSnackbar } = useSnackbar();
	const [modalManagerAssessmentProps, setModalManagerAssessmentProps] = useState<any>({ open: false, message: '' });
	const ref = useRef<any>(null);
	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
		return () => {
			document.removeEventListener('click', handleClickOutside, true);
		};
	}, [isFormEdited]);
	useEffect(() => {
		if (multipleAssessmentResponse.length) {
			let ratingQuestions: any = [];
			let feedbackQuestions: any = [];
			let responseData = JSON.parse(JSON.stringify(multipleAssessmentResponse));
			let getRatingQuestion = responseData.filter((question: any, index: number) => {
				if (index === 0) {
					question.employeeAssessmentQuestionResponse.filter((item: any) => {
						if (item.questionsType === 1) {
							ratingQuestions.push(item);
							return item;
						} else if (item.questionsType === 2) {
							feedbackQuestions.push(item);
							return item;
						}
					});
				}
				// return findQues;
			});
			let getEmployees = responseData.map((data: any) => {
				return data.employeeDetailsResponse;
			});
			setEmployeeList(getEmployees);
			setQuestionList({
				ratingQuestions: ratingQuestions,
				feedbackQuestions: feedbackQuestions,
			});
			let statuses: any = [];
			let findStatusRecord = multipleAssessmentResponse.filter((item: any, index: any) => {
				if (item.employeeAssessmentQuestionResponse[0].status) {
					statuses.push(item.employeeAssessmentQuestionResponse[0].status);
				}
			});
			if (statuses.includes(1)) {
				setSubmitMode(false);
			} else {
				setSubmitMode(true);
			}
			setMultipleAssessResponse(responseData);
		}
	}, [multipleAssessmentResponse]);

	useEffect(() => {
		if (isFormEdited) {
			if (multipleAssessResponse.length) {
				let ratingBlank: any = [];
				let findData = multipleAssessResponse.map((item: any) => {
					let findRating = item.employeeAssessmentQuestionResponse.map((ques: any) => {
						if (ques.questionsType === 1) {
							if (!ques.ratingValue || ques.ratingValue === '0') {
								ratingBlank.push(ques);
								return ques;
							}
						} else {
							if (!ques.ratingValue) {
								ratingBlank.push(ques);
								return ques;
							}
						}
					});
				});
				if (ratingBlank.length) {
					setValidData(false);
				} else {
					setValidData(true);
				}
			}
		}
	}, [multipleAssessResponse]);

	const handleClickOutside = (event: any) => {
		if (
			ref.current &&
			(!ref.current?.contains(event.target) || event.target.id === 'back-btn') &&
			checkUnSavePopUpVisible(event) &&
			isFormEdited
		) {
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0) {
				// || !dialogDiv[0].contains(event.target)) {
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
	const handleUpdateRating = (
		e: any,
		value: any,
		item: any,
		questionIndex: number,
		indexRating: number,
		type?: any
	) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestionResponse[indexRating].ratingValue = value;
		// let empoyeeId = dataObj[questionIndex].employeeDetailsResponse.employeeId;
		setIsFormEdited(true);
		setMultipleAssessResponse(dataObj);
		// if (type === 'feedback') {
		// 	if (
		// 		multipleAssessmentResponse[questionIndex].employeeAssessmentQuestionResponse[indexRating].ratingValue !== value
		// 	) {
		// 		setMultipleAssessResponse(dataObj);
		// 		saveRatingAndFeedback(item, empoyeeId);
		// 	}
		// } else {
		// 	setMultipleAssessResponse(dataObj);
		// 	saveRatingAndFeedback(item, empoyeeId);
		// }
	};

	const handleFeedbackUpdate = (e: any, value: any, item: any, questionIndex: number, index: number) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestionResponse[index].ratingValue = value;
		setIsFormEdited(true);
		setMultipleAssessResponse(dataObj);
		// saveRatingAndFeedback(item);
	};

	const saveRatingAndFeedback = async (item: any, empoyeeId: any) => {
		let data = {
			ratingAssessmentId: item.ratingAssessmentId,
			performanceRoleLinkedFormDetailsId: item.performanceRoleLinkedFormDetailsId,
			ratingValue: item.ratingValue.toString(),
			ratingAssessmentType: 2,
			employeeId: empoyeeId,
			performanceCycleId: 1,
		};
		let saveRatingResponse: any = await saveRatingFeedbackAPI(data);
		if (saveRatingResponse && saveRatingResponse.data.status === 200) {
			enqueueSnackbar(`${t('Data Saved Successfully')}`, {
				variant: 'success',
				autoHideDuration: 5000,
			});
		} else {
			const responseAPI = saveRatingResponse.data.messageList;
			const keys = Object.keys(responseAPI);
			const messages = keys.map((item) => responseAPI[item]);
			enqueueSnackbar(messages, {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};

	const handleMNgerRatingAlertCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			dispatch(showLoader(true));
			handleAPICall(modalManagerAssessmentProps?.saveDataObj, modalManagerAssessmentProps?.type);
			setModalManagerAssessmentProps({ open: false, message: '' });
		} else {
			setModalManagerAssessmentProps({ open: false, message: '' });
		}
	};

	const handleUnsavedCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (modalProps.module === 'submitTeamAssessment') {
			if (type === 1) {
				handleSubmit('submit');
			}
		} else {
			if (type === 1) {
				props.handleBack();
			}
		}
		setModalProps({
			open: false,
			message: '',
		});
	};

	const handleBackButton = () => {
		if (isFormEdited) {
			setModalProps({
				open: true,
				message: t('unSavedItemAlert'),
			});
		} else {
			props.handleBack();
		}
	};

	const handleSubmit = (type: string) => {
		let copyData = [...multipleAssessResponse];
		const isShowAlert: any = [];
		let saveDataObj = copyData.map((item: any, index: number) => {
			let questionData = item.employeeAssessmentQuestionResponse.map((ques: any) => {
				if (ques?.status === Enums.TWO) {
					isShowAlert.push(item);
				}
				return {
					...ques,
					status: type === 'submit' ? 2 : 1,
					employeeId: item.employeeDetailsResponse.employeeId,
					ratingAssessmentType: 2,
					ratingValue: ques.ratingValue.toString(),
					performanceCycleId: props.performanceCycleId,
				};
			});
			return questionData;
		});
		if (isShowAlert && isShowAlert.length) {
			setModalManagerAssessmentProps({ open: true, message: t('isManagerGaveRating'), saveDataObj, type });
		} else {
			dispatch(showLoader(true));
			handleAPICall(saveDataObj, type);
		}
	};

	const handleAPICall = async (saveDataObj: any, type: string) => {
		try {
			let flatArray = _.flatten(saveDataObj);
			setIsFormEdited(false);
			setValidData(false);
			let response: any = await dispatch(saveMultipleEmployeesRating(flatArray));
			if (response.data.status === Enums.STATUS_SUCCESS) {
				dispatch(showLoader(false));
				dispatch(resetTeamAssessmentList());
				setIsFormEdited(false);
				props.handleBack();
				props.getTeamAssessList(performanceRoleId);
				if (type === 'submit') {
					enqueueSnackbar(`${t('managerAssessmentSaved')}`, {
						variant: 'success',
						autoHideDuration: 5000,
					});
				} else {
					enqueueSnackbar(`${t('dataSavedSuccess')}`, {
						variant: 'success',
						autoHideDuration: 5000,
					});
				}
			} else {
				if (response?.data?.messageList) {
					if (response?.data?.messageList.message) {
						enqueueSnackbar(`${response?.data?.messageList.message}`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					} else {
						const responseAPI = response?.data?.messageList;
						const keys = Object.keys(responseAPI);
						const messages = keys.map((item) => responseAPI[item]);
						enqueueSnackbar(`${messages}`, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					}
				}
			}
		} catch (e) {}
	};

	const handleSubmitAssessment = (type: any) => {
		handleSubmit(type);
	};

	const handleSaveSubmitLater = () => {
		//console.log('handleSaveSubmitLater');
	};

	return (
		<>
			<div ref={ref}>
				<Box className='page-sub-head'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Link id='back-btn' onClick={handleBackButton}>
								<BackArrow /> {t('back')}
							</Link>
						</Typography>
					</Box>
					<Typography variant='h2'>{t('managerAssessment')}</Typography>
				</Box>
				{employeeList && employeeList.length > 0 && (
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
											{employeeList &&
												employeeList.length > 0 &&
												employeeList.map((user: any, index: number) => (
													<TableCell key={index}>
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
																	{user?.firstName &&
																	user?.lastName &&
																	`${user?.firstName} ${user?.lastName}`.length > 22 ? (
																		<Tooltip arrow title={`${user?.firstName} ${user?.lastName}`} aria-label='Email'>
																			<Typography variant='h4'>
																				{`${user?.firstName} ${user?.lastName}`.substring(0, 22)}...
																			</Typography>
																		</Tooltip>
																	) : (
																		<Typography>{`${user?.firstName} ${user?.lastName}`}</Typography>
																	)}
																</Box>
															</Box>
														</Box>
													</TableCell>
												))}
										</TableRow>
									</TableHead>
									<TableBody>
										<Fragment>
											<TableRow className='assessment-ques-header'>
												<TableCell colSpan={employeeList.length + 2}>
													<TableRow>
														<TableCell>
															<Box className='cell-wrap'>
																<Typography variant='subtitle1'>Performance Evaluation Questions</Typography>
															</Box>
														</TableCell>
													</TableRow>
												</TableCell>
											</TableRow>
											<TableRow className='assessment-ques-list'>
												<TableCell colSpan={employeeList.length + 2}>
													<Table style={{ width: '100%' }}>
														{questionList?.ratingQuestions &&
															questionList?.ratingQuestions.length &&
															questionList.ratingQuestions.map((question: any, index: number) => (
																<>
																	<TableRow key={index} className='assessment-ques-row'>
																		<TableCell>
																			<Box className='cell-wrap'>
																				<Typography className='assessment-preview-index'>{index + 1}</Typography>
																				{/* <Typography>{question.question}</Typography> */}
																			</Box>
																		</TableCell>
																		<TableCell>
																			<Box className='cell-wrap'>
																				{/* <Typography className='assessment-preview-index'>{index + 1}</Typography> */}
																				<Typography>{question.question}</Typography>
																			</Box>
																		</TableCell>

																		{multipleAssessResponse.length > 0 &&
																			multipleAssessResponse.map((values: any, questionIndex: number) => (
																				<TableCell>
																					<Box className='cell-wrap'>
																						{values.employeeAssessmentQuestionResponse.map(
																							(item: any, indexRating: number) =>
																								question.performanceRoleLinkedFormDetailsId ===
																									item.performanceRoleLinkedFormDetailsId && (
																									<Box className='assessment-rating-box'>
																										<Rating
																											name={
																												'rating' + item.ratingAssessmentId + indexRating + questionIndex
																											}
																											value={item.ratingValue}
																											precision={1}
																											size='large'
																											icon={<StarFilledIcon />}
																											emptyIcon={<StarBorderIcon />}
																											onChange={(e, value) => {
																												handleUpdateRating(e, value, item, questionIndex, indexRating);
																												setIsFormEdited(true);
																											}}
																											disabled={performanceCycle.status === 3}
																										/>
																										{item.ratingValue !== null && (
																											<Typography variant='h6'>
																												{getPerformanceRatings(performanceRatings, item.ratingValue)}
																											</Typography>
																										)}
																									</Box>
																								)
																						)}
																					</Box>
																				</TableCell>
																			))}
																	</TableRow>
																	<TableRow>
																		<TableCell colSpan={employeeList.length + 2} className='row-space'></TableCell>
																	</TableRow>
																</>
															))}
													</Table>
												</TableCell>
											</TableRow>
											{questionList?.feedbackQuestions && questionList?.feedbackQuestions.length > 0 && (
												<>
													<TableRow className='assessment-ques-header'>
														<TableCell colSpan={employeeList.length + 2}>
															<TableRow>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Typography variant='subtitle1'>Performance Feedback Questions</Typography>
																	</Box>
																</TableCell>
															</TableRow>
														</TableCell>
													</TableRow>
													<TableRow className='assessment-ques-list'>
														<TableCell colSpan={employeeList.length + 2}>
															<Table style={{ width: '100%' }}>
																{questionList?.feedbackQuestions &&
																	questionList?.feedbackQuestions.length &&
																	questionList?.feedbackQuestions.map((question: any, index: number) => (
																		<>
																			<TableRow key={index} className='assessment-ques-row'>
																				<TableCell>
																					<Box className='cell-wrap'>
																						<Typography className='assessment-preview-index'>{index + 1}</Typography>
																						{/* <Typography>{question.question}</Typography> */}
																					</Box>
																				</TableCell>
																				<TableCell>
																					<Box className='cell-wrap'>
																						{/* <Typography className='assessment-preview-index'>{index + 1}</Typography> */}
																						<Typography>{question.question}</Typography>
																					</Box>
																				</TableCell>
																				{multipleAssessResponse.length > 0 &&
																					multipleAssessResponse.map((values: any, questionIndex: number) => (
																						<TableCell>
																							<Box className='cell-wrap'>
																								{values.employeeAssessmentQuestionResponse.map(
																									(item: any, indexRating: number) =>
																										question.performanceRoleLinkedFormDetailsId ===
																											item.performanceRoleLinkedFormDetailsId && (
																											<TextareaAutosize
																												className='response-input-field'
																												aria-label='minimum height'
																												minRows={3}
																												placeholder='Write your response'
																												onChange={(e) =>
																													handleFeedbackUpdate(
																														e,
																														e.target.value,
																														item,
																														questionIndex,
																														indexRating
																													)
																												}
																												// onBlur={(e) =>
																												// 	handleUpdateRating(
																												// 		e,
																												// 		e.target.value,
																												// 		item,
																												// 		questionIndex,
																												// 		indexRating,
																												// 		'feedback'
																												// 	)
																												// }
																												name={'feedback' + indexRating}
																												value={item.ratingValue}
																												disabled={performanceCycle.status === 3}
																											/>
																										)
																								)}
																							</Box>
																						</TableCell>
																					))}
																			</TableRow>
																			<TableRow>
																				<TableCell colSpan={employeeList.length + 2} className='row-space'></TableCell>
																			</TableRow>
																		</>
																	))}
															</Table>
														</TableCell>
													</TableRow>
												</>
											)}
										</Fragment>
									</TableBody>
								</Table>
							</TableContainer>
							<Box className='assessment-table-footer'>
								<Box className='assessment-notes-txt'>
									<Typography variant='h6' className='font-weight-normal'>
										{t('assessmentNoteText')}
									</Typography>
								</Box>
								<Box className='assessment-footer-action'>
									<OKRButton
										disabled={!isFormEdited}
										handleClick={(e) => handleSubmitAssessment('save')}
										className='btn-link'
										icon={<DraftIcon />}
										id={'btn-save'}
										text={t('saveSubmitLater')}
									/>
									<OKRButton
										disabled={!validData}
										handleClick={(e) => handleSubmitAssessment('submit')}
										className='btn-primary'
										id={'btn-save'}
										text={'Submit'}
										// buttonType={'disableButtonTooltip'}
										title={!validData && t('validateAssessment')}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
				)}
			</div>
			{modalProps.open && (
				<AlertDialog
					message={t('checkinUnsavedMessage')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}

			{modalManagerAssessmentProps.open && (
				<AlertDialog
					module='organization'
					message={modalManagerAssessmentProps.message}
					handleCloseModal={handleMNgerRatingAlertCloseModal}
					modalOpen={modalManagerAssessmentProps.open}
				/>
			)}
		</>
	);
};
