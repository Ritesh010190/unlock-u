import React from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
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

export const MultipleUserAssessmentForm = (props: any) => {
	const {
		// performanceCycle,
		// defaultAssessmentFormDetails,
		assessmentFormDetails,
		// questionTypeMasterData,
		// callingFrom,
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

	return (
		<Box className='user-assessment-section-area'>
			<Box className='user-assessment-ques-area' key={`section_index_value_`}>
				<Box className='user-assessment-ques-head'>
					<Typography variant='h5'>{'Start and Slider Rating Question '}</Typography>
					<Typography>{'Star and Slider Rating Question Description'}</Typography>
				</Box>
				<Box
					className='user-assess-ques-list'
					key={`section_question_index_value_`}
					id={`section_question_index_value_`}
				>
					<StarRating
						t={t}
						section={{}}
						sectionIndex={0}
						questionIndex={0}
						question={{}}
						getQuestionNumber={() => {}}
						isViewMode={isViewMode}
						getSelectedStartValueIndex={0}
						getLabelText={() => {}}
						handleChangeStarQuestionValue={handleChangeStarQuestionValue}
						handleChangeStarQuestionHoverValue={handleChangeStarQuestionHoverValue}
						handleCommentsToggle={handleCommentsToggle}
						handleChangeQuestionComment={handleChangeQuestionComment}
						isMultipleUserAssessment={true}
					/>
					<MultiChoiceRating
						t={t}
						section={{}}
						sectionIndex={0}
						questionIndex={0}
						question={{}}
						getQuestionNumber={() => {}}
						isViewMode={isViewMode}
						handleCommentsToggle={handleCommentsToggle}
						handleChangeQuestionComment={handleChangeQuestionComment}
						handleChangeMultiChoiceQuestionValue={handleChangeMultiChoiceQuestionValue}
						getSelectedMultiChoiceValue={() => {}}
						isMultipleUserAssessment={true}
					/>
					<SliderRating
						t={t}
						section={{}}
						sectionIndex={0}
						questionIndex={0}
						question={{}}
						getQuestionNumber={() => {}}
						isViewMode={isViewMode}
						handleCommentsToggle={handleCommentsToggle}
						handleChangeQuestionComment={handleChangeQuestionComment}
						getSelectedScaleValueIndex={0}
						getDynamicMarks={() => {}}
						handleChangeScaleQuestionValue={handleChangeScaleQuestionValue}
						isMultipleUserAssessment={true}
					/>
					<ShortAnswerRating
						t={t}
						section={{}}
						sectionIndex={0}
						questionIndex={0}
						question={{}}
						getQuestionNumber={() => {}}
						isViewMode={isViewMode}
						handleChangeShortQuestionValue={handleChangeShortQuestionValue}
						isMultipleUserAssessment={true}
					/>
				</Box>
			</Box>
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
