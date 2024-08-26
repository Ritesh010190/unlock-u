import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, Link, Tooltip, Typography } from '@material-ui/core';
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
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { NoRecordPerformance } from '../NoRecordPerformance';
import { getLocalStorageItem } from '../../../services/StorageService';
import { InfoprolearningDomainName } from '../../../config/constant';
import { ManagerAssessmentGuideTemplateUrl, SelfAssessmentGuideTemplateUrl } from '../../../config/url';
import { DownloadIcon } from '../../../config/svg/CommonSvg';
import { aiAuthorLogin, aiBotOKRDataReader } from '../../../action/aiBot';
import { useDispatch } from 'react-redux';
import { getUserDetails } from '../../../config/utils';

export const UserAssessmentForm = (props: any) => {
	const dispatch = useDispatch();
	const userDetails = getUserDetails();
	const cycleId = getLocalStorageItem('cycleId') || 0;
	console.log("", userDetails);
	const {
		// performanceCycle,
		// defaultAssessmentFormDetails,
		assessmentFormDetails,
		// questionTypeMasterData,
		callingFrom, // AdminAssessmentView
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
		isAssessmentPopup = false,
		handleSectionToggle = () => { },
		handleOneOnOneClick = () => { },
		disableDraftBtn = false,
		selfAssessmentVisibilityData,
		selectedUserAssessment,
	} = props;
	const { t } = useTranslation();
	const tenantData = JSON.parse(getLocalStorageItem('TenantData') || '{}');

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

	useEffect(() => {
		async function authenticateUser() {
			try {
				const emailId = userDetails.emailId;
				const password = 'abcd';
				const organizationId = '3147798D-43B1-4937-A2F5-3B64D8EC70DF';
				const isSSO = true;
				const projectId = 'FE3C7C3E-F15C-465C-80CD-55F80F2A9253';
				const OrgSecretKey = 'VWPHUE31ueytwSM4WNT3'

				let userData = {
					emailId: emailId,
					password: password,
					organizationId: organizationId,
					isSSO: isSSO,
					projectId: projectId,
					OrgSecretKey: OrgSecretKey
				};

				const actionResult: any = await dispatch(aiAuthorLogin(userData));
				if (actionResult && actionResult.data) {

					let userData = {
						orgId: organizationId,
						project_id: projectId,
						userId:5, // not available in userDetails or storage
						module_name: "PMS",
						pms_request: {
							employeeId: userDetails.employeeId,
							cycleId: cycleId
						},   
						emailId: emailId,
							password: password,
							isSSO: isSSO,
							OrgSecretKey: OrgSecretKey
						};


						const actionDataReader: any = await dispatch(aiBotOKRDataReader(userData));
						console.log(actionDataReader.data);
					}
					console.log(actionResult.data);
					return actionResult;
				} catch (error) {
					console.error("Error:", error);
				}
			}

		authenticateUser();
		}, [dispatch]);

	const getLabelText = (value: number, labels: any) => {
		return `${labels[value - 1]?.name || ''}`;
	};
	const getDynamicMarks = (marksLength: any, ratingValue: any) => {
		const marks = marksLength?.map((item: any, index: number) => ({
			...item,
			value: index + 1,
			label:
				index === 0 || index === marksLength?.length - 1 ? (
					<span
						className={`${ratingValue ? '' : 'show_slider_label'} ${!ratingValue ? '' : ratingValue - 1 === index ? 'show-selected-label-value' : 'hide_slider_label'
							}`}
					>
						{item?.name || index.toString()}
					</span>
				) : (
					<span
						className={`${ratingValue ? '' : 'show_slider_label'} ${!ratingValue ? '' : ratingValue - 1 === index ? 'show-selected-label-value' : 'hide_slider_label'
							}`}
					>
						{item?.name || index.toString()}
					</span>
				),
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
		return marks > -1 ? marks + 1 : 0;
	};
	const getSelectedStartValueIndex = (selectedStartId: any, starItem: any) => {
		const marks = starItem?.findIndex((item: any) => item?.performanceRoleLinkedFormScaleDetailId === selectedStartId);
		// console.log(selectedStartId, starItem, marks);
		return marks > -1 ? marks + 1 : 0;
	};
	const getSelectedMultiChoiceValue = (selectedScaleId: any, performanceRoleLinkedFormScaleDetailId: any) => {
		return Boolean(selectedScaleId === performanceRoleLinkedFormScaleDetailId) || false;
	};
	const getQuestionNumber = (section: any, question: any, sectionIndex: number, questionIndex: number) => {
		// let quesNum = 0;
		// if (sectionIndex === 0) {
		// 	quesNum = quesNum + questionIndex + 1;
		// } else {
		// 	const data = assessmentFormDetails[sectionIndex - 1]?.performanceRoleLinkedFormDetails?.length;
		// 	quesNum = quesNum + data + questionIndex + 1;
		// }

		return `${question?.questionNumber || 0}. `;
	};

	return (
		<Box className='user-assessment-section-area'>
			<Box className='user-assessment-guide-link'>
				{tenantData && tenantData.domainName === InfoprolearningDomainName ? (
					selfAssessmentVisibilityData?.selfAssessment ? (
						<>
							<Typography variant='h5'>
								<Link
									id={'download-temp-self-assess-guide'}
									target='_blank'
									rel='noopener noreferrer'
									href={SelfAssessmentGuideTemplateUrl}
								>
									<span>
										<DownloadIcon />
									</span>
									{t('Self Assessment Guide')}
								</Link>
							</Typography>
						</>
					) : (
						<>
							{selectedUserAssessment && selectedUserAssessment?.piFilePath ? (
								<Typography variant='h5'>
									<Link
										id={'download-pi-form'}
										target='_blank'
										rel='noopener noreferrer'
										href={selectedUserAssessment?.piFilePath}
									>
										<span>
											<DownloadIcon />
										</span>
										{selectedUserAssessment?.firstName + t(`'s PI Report`)}
									</Link>
								</Typography>
							) : (
								<></>
							)}
							<Typography variant='h5'>
								<Link
									id={'download-temp-manager-assess-guide'}
									target='_blank'
									rel='noopener noreferrer'
									href={ManagerAssessmentGuideTemplateUrl}
								>
									<span>
										<DownloadIcon />
									</span>
									{t('Manager Assessment Guide')}
								</Link>
							</Typography>
						</>
					)
				) : (
					<></>
				)}
			</Box>
			{assessmentFormDetails && assessmentFormDetails?.length ? (
				assessmentFormDetails?.map((section: any, sectionIndex: number) => {
					const { performanceRoleLinkedFormSectionId = 0, performanceRoleLinkedFormDetails } = section;
					return (
						<Box
							className='user-assessment-ques-area'
							key={`section_index_value_${performanceRoleLinkedFormSectionId}`}
						>
							<Box
								className={`user-assessment-ques-head ${section?.isSectionExpand ? 'expand-head' : 'collapse-head'}`}
							>
								{isAssessmentPopup ? (
									<>
										<Tooltip arrow title={section?.isSectionExpand ? t('collapseLabel') : t('expendLabel')}>
											<Box
												className={`rotating-arrow ${section?.isSectionExpand ? 'expand' : 'collapse'}`}
												onClick={(e: any) => handleSectionToggle(e, sectionIndex)}
											>
												<RightArrowIcon />
											</Box>
										</Tooltip>
									</>
								) : (
									<></>
								)}
								<Typography variant='h4'>{section?.name || ''}</Typography>
								<Typography>{section?.description || ''}</Typography>
							</Box>
							{performanceRoleLinkedFormDetails && performanceRoleLinkedFormDetails?.length ? (
								performanceRoleLinkedFormDetails.map((question: any, questionIndex: number) => {
									const { questionsType } = question;
									return (
										<Collapse
											in={isAssessmentPopup ? section?.isSectionExpand : true}
											className='assessment-comments-field'
										>
											<Box
												className='user-assess-ques-list'
												key={`section_question_index_value_${performanceRoleLinkedFormSectionId}_${question?.performanceRoleLinkedFormDetailsId}_${question?.ratingAssessmentId}`}
												id={`section_question_index_value_${performanceRoleLinkedFormSectionId}_${question?.performanceRoleLinkedFormDetailsId}_${question?.ratingAssessmentId}`}
											>
												{questionsType === Enums.ONE ? (
													<>
														<StarRating
															t={t}
															section={section}
															sectionIndex={sectionIndex}
															questionIndex={questionIndex}
															question={question}
															getQuestionNumber={getQuestionNumber}
															isViewMode={isViewMode}
															getSelectedStartValueIndex={getSelectedStartValueIndex}
															getLabelText={getLabelText}
															handleChangeStarQuestionValue={handleChangeStarQuestionValue}
															handleChangeStarQuestionHoverValue={handleChangeStarQuestionHoverValue}
															handleCommentsToggle={handleCommentsToggle}
															handleChangeQuestionComment={handleChangeQuestionComment}
															callingFrom={callingFrom}
														/>
													</>
												) : questionsType === Enums.TWO ? (
													<>
														<MultiChoiceRating
															t={t}
															section={section}
															sectionIndex={sectionIndex}
															questionIndex={questionIndex}
															question={question}
															getQuestionNumber={getQuestionNumber}
															isViewMode={isViewMode}
															handleCommentsToggle={handleCommentsToggle}
															handleChangeQuestionComment={handleChangeQuestionComment}
															handleChangeMultiChoiceQuestionValue={handleChangeMultiChoiceQuestionValue}
															getSelectedMultiChoiceValue={getSelectedMultiChoiceValue}
															callingFrom={callingFrom}
														/>
													</>
												) : questionsType === Enums.THREE ? (
													<>
														<SliderRating
															t={t}
															section={section}
															sectionIndex={sectionIndex}
															questionIndex={questionIndex}
															question={question}
															getQuestionNumber={getQuestionNumber}
															isViewMode={isViewMode}
															handleCommentsToggle={handleCommentsToggle}
															handleChangeQuestionComment={handleChangeQuestionComment}
															getSelectedScaleValueIndex={getSelectedScaleValueIndex}
															getDynamicMarks={getDynamicMarks}
															handleChangeScaleQuestionValue={handleChangeScaleQuestionValue}
															callingFrom={callingFrom}
														/>
													</>
												) : questionsType === Enums.FOUR ? (
													<>
														<ShortAnswerRating
															t={t}
															section={section}
															sectionIndex={sectionIndex}
															questionIndex={questionIndex}
															question={question}
															getQuestionNumber={getQuestionNumber}
															isViewMode={isViewMode}
															handleChangeShortQuestionValue={handleChangeShortQuestionValue}
															callingFrom={callingFrom}
														/>
													</>
												) : (
													<></>
												)}
											</Box>
										</Collapse>
									);
								})
							) : (
								<></>
							)}
						</Box>
					);
				})
			) : assessmentFormDetails && assessmentFormDetails?.length === 0 ? (
				<NoRecordPerformance message={'No data found self'} handleOneOnOneClick={handleOneOnOneClick} />
			) : !assessmentFormDetails ? (
				<Box className='loading-center-type1'>Loading</Box>
			) : (
				<></>
			)}
			{console.log(isViewMode)}
			{assessmentFormDetails && assessmentFormDetails?.length && !isViewMode ? (
				<>
					<Box className='user-assessment-notes-txt'>
						<Typography variant='subtitle2'>
							{t('note')} {t('prsResponseModifyNote')}
						</Typography>
					</Box>
					<Box className='user-assessment-action'>
						<OKRButton
							className={'btn-link'}
							id={'btn-delete'}
							text={t('clearForm')}
							disabled={loader || !isFormEdited}
							handleClick={handleClearAssessmentForm}
						/>
						<Box>
							{!disableDraftBtn && (
								<OKRButton
									className={'btn-link'}
									id={'btn-save-draft'}
									text={t('saveDraft')}
									disabled={loader}
									handleClick={handleSaveAsDraftAssessmentForm}
								/>
							)}
							<OKRButton
								className={'btn-primary'}
								id={'btn-submit'}
								text={t('submit')}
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
