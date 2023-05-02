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
import {
	getEmployeeAssessmentList,
	ManagerNominee,
	resetEmployeeAssesment,
	resetTeamAssessmentList,
	saveMultipleEmployeesRating,
} from '../../../action/perform';
import { showLoader } from '../../../action/common';
import { Enums } from '../../../config/enums';
import _ from 'lodash';
import { DraftIcon } from '../../../config/svg/CommonSvg';
import { ThreeSixtyNomineeAssessmentHeader } from '../ThreeSixtyNominee/ThreeSixtyNomineeAssessmentHeader';

//handleBack
export const TeamNomineeeAssessment = (props: any) => {
	const { handleOneOnOneClick, handleBackClicked, setLoader } = props;
	const dispatch = useDispatch();
	const {
		employeeAssessmentResponse,
		employeeAssessmentResponseStatus,
		employeeAssessmentCycleList,
		employeeAssessmentCycleListStatus,
		performanceCycle,
	} = useSelector((state: any) => state.performReducer);
	const { okrMasterData } = useSelector((state: any) => state.okrReducer);

	const { t } = useTranslation();

	const [performanceRatings, setPerformanceRatings] = useState<any>([]);
	/**
	 * 1 => 360 Evaluation
	 * 2 => Only Self
	 * 3 => Manager Self
	 * 4 = > self + manager
	 */
	const [showEvaluationType, setShowEvaluationType] = React.useState<number>(1);

	const [questionList, setQuestionList] = useState<any>({});
	const [multipleAssessResponse, setMultipleAssessResponse] = useState<any>([]);
	const [responseData, setResponseData] = useState<any>({});
	const [employeeList, setEmployeeList] = useState<any>([]);
	const [threeSixtyEmployeeList, setThreeSixtyEmployeeList] = useState<any>([]);
	const [multipleThreeSixtyEmployeeList, setMultipleThreeSixtyEmployeeList] = useState<any>([]);
	const { enqueueSnackbar } = useSnackbar();
	const ref = useRef<any>(null);

	useEffect(() => {
		dispatch(resetEmployeeAssesment());
	}, []);

	useEffect(() => {
		if (okrMasterData?.performanceRatings) {
			setPerformanceRatings(okrMasterData.performanceRatings);
		}
	}, [okrMasterData]);

	useEffect(() => {
		if (showEvaluationType !== 1) {
			if (!employeeAssessmentResponse) {
				fetchSelfManagerEmployee();
			} else {
				let employeeSelfList = [];
				let employeeSelfAccessorList = [];
				if (showEvaluationType === 2 || showEvaluationType === 4) {
					employeeSelfList.push(employeeAssessmentResponse.employeeDetailsResponse);
					employeeSelfAccessorList.push({
						employeeAssessmentQuestionResponse: employeeAssessmentResponse.employeeAssessmentQuestions,
					});
				}
				if (showEvaluationType === 3 || showEvaluationType === 4) {
					employeeSelfList.push(employeeAssessmentResponse.managerDetailsResponse);
					employeeSelfAccessorList.push({
						employeeAssessmentQuestionResponse: employeeAssessmentResponse.managerAssessmentQuestions,
					});
				}
				setEmployeeList(employeeSelfList);
				setMultipleAssessResponse(employeeSelfAccessorList);
			}
		} else {
			setEmployeeList([...threeSixtyEmployeeList]);
			setMultipleAssessResponse([...multipleThreeSixtyEmployeeList]);
		}
	}, [showEvaluationType, employeeAssessmentResponse]);

	const fetchSelfManagerEmployee = () => {
		let cycleId: any = performanceCycle?.performanceCycleId ? performanceCycle?.performanceCycleId : 1;
		let data = `empId=${props.employeeId}&performanceCycleId=${cycleId}`;
		dispatch(getEmployeeAssessmentList(data));
	};

	const fetchEmployee = async () => {
		setLoader(true);
		let requestPayload = `&performanceCycleId=${performanceCycle?.performanceCycleId}&empId=${props.employeeId}`;
		let response: any = await dispatch(ManagerNominee(requestPayload));
		if (Boolean(response) && response.data.status === 200) {
			console.log(response);
			setResponseData(response.data.entity);
			prepareData(response.data.entity);
		} else {
			enqueueSnackbar(t('someErrorOccurred'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
		}
	};
	const prepareData = (responseData: any) => {
		let ratingQuestions: any = [];
		let feedbackQuestions: any = [];
		let getRatingQuestion = responseData.threeSixtyAssessmentDetails.threeSixtyAssessmentQuestions.filter(
			(item: any) => {
				if (item.questionsType === 1) {
					ratingQuestions.push(item);
					return item;
				} else if (item.questionsType === 2) {
					feedbackQuestions.push(item);
					return item;
				}
			}
		);
		let getEmployees = responseData.threeSixtyAccessor.map((data: any) => {
			return data.employeeDetailsResponse;
		});
		setEmployeeList(getEmployees);
		setThreeSixtyEmployeeList(getEmployees);
		setQuestionList({
			ratingQuestions: ratingQuestions,
			feedbackQuestions: feedbackQuestions,
		});
		setMultipleAssessResponse(responseData.threeSixtyAccessor);
		setMultipleThreeSixtyEmployeeList(responseData.threeSixtyAccessor);
		setLoader(false);
	};
	useEffect(() => {
		if (performanceCycle) {
			fetchEmployee();
		}
	}, [performanceCycle]);

	return (
		<>
			<>
				{employeeList && employeeList.length > 0 && (
					<div ref={ref}>
						<Box className='page-sub-head no-pad-bottom'>
							<Box className='back-to-main'>
								<Typography variant='body2' onClick={() => handleBackClicked()}>
									<Link id='back-btn'>
										<BackArrow /> {t('back')}
									</Link>
								</Typography>
							</Box>
							<Box className='user-info'>
								<Box className='user-img'>
									<Avatar
										className='avatar-default'
										key={`user-icon-${responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.employeeId}`}
										src={responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.imagePath || ''}
									>
										{getUserName({
											firstName: responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.firstName || '',
											lastName: responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.lastName || '',
											fullName: responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.label || '',
										})}
									</Avatar>
								</Box>

								<Box className='user-info-details'>
									<Typography variant='h4'>
										{responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.firstName +
											' ' +
											responseData?.threeSixtyAssessmentDetails?.employeeDetailsResponse?.lastName}
									</Typography>
								</Box>
							</Box>
						</Box>
						{responseData?.threeSixtyAssessmentDetails && (
							<ThreeSixtyNomineeAssessmentHeader
								employeeAssessmentResponse={responseData?.threeSixtyAssessmentDetails}
								fromTeamAssessment={true}
								employeeId={props.employeeId}
								handleOneOnOneClick={handleOneOnOneClick}
								setShowEvaluationType={setShowEvaluationType}
								showEvaluationType={showEvaluationType}
							/>
						)}
						<Box className='perform-assess-head'>
							<Box className='perform-assess-head-left'>
								{showEvaluationType === 1 ? (
									<Typography variant='h2' dangerouslySetInnerHTML={{ __html: t('assessment360degree') }}></Typography>
								) : (
									<Typography variant='h2'>
										{showEvaluationType === 2
											? 'Self Assessment'
											: showEvaluationType === 3
											? 'Manager Assessment'
											: 'Self Assessment Vs Manager Assessment'}
									</Typography>
								)}
								{/* <OKRButton text={'Manage'} className='btn-link' /> */}
							</Box>
						</Box>
						{employeeAssessmentResponseStatus === false && showEvaluationType !== 1 ? (
							<Box className='org-loading-txt'>
								<Typography>{t('loading')}</Typography>
							</Box>
						) : (
							employeeList &&
							employeeList.length > 0 && (
								<Box className='perform-assess-content-area'>
									<Box className='assessment-ques-list-area self-assessment-list'>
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
																					<Tooltip
																						arrow
																						title={`${user?.firstName} ${user?.lastName}`}
																						aria-label='Email'
																					>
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
																													{item.ratingValue ? (
																														<Typography variant='h5'>
																															{getPerformanceRatings(
																																performanceRatings,
																																item.ratingValue
																															)}
																														</Typography>
																													) : (
																														<Typography variant='h5'>- -</Typography>
																													)}
																												</Box>
																											)
																									)}
																								</Box>
																							</TableCell>
																						))}
																				</TableRow>
																				<TableRow>
																					<TableCell
																						colSpan={employeeList.length + 2}
																						className='row-space'
																					></TableCell>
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
																									<Typography className='assessment-preview-index'>
																										{index + 1}
																									</Typography>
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
																											<Typography variant='h5' className='font-weight-normal'>
																												{values.employeeAssessmentQuestionResponse.map(
																													(item: any, indexRating: number) =>
																														question.performanceRoleLinkedFormDetailsId ===
																															item.performanceRoleLinkedFormDetailsId &&
																														(item.ratingValue ? item.ratingValue : '- -')
																												)}
																											</Typography>
																										</Box>
																									</TableCell>
																								))}
																						</TableRow>
																						<TableRow>
																							<TableCell
																								colSpan={employeeList.length + 2}
																								className='row-space'
																							></TableCell>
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
									</Box>
								</Box>
							)
						)}
					</div>
				)}
			</>
		</>
	);
};
