import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Button, FormControlLabel, Switch, Typography } from '@material-ui/core';
// import { Rating, IconContainerProps } from '@material-ui/lab';
// import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
// import { getPerformanceRatings } from '../../../config/utils';
// import CkEditor from '../../Common/CkEditor/CkEditor';
// import { CommentIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';
import { StarRating } from '../../Common/PerformanceComponent/StarRating';
import { MultiChoiceRating } from '../../Common/PerformanceComponent/MultiChoiceRating';
import { SliderRating } from '../../Common/PerformanceComponent/SliderRating';
import { ShortAnswerRating } from '../../Common/PerformanceComponent/ShortAnswerRating';
import { BackArrow } from '../../../config/svg/GlobalSvg';
import { AlertInfoIcon, NextIcon } from '../../../config/svg/CommonSvg';
import { AssessmentPopup } from '../../Common/AssessmentPopup';
import AlertDialog from '../../Common/Dialog';
import { checkUnSavePopUpVisible } from '../../../config/utils';

export const MultipleUserAssessmentForm = (props: any) => {
	const {
		multipleAssessmentResponse,
		// ===============================================
		performanceCycleId,
		performanceCycle,
		handleSaveAsDraftAssessmentForm,
		handleSubmitAssessmentForm,
		loader,
		setLoader,
		isViewMode = false,
		backClicked,
		handleOneOnOneClick,
		handleSnapshot,
		getSelfAssessmentDetails,
	} = props;
	const { t } = useTranslation();
	const ref = useRef<any>(null);
	const ref1 = useRef<any>(null);
	const ref2 = useRef<any>(null);

	const [assessmentFormDetails, setAssessmentFormDetails] = useState<any>(null);
	const [fullAssessmentFormDetails, setFullAssessmentFormDetails] = useState<any>(null);
	const [isFormEdited, setIsFormEdited] = useState<boolean>(false);
	const [assessmentPopup, setAssessmentPopup] = useState<any>({ open: false, details: null });
	const [modalProps, setModalProps] = useState<any>({ open: false, event: {}, message: '' });

	useEffect(() => {
		if (multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections) {
			// setLoader(false);
			setAssessmentFormDetails(
				addQuestionNumber(multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections)
			);
		}
		if (multipleAssessmentResponse) {
			setFullAssessmentFormDetails(multipleAssessmentResponse);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [multipleAssessmentResponse]);
	useEffect(() => {
		document.addEventListener('click', handleClickOutside, true);
		return () => {
			document.removeEventListener('click', handleClickOutside, true);
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isFormEdited]);

	const addQuestionNumber = (details: any) => {
		let quesNumber = 0;
		const updatedDetails =
			details && details?.length
				? [...details].map((section: any) => {
						if (
							section?.multiplePerformanceRoleLinkedFormDetails &&
							section?.multiplePerformanceRoleLinkedFormDetails?.length
						) {
							section.multiplePerformanceRoleLinkedFormDetails = section?.multiplePerformanceRoleLinkedFormDetails.map(
								(question: any) => {
									quesNumber = quesNumber + 1;
									question.questionNumber = quesNumber;

									return question;
								}
							);
						}
						return section;
				  })
				: details;
		return updatedDetails;
	};
	console.log('multipleAssessmentResponse ===> ', multipleAssessmentResponse);

	const getLabelText = (value: number, labels: any) => {
		return `${labels[value - 1]?.name || ''}`;
	};
	const getDynamicMarks = (marksLength: any) => {
		const marks = marksLength?.map((item: any, index: number) => ({
			...item,
			value: index + 1,
			label: item?.name || index.toString(),
		}));
		marks.unshift({
			value: 0,
			label: '',
		});
		return marks;
	};
	const getSelectedScaleValueIndex = (selectedScaleId: any, scaleItems: any) => {
		const marks = scaleItems?.findIndex(
			(item: any) => item?.performanceRoleLinkedFormScaleDetailId === selectedScaleId
		);
		return marks > -1 ? marks : 0;
	};
	const getSelectedStartValueIndex = (selectedStartId: any, starItem: any) => {
		const marks = starItem?.findIndex((item: any) => item?.performanceRoleLinkedFormScaleDetailId === selectedStartId);
		// console.log(selectedStartId, starItem, marks);
		return marks > -1 ? marks + 1 : 0;
	};
	const getSelectedMultiChoiceValue = (selectedScaleId: any, performanceRoleLinkedFormScaleDetailId: any) => {
		return Boolean(selectedScaleId === performanceRoleLinkedFormScaleDetailId) || false;
	};
	const getQuestionNumber = (section: any, question: any, sectionIndex: number, questionIndex: number) => {
		// let quesNum = 0;
		// if (sectionIndex === 0) {
		// 	quesNum = quesNum + questionIndex + 1;
		// } else {
		// 	const data = assessmentFormDetails[sectionIndex - 1]?.multiplePerformanceRoleLinkedFormDetails?.length;
		// 	quesNum = quesNum + data + questionIndex + 1;
		// }

		return `${question?.questionNumber || 0}. `;
	};

	const handleClickOutside = (event: any) => {
		if (
			ref.current &&
			(ref1.current?.contains(event.target) || !ref.current?.contains(event.target)) &&
			checkUnSavePopUpVisible(event) &&
			isFormEdited
		) {
			// ref2.current?.contains(event.target) ||
			const dialogDiv = document.getElementsByClassName('MuiDialog-paper');
			if (dialogDiv.length === 0 || !dialogDiv[0].contains(event.target)) {
				event.preventDefault();
				event.stopPropagation();
				setModalProps({ open: true, event: event, type: 'UnSaveChanges', message: t('checkinUnsavedMessage') });
			}
		} else {
			//
		}
	};
	const handleCloseModal = (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			if (modalProps?.type === 'ClearForm') {
				if (multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections) {
					setAssessmentFormDetails(
						addQuestionNumber(multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections)
					);
					setIsFormEdited(false);
				}
			} else if (modalProps?.type === 'UnSaveChanges') {
				if (modalProps?.event) {
					setAssessmentFormDetails(
						addQuestionNumber(multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections)
					);
					setIsFormEdited(false);
					const { target } = modalProps.event;
					const clonedNativeEvent = document.createEvent('HTMLEvents');
					clonedNativeEvent.initEvent('click', true, false);
					target.dispatchEvent(clonedNativeEvent);
				}
			}
		}
		setModalProps({ open: false, event: null, message: '' });
	};
	const handleClearAssessmentForm = (e: any) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			if (isFormEdited) {
				setModalProps({ open: true, event: null, type: 'ClearForm', message: t('clearAssessmentForm') });
			} else {
				if (multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections) {
					setAssessmentFormDetails(
						addQuestionNumber(multipleAssessmentResponse?.multiplePerformanceRoleLinkedFormSections)
					);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};
	// =========================================================================================
	const handleChangeStarQuestionValue = (
		event: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		employeeDetails: any
	) => {
		try {
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'ratingValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeStarQuestionHoverValue = (
		event: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		employeeDetails: any
	) => {
		try {
			event.preventDefault();
			event.stopPropagation();
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'starRatingHoverValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeScaleQuestionValue = (
		event: any,
		valueIndex: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		isCommitted: boolean,
		employeeDetails: any
	) => {
		try {
			event.preventDefault();
			event.stopPropagation();
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'ratingValue', value, isCommitted);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeMultiChoiceQuestionValue = (
		event: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		employeeDetails: any
	) => {
		try {
			event.preventDefault();
			event.stopPropagation();
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'ratingValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeQuestionComment = (
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		employeeDetails: any
	) => {
		try {
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'questionCommentBox', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleChangeShortQuestionValue = (
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		employeeDetails: any
	) => {
		try {
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'ratingValue', value);
		} catch (error) {
			console.error(error);
		}
	};
	const handleCommentsToggle = (
		e: any,
		value: any,
		question: any,
		questionIndex: number,
		section: any,
		sectionIndex: number,
		employeeDetails: any
	) => {
		try {
			e.preventDefault();
			e.stopPropagation();
			updateAssessmentFormDetails(employeeDetails, sectionIndex, questionIndex, 'isCommentExpand', value);
		} catch (error) {
			console.error(error);
		}
	};
	const updateAssessmentFormDetails = (
		employeeDetails: any,
		sectionIndex: number,
		questionIndex: number,
		keyName: string,
		value: any,
		scaleCommittedFlag = false
		// keyName1?: string,
		// value1?: any
	) => {
		try {
			// console.log('Details ===> ', employeeDetails, sectionIndex, questionIndex, keyName, value, scaleCommittedFlag);
			// console.log('assessmentFormDetails ===> ', assessmentFormDetails);
			// /*
			if (assessmentFormDetails && assessmentFormDetails?.length) {
				const updatedAssessmentFormDetails = [...assessmentFormDetails].map((item: any) => {
					const data = { ...item };
					return data;
				});
				updatedAssessmentFormDetails[sectionIndex].multiplePerformanceRoleLinkedFormDetails =
					updatedAssessmentFormDetails[sectionIndex].multiplePerformanceRoleLinkedFormDetails?.length
						? updatedAssessmentFormDetails[sectionIndex].multiplePerformanceRoleLinkedFormDetails?.map(
								(ques: any, quesIndex: number) => {
									const quesData = { ...ques };
									const { multipleRatingAssessmentDetail } = quesData;
									const findEmployeeIndex =
										multipleRatingAssessmentDetail && multipleRatingAssessmentDetail?.length
											? multipleRatingAssessmentDetail.findIndex(
													(emp: any) => emp?.employeeId === employeeDetails?.employeeId
											  )
											: -1;

									if (quesIndex === questionIndex && keyName) {
										if (keyName === 'isCommentExpand') {
											quesData.multipleRatingAssessmentDetail[findEmployeeIndex][keyName] =
												!quesData.multipleRatingAssessmentDetail[findEmployeeIndex]?.isCommentExpand;
										} else {
											if (keyName !== 'starRatingHoverValue' || scaleCommittedFlag) {
												quesData.multipleRatingAssessmentDetail[findEmployeeIndex].isQuestionError = false;
												quesData.multipleRatingAssessmentDetail[findEmployeeIndex].isQuestionErrorMsg = '';
											}
											if (keyName === 'questionCommentBox') {
												quesData.multipleRatingAssessmentDetail[findEmployeeIndex].isQuestionCommentError = false;
												quesData.multipleRatingAssessmentDetail[findEmployeeIndex].isQuestionCommentErrorMsg = '';
											}
											if (keyName === 'ratingValue') {
												quesData.multipleRatingAssessmentDetail[findEmployeeIndex][keyName] = value
													? String(value)
													: '';
											} else {
												quesData.multipleRatingAssessmentDetail[findEmployeeIndex][keyName] = value;
											}
										}
										// if (keyName1) {
										// 	quesData[keyName1] = value1;
										// }
									}
									return quesData;
								}
						  )
						: [];
				setAssessmentFormDetails([...updatedAssessmentFormDetails]);
				// console.log(updatedAssessmentFormDetails);
				// console.log(keyName);
				if (keyName !== 'starRatingHoverValue') {
					setIsFormEdited(true);
				}
			}
			// */
		} catch (error) {
			console.error(error);
		}
	};
	// ===========================================================================
	const handleEmployeeActionClick = (
		e: any,
		type: number,
		section: any,
		sectionIndex: number,
		question: any,
		questionIndex: number,
		employeeDetails: any
	) => {
		try {
			// type 1 (Self Assessment) 2 (Snapshot) 3 (1-on-1)
			console.log(type, employeeDetails, performanceCycleId);
			if (type === 1) {
				handlePopupClick(e, employeeDetails);
			} else if (type === 2) {
				handleSnapshot(e, employeeDetails);
			} else if (type === 3) {
				handleOneOnOneClick(e, 'MyAssessmentList', employeeDetails?.employeeId);
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handlePopupClick = (e: any, details: any) => {
		// e.preventDefault();
		// e.stopPropagation();
		setAssessmentPopup({ open: true, details: details });
	};
	const handleCloseDialog = () => {
		setAssessmentPopup({ open: false, details: null });
	};

	return (
		<>
			<Box className='page-sub-head no-pad-bottom multiple-assess-sub-head'>
				<Box className='sub-head-left'>
					<Box className='back-to-main'>
						<Typography variant='body2'>
							<Button id='back-btn' onClick={backClicked}>
								<BackArrow /> {t('back')}
							</Button>
						</Typography>
					</Box>
					<Typography variant='h6'>Your are taking manager assessment</Typography>
					<Typography className='alert-text' variant='h6'>
						<AlertInfoIcon /> {`7 days Remaining`}
					</Typography>
				</Box>
				<div ref={ref1}>
					<Box className='sub-head-right'>
						<FormControlLabel
							control={<Switch id='roleStatus' name='isActive' inputProps={{ 'aria-label': 'controlled' }} />}
							label={t('View all questions')}
							labelPlacement='end'
							className={`toggle-label`}
						/>
					</Box>
				</div>
			</Box>
			<div ref={ref}>
				<Box className='user-assessment-section-area'>
					{assessmentFormDetails && assessmentFormDetails?.length ? (
						assessmentFormDetails?.map((section: any, sectionIndex: number) => {
							const { performanceRoleLinkedFormSectionId = 0, multiplePerformanceRoleLinkedFormDetails } = section;
							return (
								<Box
									className='user-assessment-ques-area'
									key={`section_index_value_${performanceRoleLinkedFormSectionId}`}
								>
									<Box className='user-assessment-ques-head'>
										<Typography variant='h5'>{section?.name || ''}</Typography>
										<Typography>{section?.description || ''}</Typography>
									</Box>
									{multiplePerformanceRoleLinkedFormDetails && multiplePerformanceRoleLinkedFormDetails?.length ? (
										multiplePerformanceRoleLinkedFormDetails.map((question: any, questionIndex: number) => {
											const { questionsType, multipleRatingAssessmentDetail } = question;
											return (
												<Box
													key={`section_question_index_value_${performanceRoleLinkedFormSectionId}_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}_`}
													id={`section_question_index_value_${performanceRoleLinkedFormSectionId}_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}_`}
												>
													<Box
														className='user-assess-ques-list'
														key={`section_question_employee_index_value_`}
														id={`section_question_employee_index_value_`}
													>
														<Box className={`user-assess-ques-panel light-blue-panel multi-user-assess`}>
															<Box className={'user-assess-ques-type user-assess-ques-rating'}>
																<Box className='user-assess-ques-title'>
																	<Typography>
																		{getQuestionNumber(section, question, sectionIndex, questionIndex)}
																		{question?.questionsName || ''}{' '}
																		{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
																	</Typography>
																</Box>
																<Box className='user-assess-ques-des'>
																	{multipleRatingAssessmentDetail && multipleRatingAssessmentDetail?.length ? (
																		multipleRatingAssessmentDetail.map((employee: any, employeeIndex: number) => {
																			const {
																				performanceRoleLinkedFormDetailsId,
																				performanceRoleLinkedFormScaleId,
																				// performanceRoleLinkedFormSectionId,
																				questionCommentBox,
																				ratingAssessmentDetailId,
																				ratingAssessmentId,
																				ratingValue,
																				isCommentExpand,
																				starRatingHoverValue,
																				isQuestionError,
																				isQuestionErrorMsg,
																				isQuestionCommentError,
																				isQuestionCommentErrorMsg,
																				// emailId,
																				// employeeId,
																				// firstName,
																				// lastName,
																				// imagePath,
																			} = employee;
																			return (
																				<>
																					{questionsType === Enums.ONE ? (
																						<>
																							<StarRating
																								t={t}
																								section={section}
																								sectionIndex={sectionIndex}
																								questionIndex={questionIndex}
																								question={{
																									...question,
																									performanceRoleLinkedFormDetailsId,
																									performanceRoleLinkedFormScaleId,
																									// performanceRoleLinkedFormSectionId,
																									questionCommentBox,
																									ratingAssessmentDetailId,
																									ratingAssessmentId,
																									ratingValue,
																									isCommentExpand,
																									starRatingHoverValue,
																									isQuestionError,
																									isQuestionErrorMsg,
																									isQuestionCommentError,
																									isQuestionCommentErrorMsg,
																								}}
																								getQuestionNumber={getQuestionNumber}
																								isViewMode={isViewMode}
																								getSelectedStartValueIndex={getSelectedStartValueIndex}
																								getLabelText={getLabelText}
																								handleChangeStarQuestionValue={(
																									event: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeStarQuestionValue(
																										event,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								handleChangeStarQuestionHoverValue={(
																									event: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeStarQuestionHoverValue(
																										event,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								handleCommentsToggle={(
																									e: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleCommentsToggle(
																										e,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								handleChangeQuestionComment={(
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeQuestionComment(
																										value,
																										question,
																										question,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								isMultipleUserAssessment={true}
																								employeeDetails={employee}
																								handleEmployeeActionClick={handleEmployeeActionClick}
																							/>
																						</>
																					) : questionsType === Enums.TWO ? (
																						<>
																							<MultiChoiceRating
																								t={t}
																								section={section}
																								sectionIndex={sectionIndex}
																								questionIndex={questionIndex}
																								question={{
																									...question,
																									performanceRoleLinkedFormDetailsId,
																									performanceRoleLinkedFormScaleId,
																									// performanceRoleLinkedFormSectionId,
																									questionCommentBox,
																									ratingAssessmentDetailId,
																									ratingAssessmentId,
																									ratingValue,
																									isCommentExpand,
																									starRatingHoverValue,
																									isQuestionError,
																									isQuestionErrorMsg,
																									isQuestionCommentError,
																									isQuestionCommentErrorMsg,
																								}}
																								getQuestionNumber={getQuestionNumber}
																								isViewMode={isViewMode}
																								handleCommentsToggle={(
																									e: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleCommentsToggle(
																										e,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								handleChangeQuestionComment={(
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeQuestionComment(
																										value,
																										question,
																										question,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								handleChangeMultiChoiceQuestionValue={(
																									event: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeMultiChoiceQuestionValue(
																										event,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								getSelectedMultiChoiceValue={getSelectedMultiChoiceValue}
																								isMultipleUserAssessment={true}
																								employeeDetails={employee}
																								handleEmployeeActionClick={handleEmployeeActionClick}
																							/>
																						</>
																					) : questionsType === Enums.THREE ? (
																						<>
																							<SliderRating
																								t={t}
																								section={section}
																								sectionIndex={sectionIndex}
																								questionIndex={questionIndex}
																								question={{
																									...question,
																									performanceRoleLinkedFormDetailsId,
																									performanceRoleLinkedFormScaleId,
																									// performanceRoleLinkedFormSectionId,
																									questionCommentBox,
																									ratingAssessmentDetailId,
																									ratingAssessmentId,
																									ratingValue,
																									isCommentExpand,
																									starRatingHoverValue,
																									isQuestionError,
																									isQuestionErrorMsg,
																									isQuestionCommentError,
																									isQuestionCommentErrorMsg,
																								}}
																								getQuestionNumber={getQuestionNumber}
																								isViewMode={isViewMode}
																								handleCommentsToggle={(
																									e: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleCommentsToggle(
																										e,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								handleChangeQuestionComment={(
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeQuestionComment(
																										value,
																										question,
																										question,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								getSelectedScaleValueIndex={getSelectedScaleValueIndex}
																								getDynamicMarks={getDynamicMarks}
																								handleChangeScaleQuestionValue={(
																									event: any,
																									valueIndex: any,
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number,
																									isCommitted: boolean
																								) =>
																									handleChangeScaleQuestionValue(
																										event,
																										valueIndex,
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										isCommitted,
																										employee
																									)
																								}
																								isMultipleUserAssessment={true}
																								employeeDetails={employee}
																								handleEmployeeActionClick={handleEmployeeActionClick}
																							/>
																						</>
																					) : questionsType === Enums.FOUR ? (
																						<>
																							<ShortAnswerRating
																								t={t}
																								section={section}
																								sectionIndex={sectionIndex}
																								questionIndex={questionIndex}
																								question={{
																									...question,
																									performanceRoleLinkedFormDetailsId,
																									performanceRoleLinkedFormScaleId,
																									// performanceRoleLinkedFormSectionId,
																									questionCommentBox,
																									ratingAssessmentDetailId,
																									ratingAssessmentId,
																									ratingValue,
																									isCommentExpand,
																									starRatingHoverValue,
																									isQuestionError,
																									isQuestionErrorMsg,
																									isQuestionCommentError,
																									isQuestionCommentErrorMsg,
																								}}
																								getQuestionNumber={getQuestionNumber}
																								isViewMode={isViewMode}
																								handleChangeShortQuestionValue={(
																									value: any,
																									question: any,
																									questionIndex: number,
																									section: any,
																									sectionIndex: number
																								) =>
																									handleChangeShortQuestionValue(
																										value,
																										question,
																										questionIndex,
																										section,
																										sectionIndex,
																										employee
																									)
																								}
																								isMultipleUserAssessment={true}
																								employeeDetails={employee}
																								handleEmployeeActionClick={handleEmployeeActionClick}
																							/>
																						</>
																					) : (
																						<></>
																					)}
																				</>
																			);
																		})
																	) : (
																		<></>
																	)}
																</Box>
															</Box>
														</Box>
													</Box>
												</Box>
											);
										})
									) : (
										<></>
									)}
								</Box>
							);
						})
					) : (
						<></>
					)}
					{assessmentFormDetails && assessmentFormDetails?.length ? (
						<>
							<Box className='user-assessment-notes-txt'>
								<Typography variant='subtitle2'>
									Note: You can modify your responses multiple times before submitting.
								</Typography>
							</Box>
							<Box className='user-assessment-action multiple-assessment-action'>
								<OKRButton
									handleClick={handleClearAssessmentForm}
									className={'btn-link'}
									id={'btn-delete'}
									text={t('Clear Form')}
									disabled={loader || !isFormEdited}
								/>
								<Box className={'action-right'}>
									<OKRButton className={'btn-link'} id={'btn-save-draft'} text={t('saveDraft')} disabled={loader} />
									<OKRButton className={'btn-primary'} id={'btn-submit'} text={t('Submit')} disabled={loader} />
									{/* <Box className='sliding-btn'>
									<OKRButton
										className={'btn-link prev-link'}
										id={'btn-delete'}
										text={t('Previous')}
										icon={<NextIcon />}
									/>
									<OKRButton className={'btn-link next-link'} id={'btn-delete'} text={t('Next')} icon={<NextIcon />} />
								</Box> */}
								</Box>
							</Box>
						</>
					) : (
						<></>
					)}
				</Box>
			</div>

			{assessmentPopup && assessmentPopup?.open ? (
				<AssessmentPopup
					setAssessmentPopup={setAssessmentPopup}
					assessmentPopup={assessmentPopup}
					handleCloseDialog={handleCloseDialog}
					performanceCycleId={performanceCycleId}
					performanceCycle={performanceCycle}
					getSelfAssessmentDetails={getSelfAssessmentDetails}
					loader={loader}
					setLoader={setLoader}
					selectedUserDetails={assessmentPopup?.details || null}
				/>
			) : (
				<></>
			)}

			{modalProps.open && (
				<AlertDialog
					message={modalProps?.message || ''}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</>
	);
};
