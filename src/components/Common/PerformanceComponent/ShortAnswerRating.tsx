import React, { useState, useEffect } from 'react';
import { Avatar, Box, ListItem, ListItemAvatar, ListItemText, Dialog, DialogContent, Typography } from '@material-ui/core';
import CkEditor from '../CkEditor/CkEditor';
import { PopperMenu } from '../../Admin/CommonComponent/PopperMenu';
import { SelfReviewIcon } from '../../../config/svg/CommonSvg';
import { CrossIcon } from '../../../config/svg/CommonSvgIcon';
import { PerformanceIcon } from '../../../config/svg/AssessmentSvg';
import { RequestOneOnOneIcon2 } from '../../../config/svg/PersonalFeedbackSvg';
import { getFullName, getUserName, getUserDetails } from '../../../config/utils';
import ChatBotIcon from '../../../images/chatbot_blink.svg';
import { aiBotOKRDataReader } from '../../../action/aiBot';
import { useDispatch } from 'react-redux';
import { OKRButton } from '../../Common/OKRButton';
import { ubotOKRORGID, ubotOKRProjectID } from '../../../config/url';

export const ShortAnswerRating = (props: any) => {
	const dispatch = useDispatch();
	const userDetails = getUserDetails();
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
		isActionMenuHidden = false,
		callingFrom = '',
		selectedUserAssessment,
	} = props;
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const [showIframeDialog, setShowIframeDialog] = useState<boolean>(false);
	const [iframeUrl, setIframeUrl] = useState<string>('');

	const handleClose = () => {
		setPopperMenuClicked(true);
		setAnchorEl(null);
	};

	const handleChatBotClick = () => {
		setShowIframeDialog(true);
	};

	const handleCloseModal = () => {
		setShowIframeDialog(false);
	};

	const getDetailsBasedOnKey = (keyName: string) => {
		const selectedKeyValue = isMultipleUserAssessment ? employeeDetails[keyName] : question[keyName];
		return isMultipleUserAssessment && keyName === 'ratingAssessmentId'
			? `${employeeDetails?.employeeId}_${sectionIndex}_${questionIndex}`
			: selectedKeyValue || '';
	};
	useEffect(() => {
		if (selectedUserAssessment) {
			const organizationId = '4F508629-E1FF-41C7-8942-EC0907D26D0F';//replace for env
			const projectId = '0BD76422-6F10-4125-8871-490C7213C7B0';//replace for env
			const seckey = 'authorkey';
			const moduleName = 'PMS';
			const emailId = userDetails.emailId || 'default-email@example.com';
			const employeeName = selectedUserAssessment.firstName + ' ' + selectedUserAssessment.lastName || '';
			const promptData = "List the training programs the employee has completed in H1. Evaluate the impact of these trainings on their performance. Based on the identified development areas and future role requirements, suggest additional training opportunities that would benefit the employee's professional growth.";
			const encodeBase64 = (str: string) => btoa(btoa(str));
			const orgencode = encodeBase64(`${organizationId}~${seckey}`);
			const projectencode = encodeBase64(`${projectId}~${seckey}`);
			const emailidencode = encodeBase64(`${emailId}~${seckey}`);
			const pms = encodeBase64(`${moduleName}~${seckey}`);
			const empName = encodeBase64(`${employeeName}~${seckey}`);
			const prompt = encodeBase64(`${promptData}~${seckey}`);

			setIframeUrl(`https://aiauthor-dev.unlocku.com/login?OrgId=${orgencode}&ProjId=${projectencode}&EmailId=${emailidencode}&MoName=${pms}&Prompt=${prompt}&empN=${empName}`);
		}
	}, [selectedUserAssessment]);

	async function authenticateUser() {
		try {
			const emailId = userDetails.emailId;
			const password = 'abcd';
			const organizationId = 'd78ed092-0dd6-46ea-8e08-af648f53cfc7';
			const isSSO = true;
			const projectId = '583EC284-1A50-444B-A9E7-6B5C6E52BF8B';
			const OrgSecretKey = 'ReC5vOsnE8sKfYxgtgQb';

			let userData = {
				orgId: organizationId,
				project_id: projectId,
				userId: 5, // not available in userDetails or storage
				module_name: 'PMS',
				pms_request: {
					employeeId: 1305,
					cycleId: 288,
				},
				emailId: emailId,
				password: password,
				isSSO: isSSO,
				OrgSecretKey: OrgSecretKey,
			};

			const actionDataReader: any = await dispatch(aiBotOKRDataReader(userData));
			console.log(actionDataReader.data);

			// Post the response data to the iframe
			const iframe = document.getElementById('chatbot-iframe') as HTMLIFrameElement;
			if (iframe && iframe.contentWindow) {
				iframe.contentWindow.postMessage(actionDataReader.data, '*');
			}

			return actionDataReader;
		} catch (error) {
			console.error('Error:', error);
		}
	}
	return (
		<>
			<Box className={`${isMultipleUserAssessment ? 'user-multiple-row' : 'user-assess-ques-panel light-blue-panel'}`}>
				<Box className='user-assess-ques-type user-assess-ques-descriptive'>
					{!isMultipleUserAssessment ? (
						<Box className='user-assess-ques-title'>
							{getDetailsBasedOnKey('isQuestionError') ? (
								<Box className='error-field'>
									<Typography variant='body2' className='helperText-bottom'>
										{getDetailsBasedOnKey('isQuestionErrorMsg')}
									</Typography>
								</Box>
							) : null}
							<Typography variant='h4' className='ques-title font-weight-normal'>
								<span>{getQuestionNumber(section, question, sectionIndex, questionIndex)}</span>
								{question?.questionsName || ''}
								{question?.isQuestionsMandatory ? <i style={{ color: 'red' }}>*</i> : null}
							</Typography>
						</Box>
					) : null}

					<Box className='user-assess-ques-des'>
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
										) : null}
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
													children={
														<>
															<ListItem
																id={`self_assessment_preview_${getDetailsBasedOnKey(
																	'performanceRoleLinkedFormDetailsId'
																)}_${getDetailsBasedOnKey('performanceRoleLinkedFormScaleId')}`}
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
											) : null}
										</Box>
									</Box>
								</Box>
							) : null}

							<Box className='user-assess-ques-right' style={{ position: 'relative' }}>
								<Box className='chatbot-icon' onClick={handleChatBotClick} style={{ width: '22px', position: 'absolute', zIndex: 1, top: '42px', left: '-14px' }}>
									<img src={ChatBotIcon} alt='Chatbot' style={{ cursor: 'pointer', marginTop: '10px' }} />
								</Box>
								{callingFrom === 'AdminAssessmentView' && isViewMode ? (
									<Box className={'preview-overlay'}>
										<CkEditor
											placeholder={t('Write your answer')}
											showEmoticons={true}
											value={getDetailsBasedOnKey('ratingValue') || ''}
											handleEditorChange={(value: string) => {
												if (getDetailsBasedOnKey('ratingValue') !== value) {
													handleChangeShortQuestionValue(value, question, questionIndex, section, sectionIndex);
												}
											}}
										/>
									</Box>
								) : isViewMode && getDetailsBasedOnKey('ratingValue') ? (
									<Box
										className='view-only-comment long-text'
										dangerouslySetInnerHTML={{
											__html: getDetailsBasedOnKey('ratingValue') || 'No response',
										}}
									></Box>
								) : !isViewMode ? (
									<Box
										className={`${getDetailsBasedOnKey('isQuestionError') ? 'assessment-descriptive-box-error' : ''}`}
									>
										<CkEditor
											placeholder={t('Write your answer')}
											showEmoticons={true}
											value={getDetailsBasedOnKey('ratingValue') || ''}
											handleEditorChange={(value: string) => {
												if (getDetailsBasedOnKey('ratingValue') !== value) {
													handleChangeShortQuestionValue(value, question, questionIndex, section, sectionIndex);
												}
											}}
										/>
									</Box>
								) : (
									<Typography className='no-response-txt'>No response</Typography>
								)}
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>

			<Dialog className='chat-container' open={showIframeDialog} onClose={handleCloseModal} maxWidth='md' fullWidth>
				<OKRButton
					icon={<CrossIcon />}
					className={'btn-cross'}
					id={'btn-close'}
					handleClick={handleCloseModal}
				/>
				<DialogContent className='ubot_wrapper_inner'>
					<iframe
						id='chatbot-iframe'
						src={iframeUrl}
						title='Chatbot'
						style={{ width: '100%', height: '100%', border: 'none' }}
						onLoad={authenticateUser}
					></iframe>
				</DialogContent>
			</Dialog>
		</>
	);
};
