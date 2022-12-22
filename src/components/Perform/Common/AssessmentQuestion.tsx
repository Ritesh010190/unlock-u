import React, { useState, useEffect, Fragment } from 'react';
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
import '../../../styles/pages/perform/performanceAssessment.scss';
import { AlertInfoIcon, DraftIcon } from '../../../config/svg/CommonSvg';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../Common/OKRButton';
import { BottomArrowIcon } from '../../../config/svg/CommonSvgIcon';
import { Rating } from '@material-ui/lab';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { useSnackbar } from 'notistack';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { getUserName } from '../../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import { saveSelfAssessment } from '../../../action/perform';

export const AssessmentQuestion = (props: any) => {
	const { t } = useTranslation();
	const { employeeAssessmentResponse } = props;
	const [questionList, setQuestionList] = useState<any>({});
	const [multipleAssessResponse, setMultipleAssessResponse] = useState<any>([]);
	const [employeeList, setEmployeeList] = useState<any>([]);
	const { enqueueSnackbar } = useSnackbar();
	const dispatch = useDispatch();
	const [finalRatingList, setFinalRatingList] = React.useState<any>([]);
	const { performanceCycle } = useSelector((state: any) => state.performReducer);
	const [hover, setHover] = React.useState<number>(-1);

	useEffect(() => {
		if (employeeAssessmentResponse) {
			let ratingQuestions: any = [];
			let feedbackQuestions: any = [];
			let responseData = JSON.parse(JSON.stringify(employeeAssessmentResponse));
			let getRatingQuestion = responseData.filter((question: any, index: number) => {
				if (index === 0) {
					question.employeeAssessmentQuestions.filter((item: any) => {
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
			setQuestionList({
				ratingQuestions: ratingQuestions,
				feedbackQuestions: feedbackQuestions,
			});
			setMultipleAssessResponse(responseData);
		}
	}, [employeeAssessmentResponse]);

	const handleUpdateRating = (
		e: any,
		value: any,
		item: any,
		questionIndex: number,
		indexRating: number,
		type?: any
	) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestions[indexRating].ratingValue = value;
		//let empoyeeId = dataObj[questionIndex].employeeDetailsResponse.employeeId;
		if (type === 'feedback') {
			if (employeeAssessmentResponse[questionIndex].employeeAssessmentQuestions[indexRating].ratingValue !== value) {
				setMultipleAssessResponse(dataObj);
				//saveRatingAndFeedback(item, empoyeeId);
			}
		} else {
			setMultipleAssessResponse(dataObj);
			//saveRatingAndFeedback(item, empoyeeId);
		}
	};

	const handleFeedbackUpdate = (e: any, value: any, item: any, questionIndex: number, index: number) => {
		let dataObj: any = [...multipleAssessResponse];
		dataObj[questionIndex].employeeAssessmentQuestions[index].ratingValue = value;
		setMultipleAssessResponse(dataObj);
		// saveRatingAndFeedback(item);
	};

	const saveRating = async () => {
		dispatch(showLoader(true));
		let data = {
			ratingAssessmentId: employeeAssessmentResponse[0].ratingAssessmentId,
			employeeId: employeeAssessmentResponse[0].employeeId,
			reportingTo: employeeAssessmentResponse[0].reportingTo,
			performanceCycleId: performanceCycle?.performanceCycleId,
			isRequestOneToOneDone: employeeAssessmentResponse[0].isRequestOneToOne,
			isSelfAssessmentDone: employeeAssessmentResponse[0].isSelfAssessmentDone,
			selfAssessmentScore: employeeAssessmentResponse[0].selfAssessmentScore,
			isManagerAssessmentDone: employeeAssessmentResponse[0].isManagerAssessmentDone,
			managerSelfAssessmentScore: employeeAssessmentResponse[0].managerAssessmentScore,
			commitedOkrScore: employeeAssessmentResponse[0].okrScore,
			finalRatingId: employeeAssessmentResponse[0].finalRatingId,
			finalScore: employeeAssessmentResponse[0].finalScore,
			status: employeeAssessmentResponse[0].status,
			selfRatingAssessmentDetailRequest: multipleAssessResponse[0].employeeAssessmentQuestions.map((item: any) => {
				return {
					...item,
					ratingAssessmentType: 1,
					ratingValue: item.ratingValue + '',
				};
			}),
		};
		let response: any = await dispatch(saveSelfAssessment(data));
		if (response.data.status === Enums.STATUS_SUCCESS) {
			dispatch(showLoader(false));
			props.getEmployeeList();
		}
	};
	const labels: any = {
		1: 'Poor',
		2: 'Unsatisfied',
		3: 'Satisfied',
		4: 'Very Satisfied',
		5: 'Outstanding',
	};
	const IconContainer = (props: any) => {
		const { value, ...other } = props;
		return <span {...other} />;
	};

	return (
		<>
			<Box className='page-sub-head'>
				{/*<Box className='back-to-main'>
				<Typography variant='body2'>
					<Link id='back-btn' onClick={props.handleBack}>
						<BackArrow /> {t('back')}
					</Link>
				</Typography>
			</Box>*/}
				<Typography variant='h2'>{t('selfAssessment')}</Typography>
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
																				{values.employeeAssessmentQuestions.map(
																					(item: any, indexRating: number) =>
																						question.performanceRoleLinkedFormDetailsId ===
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
																									onChangeActive={(event, newHover) => {
																										setHover(newHover);
																									}}
																									IconContainerComponent={IconContainer}
																								/>
																								{item.ratingValue !== null && (
																									<Typography variant='h6'>
																										{labels[hover !== -1 ? hover : item.ratingValue]}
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
																						{values.employeeAssessmentQuestions.map(
																							(item: any, indexRating: number) =>
																								question.performanceRoleLinkedFormDetailsId ===
																									item.performanceRoleLinkedFormDetailsId && (
																									<TextareaAutosize
																										className='response-input-field'
																										aria-label='minimum height'
																										minRows={3}
																										//readOnly={true}
																										//disabled={true}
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
																										onBlur={(e) => {
																											/* handleUpdateRating(
																											e,
																											e.target.value,
																											item,
																											questionIndex,
																											indexRating,
																											'feedback'
																										) */
																										}}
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
							<OKRButton className='btn-link' icon={<DraftIcon />} id={'btn-save-later'} text={'Submit-Later'} />
							<OKRButton
								className='btn-primary'
								id={'btn-save'}
								text={'Submit'}
								handleClick={saveRating}
								disabled={
									multipleAssessResponse &&
									multipleAssessResponse.length > 0 &&
									multipleAssessResponse[0].employeeAssessmentQuestions.filter((item: any) => {
										return !item.ratingValue || (item.questionsType === 1 && item.ratingValue === '0');
									}).length
								}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
