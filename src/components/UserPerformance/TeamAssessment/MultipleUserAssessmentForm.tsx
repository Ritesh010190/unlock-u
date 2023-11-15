import React from 'react';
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
		backClicked,
	} = props;
	const { t } = useTranslation();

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
				<Box className='sub-head-right'>
					<FormControlLabel
						control={<Switch id='roleStatus' name='isActive' inputProps={{ 'aria-label': 'controlled' }} />}
						label={t('View all questions')}
						labelPlacement='end'
						className={`toggle-label`}
					/>
				</Box>
			</Box>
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
				<>
					<Box className='user-assessment-notes-txt'>
						<Typography variant='subtitle2'>
							Note: You can modify your responses multiple times before submitting.
						</Typography>
					</Box>
					<Box className='user-assessment-action multiple-assessment-action'>
						<OKRButton
							className={'btn-link'}
							id={'btn-delete'}
							text={t('Clear Form')}
							disabled={loader || !isFormEdited}
						/>
						<Box className={'action-right'}>
							<OKRButton className={'btn-link'} id={'btn-save-draft'} text={t('saveDraft')} disabled={loader} />
							<OKRButton className={'btn-primary'} id={'btn-submit'} text={t('Submit')} disabled={loader} />
							<Box className='sliding-btn'>
								<OKRButton
									className={'btn-link prev-link'}
									id={'btn-delete'}
									text={t('Previous')}
									icon={<NextIcon />}
								/>
								<OKRButton className={'btn-link next-link'} id={'btn-delete'} text={t('Next')} icon={<NextIcon />} />
							</Box>
						</Box>
					</Box>
				</>
			</Box>
		</>
	);
};
