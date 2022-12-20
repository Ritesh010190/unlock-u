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

export const MultipleAssessment = (props: any) => {
	const { multipleAssessmentResponse } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [questionList, setQuestionList] = useState<any>({});
	const [multipleAssessResponse, setMultipleAssessResponse] = useState<any>([]);
	const [employeeList, setEmployeeList] = useState<any>([]);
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
		let empoyeeId = dataObj[questionIndex].employeeDetailsResponse.employeeId;
		if (type === 'feedback') {
			if (
				multipleAssessmentResponse[questionIndex].employeeAssessmentQuestionResponse[indexRating].ratingValue !== value
			) {
				setMultipleAssessResponse(dataObj);
				saveRatingAndFeedback(item, empoyeeId);
			}
		} else {
			setMultipleAssessResponse(dataObj);
			saveRatingAndFeedback(item, empoyeeId);
		}
	};

	const handleFeedbackUpdate = (e: any, value: any, item: any, questionIndex: number, index: number) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestionResponse[index].ratingValue = value;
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

	return (
		<>
			<Box>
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
							<Table>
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
														{`${user?.firstName} ${user?.lastName}`}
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
																			{values.employeeAssessmentQuestionResponse.map(
																				(item: any, indexRating: number) => (
																					<Box className='cell-wrap'>
																						{question.performanceRoleLinkedFormDetailsId ===
																							item.performanceRoleLinkedFormDetailsId && (
																							<Box className='assessment-rating-box'>
																								<Rating
																									name={
																										'rating' + item.ratingAssessmentId + indexRating + questionIndex
																									}
																									// defaultValue={0}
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
																						)}
																					</Box>
																				)
																			)}
																		</TableCell>
																	))}
															</TableRow>
														</>
													))}
											</TableCell>
										</TableRow>
									</Fragment>
								</TableBody>
							</Table>
						</TableContainer>
						{/* <Box className='assessment-footer-action'>
                            <Typography variant='h6' className='font-weight-normal'>
                                Note: You can modify your responses multiple before submitting. Your manager and HR will be able to see
                                your assessment responses..
                            </Typography>
                            <OKRButton className='btn-primary' id={'btn-save'} text={'Submit'} />
                        </Box> */}
					</Box>
				</Box>

				{/* <Box className='employeeRow'>
					{employeeList &&
						employeeList.length > 0 &&
						employeeList.map((user: any, index: number) => (
							<Box key={index}>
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
								{`${user?.firstName} ${user?.lastName}`}
							</Box>
						))}
				</Box> */}
			</Box>

			{/* <Box className='assessmentQuestion'>
				<Box>
					<Typography>Performance Evaculation questions</Typography>
					<Box className='evaculationQUestions'>
						{questionList?.ratingQuestions &&
							questionList?.ratingQuestions.length &&
							questionList.ratingQuestions.map((question: any, index: number) => (
								<>
									<Box key={index} className='questions'>
										<Box>{question.question}</Box>
									</Box>
									<Box className='employeeList'>
										{multipleAssessResponse.length > 0 &&
											multipleAssessResponse.map((values: any, questionIndex: number) => (
												<Box>
													{values.employeeAssessmentQuestionResponse.map((item: any, indexRating: number) => (
														<Box>
															{question.performanceRoleLinkedFormDetailsId ===
																item.performanceRoleLinkedFormDetailsId && (
																<Box>
																	<Rating
																		name={'rating' + item.ratingAssessmentId + indexRating + questionIndex}
																		// defaultValue={0}
																		value={item.ratingValue}
																		precision={1}
																		onChange={(e, value) => {
																			handleUpdateRating(e, value, item, questionIndex, indexRating);
																		}}
																	/>
																</Box>
															)}
														</Box>
													))}
												</Box>
											))}
									</Box>
								</>
							))}
					</Box>
				</Box>
				{questionList?.feedbackQuestions?.length > 0 ? (
					<Box>
						<Typography>Performance Feedback questions</Typography>
						<Box className='evaculationQUestions'>
							{questionList?.feedbackQuestions &&
								questionList?.feedbackQuestions.length &&
								questionList.feedbackQuestions.map((question: any, index: number) => (
									<>
										<Box key={index} className='questions'>
											<Box key={index}>{question.question}</Box>
										</Box>
										<Box className='employeeList'>
											{multipleAssessResponse.length > 0 &&
												multipleAssessResponse.map((values: any, questionIndex: number) => (
													<>
														{values.employeeAssessmentQuestionResponse.map((item: any, indexRating: number) => (
															<Box>
																{question.performanceRoleLinkedFormDetailsId ===
																	item.performanceRoleLinkedFormDetailsId && (
																	<Box>
																		<textarea
																			onChange={(e) =>
																				handleFeedbackUpdate(e, e.target.value, item, questionIndex, indexRating)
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
																	</Box>
																)}
															</Box>
														))}
													</>
												))}
										</Box>
									</>
								))}
						</Box>
					</Box>
				) : (
					<></>
				)}
			</Box> */}
		</>
	);
};
