import React from 'react';
import { Box, Typography, FormControlLabel, Radio, RadioGroup, Collapse } from '@material-ui/core';

import { CommentIcon } from '../../../config/svg/CommonSvg';

import CkEditor from '../CkEditor/CkEditor';
import { OKRButton } from '../OKRButton';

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
	} = props;
	return (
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
						{question?.questionsName || ''} {question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
					</Typography>
				</Box>
				<Box className='assessment-radio-box'>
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
				{question?.isCommentBoxAvailable ? (
					<Box className='assess-comment-box'>
						{question?.isQuestionCommentError ? (
							<Typography style={{ color: 'red' }}>{question?.isQuestionCommentErrorMsg}</Typography>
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
												handleChangeQuestionComment(value, question, questionIndex, section, sectionIndex);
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
	);
};
