import React, { useState } from 'react';
import { Box, Typography, Collapse, Avatar, ListItem, ListItemAvatar, ListItemText } from '@material-ui/core';
import { Rating } from '@material-ui/lab';

import { StarBorderIcon, StarFilledIcon } from '../../../config/svg/RatingSvg';
import { CommentIcon, SelfReviewIcon } from '../../../config/svg/CommonSvg';

import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { PerformanceIcon } from '../../../config/svg/AssessmentSvg';
import { getFullName, getUserName } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import CkEditor from '../../Common/CkEditor/CkEditor';

export const StarRating = (props: any) => {
	const {
		t,
		section,
		sectionIndex,
		questionIndex,
		question,
		getQuestionNumber,
		isViewMode,
		getSelectedStartValueIndex,
		getLabelText,
		handleChangeStarQuestionValue,
		handleChangeStarQuestionHoverValue,
		handleCommentsToggle,
		handleChangeQuestionComment,
		isMultipleUserAssessment,
		employeeDetails = {},
		handleEmployeeActionClick,
		isActionMenuHidden = false,
		callingFrom = '', // AdminAssessmentView
	} = props;

	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);

	const handleClose = () => {
		setPopperMenuClicked(true);
		setAnchorEl(null);
	};
	const getDetailsBasedOnKey = (keyName: string) => {
		const selectedKeyValue = isMultipleUserAssessment ? employeeDetails[keyName] : question[keyName];

		return isMultipleUserAssessment && keyName === 'ratingAssessmentId'
			? `${employeeDetails?.employeeId}_${sectionIndex}_${questionIndex}`
			: selectedKeyValue || '';
	};
	const CustomIcon = (props: any) => {
		const { value } = props;
		let userRating = getSelectedStartValueIndex(
			getDetailsBasedOnKey('ratingValue')
				? parseInt(getDetailsBasedOnKey('ratingValue'))
				: getDetailsBasedOnKey('ratingValue'),
			question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
		);
		const hoverValue = getDetailsBasedOnKey('starRatingHoverValue');
		const lastIndex = question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length;

		return callingFrom === 'AdminAssessmentView' && isViewMode ? (
			<span className={'first-rating'}>
				<StarBorderIcon {...props} />
			</span>
		) : hoverValue && hoverValue > -1 ? (
			<span className={`${value <= hoverValue ? 'star-hover-rating' : ''}`}>
				{value <= hoverValue ? <StarFilledIcon {...props} /> : <StarBorderIcon {...props} />}
			</span>
		) : userRating ? (
			<span className={`${value === userRating ? 'selected-last-rating' : ''}`}>
				{/* ${value === 1 && userRating ? 'first-rating' : ''}  */}
				{value <= userRating ? <StarFilledIcon {...props} /> : <StarBorderIcon {...props} />}
			</span>
		) : (
			<span className={`${value === 1 ? 'first-rating' : ''} ${value === lastIndex ? 'last-rating' : ''}`}>
				<StarBorderIcon {...props} />
			</span>
		);
	};

	return (
		<>
			<Box className={`${isMultipleUserAssessment ? 'user-multiple-row' : 'user-assess-ques-panel light-blue-panel'}`}>
				<Box className={`user-assess-ques-type user-assess-ques-rating`}>
					{!isMultipleUserAssessment ? (
						<Box className='user-assess-ques-title'>
							{getDetailsBasedOnKey('isQuestionError') ? (
								<Box className='error-field'>
									<Typography variant='body2' className='helperText-bottom'>
										{getDetailsBasedOnKey('isQuestionErrorMsg')}
									</Typography>
								</Box>
							) : (
								<></>
							)}
							<Typography variant='h4' className='ques-title font-weight-normal'>
								<span>{getQuestionNumber(section, question, sectionIndex, questionIndex)}</span>
								{question?.questionsName || ''}
								{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
							</Typography>
						</Box>
					) : (
						<></>
					)}
					<Box className={'user-assess-ques-des'}>
						<Box className='user-assess-ques-row'>
							{isMultipleUserAssessment ? (
								<Box className='user-assess-ques-left'>
									<Box className='user-info'>
										{getDetailsBasedOnKey('isQuestionError') ? (
											<Box className='error-field'>
												<Typography variant='body2' className='helperText-bottom'>
													{getDetailsBasedOnKey('isQuestionErrorMsg')}
												</Typography>
											</Box>
										) : (
											<></>
										)}
										<Box className='user-img'>
											{employeeDetails?.imagePath ? (
												<Avatar className='avatar-default' src={employeeDetails.imagePath} />
											) : (
												<Avatar className='avatar-default'>
													{getUserName({
														fullName: '',
														firstName: employeeDetails?.firstName,
														lastName: employeeDetails?.lastName,
													})}
												</Avatar>
											)}
										</Box>
										<Box className='user-info-details'>
											<Typography variant='h4'>{getFullName(employeeDetails)}</Typography>
											{!isActionMenuHidden ? (
												<PopperMenu
													className={'user-menu-btn'}
													anchorEl={anchorEl}
													handleClose={handleClose}
													includeKebabMenu={true}
													menuClicked={popperMenuClicked}
													setPopperMenuClicked={setPopperMenuClicked}
													btnId={`more-btn-`}
													popperPlacement={'bottom-start'}
													popperClassName={'popper-menu'}
													// {...props}
													children={
														<>
															<ListItem
																id={`self_assessment_preview_${getDetailsBasedOnKey(
																	'performanceRoleLinkedFormDetailsId'
																)}_${getDetailsBasedOnKey('performanceRoleLinkedFormScaleId')}`}
																onClick={(e: any) => {
																	handleClose();
																	handleEmployeeActionClick(
																		e,
																		1,
																		section,
																		sectionIndex,
																		question,
																		questionIndex,
																		employeeDetails
																	);
																}}
															>
																<ListItemAvatar>
																	<SelfReviewIcon />
																</ListItemAvatar>
																<ListItemText primary={t('Self Assessment')} />
															</ListItem>
															<ListItem
																id={`user_performance_snapshot_drawer_${getDetailsBasedOnKey(
																	'performanceRoleLinkedFormDetailsId'
																)}_${getDetailsBasedOnKey('performanceRoleLinkedFormScaleId')}`}
																onClick={(e) => {
																	handleClose();
																	handleEmployeeActionClick(
																		e,
																		2,
																		section,
																		sectionIndex,
																		question,
																		questionIndex,
																		employeeDetails
																	);
																}}
															>
																<ListItemAvatar>
																	<PerformanceIcon />
																</ListItemAvatar>
																<ListItemText primary={t('performanceSnapshot')} />
															</ListItem>
															<ListItem
																id={`one_on_one_with_employee_${getDetailsBasedOnKey(
																	'performanceRoleLinkedFormDetailsId'
																)}_${getDetailsBasedOnKey('performanceRoleLinkedFormScaleId')}`}
																onClick={(e) => {
																	handleClose();
																	handleEmployeeActionClick(
																		e,
																		3,
																		section,
																		sectionIndex,
																		question,
																		questionIndex,
																		employeeDetails
																	);
																}}
															>
																<ListItemAvatar>
																	<RequestOneOnOneIcon2 />
																</ListItemAvatar>
																<ListItemText primary={t('requestOnetoOneText')} />
															</ListItem>
														</>
													}
												></PopperMenu>
											) : (
												<></>
											)}
										</Box>
									</Box>
								</Box>
							) : (
								<></>
							)}
							<Box className='user-assess-ques-right'>
								{question?.performanceRoleLinkedFormScales &&
								question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails &&
								question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length ? (
									<Box
										className={`assessment-rating-box ${
											getDetailsBasedOnKey('isQuestionError') ? 'assessment-rating-box-error' : ''
										}`}
									>
										<Rating
											name={`${
												question?.performanceRoleLinkedFormScales?.name
													? `${
															question?.performanceRoleLinkedFormDetailsId
													  }_${question?.performanceRoleLinkedFormScales?.name.replaceAll(' ', '_')}`
													: ''
											}_${getDetailsBasedOnKey('ratingAssessmentId')}`}
											precision={1}
											size='large'
											// icon={<StarFilledIcon />}
											// emptyIcon={<StarBorderIcon />}
											disabled={isViewMode}
											IconContainerComponent={CustomIcon}
											value={getSelectedStartValueIndex(
												getDetailsBasedOnKey('ratingValue')
													? parseInt(getDetailsBasedOnKey('ratingValue'))
													: getDetailsBasedOnKey('ratingValue'),
												question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
											)}
											max={question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length}
											getLabelText={(value: number) =>
												getLabelText(
													value,
													question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails
												)
											}
											onChange={(event, newValue) => {
												const selectedStarId = newValue
													? question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails[
															newValue - 1
													  ]?.performanceRoleLinkedFormScaleDetailId
													: 0;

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
								{callingFrom === 'AdminAssessmentView' && isViewMode ? (
									<Box className={'assess-comment-box'}>
										<OKRButton
											id='comment-btn'
											className='btn-small-text assess-comments-btn'
											icon={<CommentIcon />}
											disabled={true}
											text={
												<>
													{t('Comments')} {question?.isCommentBoxMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
												</>
											}
											handleClick={(e: any) => {}}
										/>
										<Box className='assess-comment-field editior-pane preview-overlay'>
											<CkEditor
												placeholder={t('Write your comments')}
												showEmoticons={true}
												value={''}
												handleEditorChange={(value: string) => {}}
											/>
										</Box>
									</Box>
								) : question?.isCommentBoxAvailable && getDetailsBasedOnKey('questionCommentBox') && isViewMode ? (
									<Box className='view-only-comment long-text'>
										<Box
											dangerouslySetInnerHTML={{
												__html: getDetailsBasedOnKey('questionCommentBox') || '-',
											}}
										></Box>
									</Box>
								) : question?.isCommentBoxAvailable && !isViewMode ? (
									<Box
										className={`assess-comment-box ${
											getDetailsBasedOnKey('isQuestionCommentError') ? 'assess-comment-box-error' : ''
										}`}
									>
										{getDetailsBasedOnKey('isQuestionCommentError') ? (
											<Box className='error-field'>
												<Typography variant='body2' className='helperText-bottom'>
													{getDetailsBasedOnKey('isQuestionCommentErrorMsg')}
												</Typography>
											</Box>
										) : (
											<></>
										)}
										<OKRButton
											id='comment-btn'
											className='btn-small-text assess-comments-btn'
											icon={<CommentIcon />}
											text={
												<>
													{t('Comments')} {question?.isCommentBoxMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
												</>
											}
											handleClick={(e: any) =>
												handleCommentsToggle(
													e,
													getDetailsBasedOnKey('performanceRoleLinkedFormDetailsId'),
													question,
													questionIndex,
													section,
													sectionIndex
												)
											}
										/>
										<Collapse in={getDetailsBasedOnKey('isCommentExpand')} className='assessment-comments-field'>
											<Box className='assess-comment-field editior-pane'>
												{/* {isViewMode ? (
													<Box
														dangerouslySetInnerHTML={{
															__html: question?.questionCommentBox || '',
														}}
													></Box>
												) : ( */}
												<CkEditor
													placeholder={t('Write your comments')}
													showEmoticons={true}
													value={getDetailsBasedOnKey('questionCommentBox') || ''}
													handleEditorChange={(value: string) => {
														if (getDetailsBasedOnKey('questionCommentBox') !== value) {
															handleChangeQuestionComment(value, question, questionIndex, section, sectionIndex);
														}
													}}
												/>
												{/* )} */}
											</Box>
										</Collapse>
									</Box>
								) : (
									<></>
								)}
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
