import { Avatar, Box, Button, Link, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { getUserName } from '../../../config/utils';
import { saveRatingFeedbackAPI } from '../../../services/OkrService';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../config/svg/GlobalSvg';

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

	const handleUpdateRating = (e: any, value: any, item: any, questionIndex: number, index: number, type?: any) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestionResponse[index].ratingValue = value;
		let empoyeeId = dataObj[questionIndex].employeeDetailsResponse.employeeId;
		if (type === 'feedback') {
			if (multipleAssessmentResponse[questionIndex].employeeAssessmentQuestionResponse[index].ratingValue !== value) {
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
				<Box className='employeeRow'>
					<Box></Box>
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
				</Box>
			</Box>

			<Box className='assessmentQuestion'>
				<Box>
					<Typography>Performance Evaculation questions</Typography>
					<Box className='evaculationQUestions'>
						{questionList?.ratingQuestions &&
							questionList?.ratingQuestions.length &&
							questionList.ratingQuestions.map((question: any, index: number) => (
								<>
									<Box key={index} className='questions'>
										<Box key={index}>{question.question}</Box>
									</Box>
									<Box className='employeeList'>
										{multipleAssessResponse.length > 0 &&
											multipleAssessResponse.map((values: any, questionIndex: number) => (
												<Box key={questionIndex}>
													{values.employeeAssessmentQuestionResponse.map((item: any, indexRating: number) => (
														<Box key={indexRating}>
															{question.performanceRoleLinkedFormDetailsId ===
																item.performanceRoleLinkedFormDetailsId && (
																<Box>
																	<Rating
																		key={questionIndex}
																		name={'name' + questionIndex}
																		defaultValue={0}
																		value={item.ratingValue}
																		// getLabelText={(value) => `${value} Heart${value !== 1 ? 's' : ''}`}
																		precision={1}
																		onChange={(e, value) =>
																			handleUpdateRating(e, value, item, questionIndex, indexRating)
																		}
																		// disabled={disable}
																		// onChangeActive={(_event, newHover) => {
																		// 	setHover(newHover);
																		// }}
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
			</Box>
		</>
	);
};
