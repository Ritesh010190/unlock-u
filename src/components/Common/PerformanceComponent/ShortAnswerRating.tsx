import React from 'react';
import { Avatar, Box, Typography } from '@material-ui/core';

import CkEditor from '../CkEditor/CkEditor';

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
									</Box>
								</Box>
							</Box>
						) : (
							<></>
						)}
						<Box className='user-assess-ques-right'>
							{isViewMode ? (
								<Box
									dangerouslySetInnerHTML={{
										__html: question?.ratingValue || '',
									}}
								></Box>
							) : (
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
							)}
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
