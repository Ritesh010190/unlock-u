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
} from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { getUserName } from '../../../config/utils';
import { saveRatingFeedbackAPI } from '../../../services/OkrService';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { OKRButton } from '../../Common/OKRButton';
import AlertDialog from '../../Common/Dialog';

export const MultipleAssessment = (props: any) => {
	const { multipleAssessmentResponse } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [questionList, setQuestionList] = useState<any>({});
	const [multipleAssessResponse, setMultipleAssessResponse] = useState<any>([]);
	const [employeeList, setEmployeeList] = useState<any>([]);
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		message: '',
	});
	const [isFormEdited, setIsFormEdited] = useState<any>(false);
	const { enqueueSnackbar } = useSnackbar();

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
			setMultipleAssessResponse(responseData);
		}
	}, [multipleAssessmentResponse]);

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

	const handleUnsavedCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (modalProps.module === 'submitTeamAssessment') {
			if (type === 1) {
				handleSubmit();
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

	const handleSubmit = () => {
		console.log('Submit called');
	};

	const handleSubmitAssessment = () => {
		let findStatusRecord = multipleAssessResponse.filter((item: any, index: any) => {
			if (item.employeeAssessmentQuestionResponse[0].ratingValue === '5') {
				//Summitted
				return item.employeeDetailsResponse;
			}
		});
		if (findStatusRecord.length) {
			setModalProps({
				open: true,
				message: t('teamAssessStatus'),
				module: 'submitTeamAssessment',
			});
		} else {
			handleSubmit();
		}
	};

	const handleSaveSubmitLater = () => {
		console.log('handleSaveSubmitLater');
	};

	return (
		<>
			<Box className='page-sub-head'>
				<Box className='back-to-main'>
					<Typography variant='body2'>
						<Link id='back-btn' onClick={props.handleBack}>
							<BackArrow /> {t('back')}
						</Link>
					</Typography>
				</Box>
				<Typography variant='h2'>{t('managerAssessment')}</Typography>
			</Box>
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
									{employeeList &&
										employeeList.length > 0 &&
										employeeList.map((user: any, index: number) => (
											<TableCell key={index}>
												<Box className='cell-wrap'>
													<Box className='user-info'>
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
														<Box className='user-info-details'>
															<Typography>{`${user?.firstName} ${user?.lastName}`}</Typography>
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
										<TableCell colSpan={employeeList.length + 1}>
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
										<TableCell colSpan={employeeList.length + 1}>
											<Table style={{ width: '100%' }}>
												{questionList?.ratingQuestions &&
													questionList?.ratingQuestions.length &&
													questionList.ratingQuestions.map((question: any, index: number) => (
														<>
															<TableRow key={index} className='assessment-ques-row'>
																<TableCell>
																	<Box className='cell-wrap'>
																		<Typography className='assessment-preview-index'>{index + 1}</Typography>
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
																									}}
																								/>
																							</Box>
																						)
																				)}
																			</Box>
																		</TableCell>
																	))}
															</TableRow>
															<TableRow>
																<TableCell colSpan={employeeList.length + 1} className='row-space'></TableCell>
															</TableRow>
														</>
													))}
											</Table>
										</TableCell>
									</TableRow>
									{questionList?.feedbackQuestions && questionList?.feedbackQuestions.length > 0 && (
										<>
											<TableRow className='assessment-ques-header'>
												<TableCell colSpan={employeeList.length + 1}>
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
												<TableCell colSpan={employeeList.length + 1}>
													<Table style={{ width: '100%' }}>
														{questionList?.feedbackQuestions &&
															questionList?.feedbackQuestions.length &&
															questionList?.feedbackQuestions.map((question: any, index: number) => (
																<>
																	<TableRow key={index} className='assessment-ques-row'>
																		<TableCell>
																			<Box className='cell-wrap'>
																				<Typography className='assessment-preview-index'>{index + 1}</Typography>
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
																										onBlur={(e) =>
																											handleUpdateRating(
																												e,
																												e.target.value,
																												item,
																												questionIndex,
																												indexRating,
																												'feedback'
																											)
																										}
																										name={'feedback' + indexRating}
																										value={item.ratingValue}
																									/>
																								)
																						)}
																					</Box>
																				</TableCell>
																			))}
																	</TableRow>
																	<TableRow>
																		<TableCell colSpan={employeeList.length + 1} className='row-space'></TableCell>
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
								Note: You can modify your responses multiple before submitting. Your manager and HR will be able to see
								your assessment responses..
							</Typography>
						</Box>
						<Box className='assessment-footer-action'>
							<OKRButton
								disabled={!isFormEdited}
								handleClick={handleSubmitAssessment}
								className='btn-primary'
								id={'btn-save'}
								text={'Submit'}
							/>
							<OKRButton
								disabled={!isFormEdited}
								handleClick={handleSaveSubmitLater}
								className='btn-primary'
								id={'btn-save'}
								text={'Save and Submit Later'}
							/>
						</Box>
					</Box>
				</Box>
			</Box>

			{modalProps.open && (
				<AlertDialog
					module='organization'
					message={modalProps.message}
					handleCloseModal={handleUnsavedCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
