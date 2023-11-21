import React, { useState } from 'react';
import {
	Box,
	Typography,
	FormControlLabel,
	Radio,
	RadioGroup,
	Collapse,
	Avatar,
	ListItem,
	ListItemAvatar,
	ListItemText,
} from '@material-ui/core';

import { CommentIcon, SelfReviewIcon } from '../../../config/svg/CommonSvg';

import CkEditor from '../CkEditor/CkEditor';
import { OKRButton } from '../OKRButton';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { PerformanceIcon } from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { getFullName, getUserName } from '../../../config/utils';

export const MultiChoiceRating = (props: any) => {
	const {
		t,
		section,
		sectionIndex,
		questionIndex,
		question,
		getQuestionNumber,
		isViewMode,
		handleCommentsToggle,
		handleChangeQuestionComment,
		handleChangeMultiChoiceQuestionValue,
		getSelectedMultiChoiceValue,
		isMultipleUserAssessment,
		employeeDetails = {},
		handleEmployeeActionClick,
	} = props;

	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);

	const handleClose = () => {
		setPopperMenuClicked(true);
		setAnchorEl(null);
	};
	const UserAssessmentBox = () => {
		return (
			<Box className='user-assess-ques-row'>
				{isMultipleUserAssessment ? (
					<Box className='user-assess-ques-left'>
						<Box className='user-info'>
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
												id={`self_assessment_preview_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}`}
												onClick={(e) => {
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
												id={`user_performance_snapshot_drawer_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}`}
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
												id={`one_on_one_with_employee_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}`}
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
							</Box>
						</Box>
					</Box>
				) : (
					<></>
				)}
				<Box className='user-assess-ques-right'>
					<Box className={`assessment-radio-box ${question?.isQuestionError ? 'assessment-radio-box-error' : ''}`}>
						{question?.performanceRoleLinkedFormScales &&
						question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails &&
						question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length ? (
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
													question?.ratingValue ? parseInt(question?.ratingValue) : question?.ratingValue,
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
					{question?.isCommentBoxAvailable && question?.questionCommentBox && isViewMode ? (
						<Box className='view-only-comment long-text'>
							<Box
								dangerouslySetInnerHTML={{
									__html: question?.questionCommentBox || '',
								}}
							></Box>
						</Box>
					) : question?.isCommentBoxAvailable && !isViewMode ? (
						<Box className={`assess-comment-box ${question?.isQuestionCommentError ? 'assess-comment-box-error' : ''}`}>
							{question?.isQuestionCommentError ? (
								<Box className='error-field'>
									<Typography variant='body2' className='helperText-bottom'>
										{question?.isQuestionCommentErrorMsg}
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
									{/* {isViewMode ? (
								<Box
									dangerouslySetInnerHTML={{
										__html: question?.questionCommentBox || '',
									}}
								></Box>
							) : (  */}
									<CkEditor
										placeholder={t('Write your comments')}
										showEmoticons={true}
										value={question?.questionCommentBox || ''}
										handleEditorChange={(value: string) => {
											if (question?.questionCommentBox !== value) {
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
		);
	};
	return (
		<>
			{/* {!isMultipleUserAssessment ? ( */}
			<Box className={`user-assess-ques-panel light-blue-panel `}>
				<Box className='user-assess-ques-type user-assess-ques-radio'>
					<Box className='user-assess-ques-title'>
						{question?.isQuestionError ? (
							<Box className='error-field'>
								<Typography variant='body2' className='helperText-bottom'>
									{question?.isQuestionErrorMsg}
								</Typography>
							</Box>
						) : (
							<></>
						)}
						{!isMultipleUserAssessment ? (
							<Typography>
								{getQuestionNumber(section, question, sectionIndex, questionIndex)}
								{question?.questionsName || ''}{' '}
								{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
							</Typography>
						) : (
							<></>
						)}
					</Box>
					<Box className='user-assess-ques-des'>
						<Box className='user-assess-ques-row'>
							{isMultipleUserAssessment ? (
								<Box className='user-assess-ques-left'>
									<Box className='user-info'>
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
															id={`self_assessment_preview_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}`}
															onClick={(e) => {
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
															id={`user_performance_snapshot_drawer_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}`}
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
															id={`one_on_one_with_employee_${question?.performanceRoleLinkedFormDetailsId}_${question?.performanceRoleLinkedFormScaleId}`}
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
										</Box>
									</Box>
								</Box>
							) : (
								<></>
							)}
							<Box className='user-assess-ques-right'>
								<Box
									className={`assessment-radio-box ${question?.isQuestionError ? 'assessment-radio-box-error' : ''}`}
								>
									{question?.performanceRoleLinkedFormScales &&
									question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails &&
									question?.performanceRoleLinkedFormScales?.performanceRoleLinkedFormScaleDetails?.length ? (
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
																question?.ratingValue ? parseInt(question?.ratingValue) : question?.ratingValue,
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
								{question?.isCommentBoxAvailable && question?.questionCommentBox && isViewMode ? (
									<Box className='view-only-comment long-text'>
										<Box
											dangerouslySetInnerHTML={{
												__html: question?.questionCommentBox || '',
											}}
										></Box>
									</Box>
								) : question?.isCommentBoxAvailable && !isViewMode ? (
									<Box
										className={`assess-comment-box ${
											question?.isQuestionCommentError ? 'assess-comment-box-error' : ''
										}`}
									>
										{question?.isQuestionCommentError ? (
											<Box className='error-field'>
												<Typography variant='body2' className='helperText-bottom'>
													{question?.isQuestionCommentErrorMsg}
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
												{/* {isViewMode ? (
								<Box
									dangerouslySetInnerHTML={{
										__html: question?.questionCommentBox || '',
									}}
								></Box>
							) : (  */}
												<CkEditor
													placeholder={t('Write your comments')}
													showEmoticons={true}
													value={question?.questionCommentBox || ''}
													handleEditorChange={(value: string) => {
														if (question?.questionCommentBox !== value) {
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
			{/* ) : (
				<UserAssessmentBox />
			)} */}
		</>
	);
};
