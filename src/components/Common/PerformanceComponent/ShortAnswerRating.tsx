import React, { useState } from 'react';
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';

import CkEditor from '../CkEditor/CkEditor';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { SelfReviewIcon } from '../../../config/svg/CommonSvg';
import { PerformanceIcon } from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { getFullName, getUserName } from '../../../config/utils';

export const ShortAnswerRating = (props: any) => {
	const {
		t,
		section,
		sectionIndex,
		questionIndex,
		question,
		getQuestionNumber,
		isViewMode,
		handleChangeShortQuestionValue,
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
					{isViewMode && question?.ratingValue ? (
						<Box
							className='long-text'
							dangerouslySetInnerHTML={{
								__html: question?.ratingValue || '',
							}}
						></Box>
					) : !isViewMode ? (
						<Box className={`${question?.isQuestionError ? 'assessment-descriptive-box-error' : ''}`}>
							<CkEditor
								placeholder={t('Write your answer')}
								showEmoticons={true}
								value={question?.ratingValue || ''}
								handleEditorChange={(value: string) => {
									if (question?.ratingValue !== value) {
										handleChangeShortQuestionValue(value, question, questionIndex, section, sectionIndex);
									}
								}}
							/>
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
			<Box className={`user-assess-ques-panel light-blue-panel }`}>
				<Box className='user-assess-ques-type user-assess-ques-descriptive'>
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
								{isViewMode && question?.ratingValue ? (
									<Box
										className='long-text'
										dangerouslySetInnerHTML={{
											__html: question?.ratingValue || '',
										}}
									></Box>
								) : !isViewMode ? (
									<Box className={`${question?.isQuestionError ? 'assessment-descriptive-box-error' : ''}`}>
										<CkEditor
											placeholder={t('Write your answer')}
											showEmoticons={true}
											value={question?.ratingValue || ''}
											handleEditorChange={(value: string) => {
												if (question?.ratingValue !== value) {
													handleChangeShortQuestionValue(value, question, questionIndex, section, sectionIndex);
												}
											}}
										/>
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
