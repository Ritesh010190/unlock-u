import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography, FormControlLabel, Radio, RadioGroup, Collapse, Slider } from '@material-ui/core';
import { Rating, IconContainerProps } from '@material-ui/lab';
import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
// import { getPerformanceRatings } from '../../../config/utils';
import CkEditor from '../../Common/CkEditor/CkEditor';
import { CommentIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import { Enums } from '../../../config/enums';

export const UserAssessmentForm = (props: any) => {
	const {
		performanceCycle,
		defaultAssessmentFormDetails,
		assessmentFormDetails,
		questionTypeMasterData,
		callingFrom,
		handleClearAssessmentForm,
		handleSaveAsDraftAssessmentForm,
		handleSubmitAssessmentForm,
		handleChangeQuestionComment,
		handleChangeShortQuestionValue,
		handleChangeStarQuestionValue,
		handleChangeStarQuestionHoverValue,
		handleChangeScaleQuestionValue,
		handleChangeMultiChoiceQuestionValue,
		handleCommentsToggle,
		loader,
		isFormEdited,
		isViewMode = false,
	} = props;
	const { t } = useTranslation();

	// const [commentsCollapse, setCommentsCollapse] = useState<any[]>([]);
	// const [sliderValue, setSliderValue] = useState<any>(0);

	// const handleCommentsToggle = (e: any, performanceRoleLinkedFormDetailsId: any) => {
	// 	e.preventDefault();
	// 	e.stopPropagation();
	// 	if (commentsCollapse.findIndex((val: any) => val === performanceRoleLinkedFormDetailsId) > -1) {
	// 		const updatedCommentsCollapse = commentsCollapse.filter(
	// 			(item: any) => item !== performanceRoleLinkedFormDetailsId
	// 		);
	// 		setCommentsCollapse([...updatedCommentsCollapse]);
	// 	} else {
	// 		setCommentsCollapse([...commentsCollapse, performanceRoleLinkedFormDetailsId]);
	// 	}
	// };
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
	const getQuestionNumber = (question: any, section: any, sectionIndex: number, questionIndex: number) => {
		let quesNum = 0;
		if (sectionIndex === 0) {
			quesNum = quesNum + questionIndex + 1;
		} else {
			const data = assessmentFormDetails[sectionIndex - 1]?.performanceRoleLinkedFormDetails?.length;
			quesNum = quesNum + data + questionIndex + 1;
		}

		return `${quesNum}. `;
	};

	// const labels = {
	// 	1: 'Poor',
	// 	2: 'Unsatisfied',
	// 	3: 'Satisfied',
	// 	4: 'Very Satisfied',
	// 	5: 'Outstanding',
	// };

	// function IconContainer(props: IconContainerProps) {
	// 	const { value, ...other } = props;
	// 	return <span {...other} />;
	// }

	return (
		<Box className='user-assessment-section-area'>
			{assessmentFormDetails && assessmentFormDetails?.length ? (
				assessmentFormDetails?.map((section: any, sectionIndex: number) => {
					const { performanceRoleLinkedFormSectionId = 0, performanceRoleLinkedFormDetails } = section;
					return (
						<Box
							className='user-assessment-ques-area'
							key={`section_index_value_${performanceRoleLinkedFormSectionId}`}
						>
							<Box className='user-assessment-ques-head'>
								<Typography variant='h5'>{section?.name || ''}</Typography>
								<Typography>{section?.description || ''}</Typography>
							</Box>
							{performanceRoleLinkedFormDetails && performanceRoleLinkedFormDetails?.length ? (
								performanceRoleLinkedFormDetails.map((question: any, questionIndex: number) => {
									const { questionsType } = question;
									return (
										<Box
											className='user-assess-ques-list'
											key={`section_question_index_value_${performanceRoleLinkedFormSectionId}_${question?.performanceRoleLinkedFormDetailsId}_${question?.ratingAssessmentId}`}
											id={`section_question_index_value_${performanceRoleLinkedFormSectionId}_${question?.performanceRoleLinkedFormDetailsId}_${question?.ratingAssessmentId}`}
										>
											{questionsType === Enums.ONE ? (
												<Box className='user-assess-ques-panel light-blue-panel'>
													<Box className='user-assess-ques-type user-assess-ques-rating'>
														<Box className='user-assess-ques-title'>
															{question?.isQuestionError ? (
																<Box className='error-field'>
																	<Typography className='helperText-bottom'>{question?.isQuestionErrorMsg}</Typography>
																</Box>
															) : (
																<></>
															)}
															<Typography>
																{getQuestionNumber(section, question, sectionIndex, questionIndex)}
																{question?.questionsName || ''}{' '}
																{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
															</Typography>
														</Box>
														{question?.performanceRoleLinkedFormScales &&
														question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails &&
														question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length ? (
															<Box
																className={`assessment-rating-box ${
																	question?.isQuestionError ? 'assessment-rating-box-error' : ''
																}`}
															>
																<Rating
																	name={`${question?.performanceRoleLinkedFormScales?.name || ''}_${
																		question?.ratingAssessmentId
																	}`}
																	precision={1}
																	size='large'
																	icon={<StarFilledIcon />}
																	emptyIcon={<StarBorderIcon />}
																	disabled={isViewMode}
																	value={getSelectedStartValueIndex(
																		question?.ratingValue ? parseInt(question?.ratingValue) : question?.ratingValue,
																		question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																	)}
																	max={
																		question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																			?.length
																	}
																	getLabelText={(value: number) =>
																		getLabelText(
																			value,
																			question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																		)
																	}
																	onChange={(event, newValue) => {
																		const selectedStarId = newValue
																			? question?.performanceRoleLinkedFormScales
																					?.performanceRoleLinkedFormScaleDetails[newValue - 1]
																					?.performanceRoleLinkedFormScaleDetailId
																			: 0;
																		// console.log('selectedStarId ===>', selectedStarId);
																		handleChangeStarQuestionValue(
																			event,
																			selectedStarId || newValue,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		);
																	}}
																	onChangeActive={(event, newHover) => {
																		handleChangeStarQuestionHoverValue(
																			event,
																			newHover,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		);
																	}}
																/>
																{/* {question?.starRatingHoverValue !== -1 ? (
																	<Typography variant='body2'>
																		{question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails[
																			question?.starRatingHoverValue - 1
																		]?.name || ''}
																	</Typography>
																) : (
																	<></>
																)} */}
															</Box>
														) : (
															<></>
														)}
														{question?.isCommentBoxAvailable ? (
															<Box className='assess-comment-box'>
																{question?.isQuestionCommentError ? (
																	<Typography style={{ color: 'red' }}>
																		{question?.isQuestionCommentErrorMsg}
																	</Typography>
																) : (
																	<></>
																)}
																<OKRButton
																	id='comment-btn'
																	className='btn-small-text assess-comments-btn'
																	icon={<CommentIcon />}
																	text={
																		<>
																			{t('Comments')}{' '}
																			{question?.isCommentBoxMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
																		</>
																	}
																	handleClick={(e: any) =>
																		handleCommentsToggle(
																			e,
																			question?.performanceRoleLinkedFormDetailsId,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		)
																	}
																/>
																<Collapse in={question?.isCommentExpand} className='assessment-comments-field'>
																	<Box className='assess-comment-field editior-pane'>
																		{isViewMode ? (
																			<Box
																				dangerouslySetInnerHTML={{
																					__html: question?.questionCommentBox || '',
																				}}
																			></Box>
																		) : (
																			<CkEditor
																				placeholder={t('Write your comments')}
																				showEmoticons={true}
																				value={question?.questionCommentBox || ''}
																				handleEditorChange={(value: string) => {
																					if (question?.questionCommentBox !== value) {
																						handleChangeQuestionComment(
																							value,
																							question,
																							questionIndex,
																							section,
																							sectionIndex
																						);
																					}
																				}}
																			/>
																		)}
																	</Box>
																</Collapse>
															</Box>
														) : (
															<></>
														)}
													</Box>
												</Box>
											) : questionsType === Enums.TWO ? (
												<Box className='user-assess-ques-panel light-blue-panel'>
													<Box className='user-assess-ques-type user-assess-ques-radio'>
														<Box className='user-assess-ques-title'>
															{question?.isQuestionError ? (
																<Typography style={{ color: 'red' }}>{question?.isQuestionErrorMsg}</Typography>
															) : (
																<></>
															)}
															<Typography>
																{getQuestionNumber(section, question, sectionIndex, questionIndex)}
																{question?.questionsName || ''}{' '}
																{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
															</Typography>
														</Box>
														<Box className='assessment-radio-box'>
															{question?.performanceRoleLinkedFormScales &&
															question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails &&
															question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																?.length ? (
																<RadioGroup
																	aria-labelledby='perform-score-buttons-label'
																	onChange={(event: any) => {
																		const { value } = event.target;
																		handleChangeMultiChoiceQuestionValue(
																			event,
																			value ? parseInt(value) : value,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		);
																	}}
																>
																	{question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.map(
																		(scale: any, scaleIndex: number) => {
																			return (
																				<FormControlLabel
																					control={<Radio />}
																					disabled={isViewMode}
																					value={scale?.performanceRoleLinkedFormScaleDetailId}
																					label={scale?.name || ''}
																					checked={getSelectedMultiChoiceValue(
																						question?.ratingValue
																							? parseInt(question?.ratingValue)
																							: question?.ratingValue,
																						scale?.performanceRoleLinkedFormScaleDetailId
																					)}
																				/>
																			);
																		}
																	)}
																</RadioGroup>
															) : (
																<></>
															)}
														</Box>
														{question?.isCommentBoxAvailable ? (
															<Box className='assess-comment-box'>
																{question?.isQuestionCommentError ? (
																	<Typography style={{ color: 'red' }}>
																		{question?.isQuestionCommentErrorMsg}
																	</Typography>
																) : (
																	<></>
																)}
																<OKRButton
																	id='comment-btn'
																	className='btn-small-text assess-comments-btn'
																	icon={<CommentIcon />}
																	text={
																		<>
																			{t('Comments')}{' '}
																			{question?.isCommentBoxMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
																		</>
																	}
																	handleClick={(e: any) =>
																		handleCommentsToggle(
																			e,
																			question?.performanceRoleLinkedFormDetailsId,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		)
																	}
																/>
																<Collapse in={question?.isCommentExpand} className='desc-wrap-field'>
																	<Box className='drawer-desc-field editior-pane'>
																		{isViewMode ? (
																			<Box
																				dangerouslySetInnerHTML={{
																					__html: question?.questionCommentBox || '',
																				}}
																			></Box>
																		) : (
																			<CkEditor
																				placeholder={t('Write your comments')}
																				showEmoticons={true}
																				value={question?.questionCommentBox || ''}
																				handleEditorChange={(value: string) => {
																					if (question?.questionCommentBox !== value) {
																						handleChangeQuestionComment(
																							value,
																							question,
																							questionIndex,
																							section,
																							sectionIndex
																						);
																					}
																				}}
																			/>
																		)}
																	</Box>
																</Collapse>
															</Box>
														) : (
															<></>
														)}
													</Box>
												</Box>
											) : questionsType === Enums.THREE ? (
												<Box className='user-assess-ques-panel light-blue-panel'>
													<Box className='user-assess-ques-type user-assess-ques-slider'>
														<Box className='user-assess-ques-title'>
															{question?.isQuestionError ? (
																<Typography style={{ color: 'red' }}>{question?.isQuestionErrorMsg}</Typography>
															) : (
																<></>
															)}
															<Typography>
																{getQuestionNumber(section, question, sectionIndex, questionIndex)}
																{question?.questionsName || ''}{' '}
																{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
															</Typography>{' '}
														</Box>
														{question?.performanceRoleLinkedFormScales &&
														question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails &&
														question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length ? (
															<Box className='assessment-slider-box'>
																<Slider
																	defaultValue={0}
																	// name={`${name}`}
																	// aria-labelledby={`${name}-slider-small-steps`}
																	step={1}
																	value={getSelectedScaleValueIndex(
																		question?.ratingValue ? parseInt(question?.ratingValue) : question?.ratingValue,
																		question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																	)}
																	min={0}
																	max={
																		question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																			?.length || 0
																	}
																	valueLabelDisplay='off'
																	marks={getDynamicMarks(
																		question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
																	)}
																	onChangeCommitted={(event: any, value: any) => {
																		// console.log('onChangeCommitted ===>', value);
																		// onChangeGrowthOpportunityRating(event, value, name)
																		handleChangeScaleQuestionValue(
																			event,
																			value,
																			question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails[
																				value
																			]?.performanceRoleLinkedFormScaleDetailId,
																			question,
																			questionIndex,
																			section,
																			sectionIndex,
																			true
																		);
																	}}
																	onChange={(e: any, value: any) => {
																		// console.log('onChange ===>', value);
																		// setSliderValue(value);
																		handleChangeScaleQuestionValue(
																			e,
																			value,
																			question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails[
																				value
																			]?.performanceRoleLinkedFormScaleDetailId,
																			question,
																			questionIndex,
																			section,
																			sectionIndex,
																			false
																		);
																	}}
																	disabled={isViewMode}
																/>
																{/* {Boolean(formData) && formData.submit && !selectedValue ? (
																	<Typography variant='caption' color='error' className='error-field'>
																		{t('giveForPleaseSelect')}
																	</Typography>
																) : (
																	''
																)} */}
															</Box>
														) : (
															<></>
														)}
														{question?.isCommentBoxAvailable ? (
															<Box className='assess-comment-box'>
																{question?.isQuestionCommentError ? (
																	<Typography style={{ color: 'red' }}>
																		{question?.isQuestionCommentErrorMsg}
																	</Typography>
																) : (
																	<></>
																)}
																<OKRButton
																	id='comment-btn'
																	className='btn-small-text assess-comments-btn'
																	icon={<CommentIcon />}
																	text={
																		<>
																			{t('Comments')}{' '}
																			{question?.isCommentBoxMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
																		</>
																	}
																	handleClick={(e: any) =>
																		handleCommentsToggle(
																			e,
																			question?.performanceRoleLinkedFormDetailsId,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		)
																	}
																/>
																<Collapse in={question?.isCommentExpand} className='desc-wrap-field'>
																	<Box className='assess-comment-field editior-pane'>
																		{isViewMode ? (
																			<Box
																				dangerouslySetInnerHTML={{
																					__html: question?.questionCommentBox || '',
																				}}
																			></Box>
																		) : (
																			<CkEditor
																				placeholder={t('Write your comments')}
																				showEmoticons={true}
																				value={question?.questionCommentBox || ''}
																				handleEditorChange={(value: string) => {
																					if (question?.questionCommentBox !== value) {
																						handleChangeQuestionComment(
																							value,
																							question,
																							questionIndex,
																							section,
																							sectionIndex
																						);
																					}
																				}}
																			/>
																		)}
																	</Box>
																</Collapse>
															</Box>
														) : (
															<></>
														)}
													</Box>
												</Box>
											) : questionsType === Enums.FOUR ? (
												<Box className='user-assess-ques-panel light-blue-panel'>
													<Box className='user-assess-ques-type user-assess-ques-descriptive'>
														<Box className='user-assess-ques-title'>
															{question?.isQuestionError ? (
																<Typography style={{ color: 'red' }}>{question?.isQuestionErrorMsg}</Typography>
															) : (
																<></>
															)}
															<Typography>
																{getQuestionNumber(section, question, sectionIndex, questionIndex)}
																{question?.questionsName || ''}{' '}
																{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
															</Typography>
														</Box>
														{isViewMode ? (
															<Box
																dangerouslySetInnerHTML={{
																	__html: question?.ratingValue || '',
																}}
															></Box>
														) : (
															<CkEditor
																placeholder={t('Write your answer')}
																showEmoticons={true}
																value={question?.ratingValue || ''}
																handleEditorChange={(value: string) => {
																	if (question?.ratingValue !== value) {
																		handleChangeShortQuestionValue(
																			value,
																			question,
																			questionIndex,
																			section,
																			sectionIndex
																		);
																	}
																}}
															/>
														)}
													</Box>
												</Box>
											) : (
												<></>
											)}
										</Box>
									);
								})
							) : (
								<></>
							)}
						</Box>
					);
				})
			) : assessmentFormDetails && assessmentFormDetails?.length === 0 ? (
				<>No data found</>
			) : !assessmentFormDetails ? (
				<>Loading</>
			) : (
				<></>
			)}
			{assessmentFormDetails && assessmentFormDetails?.length && !isViewMode ? (
				<>
					<Box className='user-assessment-notes-txt'>
						<Typography variant='subtitle2'>
							Note: You can modify your responses multiple times before submitting.
						</Typography>
					</Box>
					<Box className='user-assessment-action'>
						<OKRButton
							className={'btn-link'}
							id={'btn-delete'}
							text={t('Clear Form')}
							disabled={loader || !isFormEdited}
							handleClick={handleClearAssessmentForm}
						/>
						<Box>
							<OKRButton
								className={'btn-link'}
								id={'btn-save-draft'}
								text={t('saveDraft')}
								disabled={loader}
								handleClick={handleSaveAsDraftAssessmentForm}
							/>
							<OKRButton
								className={'btn-primary'}
								id={'btn-submit'}
								text={t('Submit')}
								disabled={loader}
								handleClick={handleSubmitAssessmentForm}
							/>
						</Box>
					</Box>
				</>
			) : (
				<></>
			)}
		</Box>
	);
};
