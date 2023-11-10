import React from 'react';
import { Box, Typography } from '@material-ui/core';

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
	} = props;
	return (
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
						{question?.questionsName || ''} {question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : <></>}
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
								handleChangeShortQuestionValue(value, question, questionIndex, section, sectionIndex);
							}
						}}
					/>
				)}
			</Box>
		</Box>
	);
};
