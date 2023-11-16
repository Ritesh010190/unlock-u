import React, { useState } from 'react';
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';

import CkEditor from '../CkEditor/CkEditor';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { SelfReviewIcon } from '../../../config/svg/CommonSvg';
import { PerformanceIcon } from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';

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
	} = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const handleClose = () => {
		setAnchorEl(null);
	};
	return (
		<Box className={`user-assess-ques-panel light-blue-panel ${isMultipleUserAssessment ? 'multi-user-assess' : ''}`}>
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
					<Typography>
						{getQuestionNumber(section, question, sectionIndex, questionIndex)}
						{question?.questionsName || ''} {question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
					</Typography>
				</Box>
				<Box className='user-assess-ques-des'>
					<Box className='user-assess-ques-row'>
						{isMultipleUserAssessment ? (
							<Box className='user-assess-ques-left'>
								<Box className='user-info'>
									<Box className='user-img'>
										<Avatar className='avatar-default' key={`user-icon-`} src={''}>
											DS
										</Avatar>
									</Box>
									<Box className='user-info-details'>
										<Typography variant='h4'>Amy Irving</Typography>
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
											{...props}
											children={
												<>
													<ListItem id={`mng-permission-`}>
														<ListItemAvatar>
															<SelfReviewIcon />
														</ListItemAvatar>
														<ListItemText primary={t('Self Assessment')} />
													</ListItem>
													<ListItem id={`mng-permission-`}>
														<ListItemAvatar>
															<PerformanceIcon />
														</ListItemAvatar>
														<ListItemText primary={t('performanceSnapshot')} />
													</ListItem>
													<ListItem id={`mng-permission-`}>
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
	);
};
