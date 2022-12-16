import { Avatar, Box, Button, Typography } from '@material-ui/core';
import React, { useState, useEffect, Fragment } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { Rating } from '@material-ui/lab';
import { getUserName } from '../../../config/utils';

export const MultipleAssessment = (props: any) => {
	const { multipleAssessmentResponse } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const [questionList, setQuestionList] = useState<any>({});
	const [multipleAssessResponse, setMultipleAssessResponse] = useState<any>([]);
	const [employeeList, setEmployeeList] = useState<any>([]);

	useEffect(() => {
		if (multipleAssessmentResponse.length) {
			let ratingQuestions: any = [];
			let feedbackQuestions: any = [];
			let getRatingQuestion = multipleAssessmentResponse.filter((question: any, index: number) => {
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
			let getEmployees = multipleAssessmentResponse.map((data: any) => {
				return data.employeeDetailsResponse;
			});
			setEmployeeList(getEmployees);
			setQuestionList({
				ratingQuestions: ratingQuestions,
				feedbackQuestions: feedbackQuestions,
			});
			setMultipleAssessResponse(multipleAssessmentResponse);
		}
	}, [multipleAssessmentResponse]);

	useEffect(() => {
		console.log(questionList);
	}, [questionList]);

	const handleUpdateRating = (e: any, value: any, item: any, questionIndex: number, index: number) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestionResponse[index].ratingValue = value;
		setMultipleAssessResponse(dataObj);
	};

	return (
		<>
			<Box>
				<Button onClick={props.handleBack}>Back</Button> Manager Assessment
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
												multipleAssessResponse.map((values: any) => (
													<>
														{values.employeeAssessmentQuestionResponse.map((item: any) => (
															<Box>
																{question.performanceRoleLinkedFormDetailsId ===
																	item.performanceRoleLinkedFormDetailsId && (
																	<Box>
																		<textarea value={item.ratingValue} />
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
