/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable no-restricted-globals */
import React, { useState, useEffect, Fragment, useCallback } from 'react';
import {
	Typography,
	List,
	ListItem,
	ListItemText,
	FormControl,
	InputLabel,
	TextField,
	Button,
	Collapse,
	Avatar,
	ListItemAvatar,
} from '@material-ui/core';
import GlobalSearch from '../Common/GlobalSearch';
import { getLocalStorageItem } from '../../services/StorageService';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import LinearLoader from '../Common/Loader';
import { REQUEST_TYPE_KR, REQUEST_TYPE_OKR } from '../../config/constant';
import { createUUID, getTime, getUserName } from '../../config/utils';
import { useTranslation } from 'react-i18next';

export default function AskFeedback(props) {
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const { t } = useTranslation();
	const {
		notificationBy,
		isAskFeedback,
		objective,
		type,
		objId,
		requestOneOnOne,
		askFeedbackStatus,
		giveFeedbackStatus,
		feedbackOneOnOneStatus,
		feedbackRequestId,
	} = props;
	const { objectiveName, myGoalsDetails, keyDetails, feedbackOnTypeId } = objective || {
		feedbackOnTypeId: 0,
		objectiveName: '',
		myGoalsDetails: [],
	};
	const [checked, setChecked] = useState(false);
	const [loader, setLoader] = useState(false);
	const keysDetail = keyDetails ? keyDetails : myGoalsDetails;
	const typeOnId = keyDetails ? objective.feedbackOnId : objId ? objId : objective.goalObjectiveId;

	const [formData, setFormData] = useState({
		message: type === 'okr' || feedbackOnTypeId === 1 ? t('giveFeedbackOkr') : t('giveFeedbackKr'),
		submit: false,
	});

	useEffect(() => {
		if (isAskFeedback) {
			setFormData({
				...formData,
				message: type === 'okr' || feedbackOnTypeId === 1 ? t('askFeedbackOkr') : t('askFeedbackKr'),
			});
		} else if (requestOneOnOne) {
			setFormData({
				...formData,
				message: t('appreciateTimeOnetoOne'),
			});
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isAskFeedback, requestOneOnOne]);

	useEffect(() => {
		if (askFeedbackStatus === 'success' || askFeedbackStatus === 'error') {
			setLoader(false);
		} else if (giveFeedbackStatus === 'success' || giveFeedbackStatus === 'error') {
			setLoader(false);
		} else if (feedbackOneOnOneStatus === 'success' || feedbackOneOnOneStatus === 'error') {
			setLoader(false);
		} else if (
			askFeedbackStatus === 'pending' ||
			giveFeedbackStatus === 'pending' ||
			feedbackOneOnOneStatus === 'pending'
		) {
			setLoader(true);
		}

		if (askFeedbackStatus === 'success' || giveFeedbackStatus === 'success' || feedbackOneOnOneStatus === 'success') {
			props.setFormDataUpdated(false);
		}
	}, [askFeedbackStatus, giveFeedbackStatus, feedbackOneOnOneStatus]);

	const handleChange = (e) => {
		e.preventDefault();
		setChecked((prev) => !prev);
	};

	const setMessageValue = (event) => {
		props.setFormDataUpdated(true);
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, message: event.target.value });
	};

	const submitRequest = (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 2) {
			props.handleDrawerConfirmation(event);
		} else {
			setFormData({ ...formData, submit: true });

			if (formData.message.trim() !== '') {
				feedbackRequest(event);
			}
		}
	};

	const feedbackRequest = (e) => {
		const feedbackOnTypeId = type === 'okr' ? REQUEST_TYPE_OKR : REQUEST_TYPE_KR;
		const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
		if (userDetail) {
			if (isAskFeedback) {
				if (formData.selectedUser) {
					const feedbackAsk = {
						raisedTypeId: 1,
						raisedForId: formData.selectedUser[0].employeeId,
						feedbackById: userDetail.employeeId,
						feedbackOnTypeId,
						feedbackOnId: type === 'okr' ? objective.goalObjectiveId : getSelectedKR(),
						requestRemark: formData.message,
					};
					props.askFeedback(feedbackAsk);
				}
			} else if (requestOneOnOne) {
				if (formData.selectedUser && formData.selectedUser[0]) {
					const typeId = type === 'okr' ? objective.goalObjectiveId : getSelectedKR();
					props.handleRequestOnToOne(
						e,
						feedbackOnTypeId,
						typeId,
						formData.selectedUser[0].employeeId,
						formData.message,
						2
					);
				}
			} else if (getLocalStorageItem('currentUser') || props.currentUser || keyDetails) {
				const currentUser = JSON.parse(getLocalStorageItem('currentUser')) || props.currentUser;
				let feedTypeId = feedbackOnTypeId;
				let feedbackOnId =
					type === 'okr' || objective.feedbackOnTypeId === 1 ? objective.goalObjectiveId : getSelectedKR();
				let raisedForId = currentUser ? currentUser.employeeId : 0;

				if (keyDetails) {
					feedTypeId = objective.feedbackOnTypeId;
					feedbackOnId = objective.feedbackOnId;
					raisedForId = notificationBy;
				}
				const giveFeedback = {
					feedbackDetailId: 0,
					raisedTypeId: 1,
					raisedForId,
					feedbackRequestId: feedbackRequestId ? feedbackRequestId : 0,
					feedbackOnTypeId: feedTypeId,
					feedbackOnId,
					sharedRemark: formData.message,
					status: 3,
				};
				props.giveFeedback(giveFeedback);
			}
			// eslint-disable-next-line no-restricted-globals
		}
	};

	const onSelectedUser = (selected) => {
		setFormData({ ...formData, selectedUser: selected });
	};

	const getSelectedKR = () => {
		const selectedKR = keysDetail.find((item) => item.goalKeyId === typeOnId);
		return selectedKR?.goalKeyId;
	};

	const handleEvent = (event) => {
		event.preventDefault();
		event.stopPropagation();
	};

	const callbackRef = useCallback((inputElement) => {
		setTimeout(() => {
			if (inputElement) {
				//inputElement.focus();
			}
		}, 2000);
	}, []);

	const givenByDetail = (feedback) => {
		return (
			<ListItem alignItems='flex-start'>
				<ListItemAvatar>
					{feedback.imagePath ? <Avatar src={feedback.imagePath} /> : <Avatar>{getUserName(feedback)}</Avatar>}
				</ListItemAvatar>
				<ListItemText
					primary={`${feedback.firstName} ${feedback.lastName}`}
					secondary={
						<Fragment>
							<Typography component='small' variant='body2'>
								{getTime(feedback.createdOn)}
							</Typography>
							<Typography component='span'>{feedback.feedbackDetail}</Typography>
						</Fragment>
					}
				/>
			</ListItem>
		);
	};

	return (
		<Fragment>
			<div className='okr-drawer-area' onClick={handleEvent}>
				<div className='drawer-head'>
					{!requestOneOnOne ? (
						<Typography variant='h4'>{isAskFeedback ? t('requestFeedback') : t('giveFeedback')}</Typography>
					) : (
						<Typography variant='h4'>{t('requestOnetoOne')}</Typography>
					)}
				</div>
				{loader && (
					<LinearLoader data={props.giveFeedbackStatus === 'success' || props.askFeedbackStatus === 'success'} />
				)}
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-objective'>
							<Typography variant='body2' component='span'>
								{/**objective.type === 2 ? 'Organizational' : 'Aspirational' */}
							</Typography>
							<Typography className={type === 'okr' ? 'active-obj' : ''}>{objectiveName}</Typography>
						</div>
						<div className='okr-keys key-result'>
							{type === 'okr' || feedbackOnTypeId === 1 ? (
								<Fragment>
									<Button
										variant='contained'
										className={checked ? 'btn3 btn-collapsed' : 'btn3'}
										onClick={(e) => handleChange(e)}
									>
										{`${keysDetail ? keysDetail.length : 0} ${t('keyResults')}`}
										<RightArrowIcon />
									</Button>
									<Collapse in={checked}>
										<List>
											{keysDetail &&
												keysDetail.map((item) => (
													<ListItem key={createUUID()}>
														<ListItemText primary={item.keyDescription} />
													</ListItem>
												))}
										</List>
									</Collapse>
								</Fragment>
							) : (
								<List>
									<ListItem>
										<ListItemText
											className='active-key'
											primary={keysDetail.find((item) => item.goalKeyId === typeOnId).keyDescription}
										/>
									</ListItem>
								</List>
							)}
						</div>

						{/* <div className='feedback-comments-area view-feedback-area'>
							{feedbackData.feedbackResponses && feedbackData.feedbackResponses.length > 0 ? (
								feedbackData.feedbackResponses.map((feedback) => (
									<div
										className={
											feedbackDetailId === feedback.feedbackDetailId ? 'feedback-comments active' : 'feedback-comments'
										}
										key={`feedback${feedback.feedbackDetailId}`}
										onClick={(e) => handleAnimation(e, feedback.feedbackDetailId)}
									>
										<div
											className={
												feedbackDetailId === feedback.feedbackDetailId
													? 'comments-zoom-out animate animate-fadeOut'
													: 'comments-zoom-out animate animate-fadeIn'
											}
										>
											<Box display='flex' justifyContent='space-between'>
												<Typography variant='body2'>
													Given By: {feedback.firstName} {feedback.lastName}
												</Typography>
												<Typography variant='body2'>{getTime(feedback.createdOn)}</Typography>
											</Box>
											<Typography>{feedback.feedbackDetail}</Typography>
										</div>
										<div
											className={
												feedbackDetailId === feedback.feedbackDetailId
													? 'comments-zoom-in animate animate-fadeIn'
													: 'comments-zoom-in animate animate-fadeOut'
											}
										>
											<List className='comments-list'>
												{feedback.askByRequestRemark && (
													<ListItem alignItems='flex-start'>
														<ListItemAvatar>
															{feedback.askByImagePath ? (
																<Avatar src={feedback.askByImagePath} />
															) : (
																<Avatar>
																	{getUserName({
																		firstName: feedback.askByFirstName,
																		lastName: feedback.askByLastName,
																	})}
																</Avatar>
															)}
														</ListItemAvatar>
														<ListItemText
															primary={`Requested By: ${feedback.askByFirstName} ${feedback.askByLastName}`}
															secondary={
																<Fragment>
																	<Typography component='small' variant='body2'>
																		{getTime(feedback.askByCreatedOn)}
																	</Typography>
																	<Typography component='span'>{feedback.askByRequestRemark}</Typography>
																</Fragment>
															}
														/>
													</ListItem>
												)}

												{givenByDetail(feedback)}

												<List className='comments-sub-list'>
													{feedback.feedbackComments.map((comment) => (
														<ListItem alignItems='flex-start' key={`comment${comment.commentId}`}>
															<ListItemAvatar>
																{comment.imagePath ? (
																	<Avatar src={comment.imagePath} />
																) : (
																	<Avatar>{getUserName(comment)}</Avatar>
																)}
															</ListItemAvatar>
															<ListItemText
																primary={`${comment.firstName} ${comment.lastName}`}
																secondary={
																	<Fragment>
																		<Typography component='small' variant='body2'>
																			{getTime(comment.createdOn)}
																		</Typography>
																		<Typography component='span'>{comment.comment}</Typography>
																	</Fragment>
																}
															/>
														</ListItem>
													))}
												</List>
											</List>
										</div>
									</div>
								))
							) : !loader ? (
								<Typography>{t('noFeedbackAvailable')}</Typography>
							) : (
								<Typography></Typography>
							)}
						</div>
						 */}
						<div className='okr-drawer-form-area okr-new-form-area'>
							<form className='okr-form-fields' noValidate autoComplete='off'>
								{isAskFeedback || requestOneOnOne ? (
									<Fragment>
										<FormControl className='feedback-employee-search' variant='outlined'>
											<InputLabel shrink htmlFor='ask-feedback-from' margin={10}>
												{isAskFeedback ? t('askFeedbackFromWho') : t('withWhomOnetoOne')}
											</InputLabel>
											<GlobalSearch module={'feedback'} onSelectedUser={onSelectedUser} {...props} />
											{!formData.selectedUser && formData.submit ? (
												<Typography variant='caption' color='error'>
													{t('selectEmployee')}
												</Typography>
											) : (
												''
											)}
										</FormControl>
										<FormControl className='feedback-message' variant='outlined' style={{ width: '100%' }}>
											<TextField
												label='Message'
												multiline
												rows={4}
												placeholder={t('typeMessageHere')}
												value={formData.message}
												autoFocus
												onFocus={handleEvent}
												onChange={setMessageValue}
												error={formData.submit && formData.message.trim() === ''}
												helperText={formData.submit && formData.message.trim() === '' ? t('enterValidMessage') : ''}
											/>
										</FormControl>
									</Fragment>
								) : (
									<Fragment>
										{objective.askByRequestRemark && objective.askByCreatedOn ? (
											//=== if giving feedback when someone asked and redirected from notification
											<div className={`feedback-comments active`}>
												<div className={'comments-zoom-out '}>
													<List className='comments-sub-list'>
														<ListItem alignItems='flex-start'>
															<ListItemAvatar>
																{objective.askByImagePath ? (
																	<Avatar src={objective.askByImagePath} />
																) : (
																	<Avatar>
																		{getUserName({
																			firstName: objective.askByFirstName,
																			lastName: objective.askByLastName,
																		})}
																	</Avatar>
																)}
															</ListItemAvatar>
															<ListItemText
																primary={`${objective.askByFirstName ? objective.askByFirstName : ''} ${
																	objective.askByLastName ? objective.askByLastName : ''
																}`}
																secondary={
																	<Fragment>
																		<Typography component='small' variant='body2'>
																			{objective.askByCreatedOn ? getTime(objective.askByCreatedOn) : ''}
																		</Typography>
																		<Typography component='span'>
																			{objective.askByRequestRemark ? objective.askByRequestRemark : ''}
																		</Typography>
																	</Fragment>
																}
															/>
														</ListItem>
													</List>
												</div>

												<FormControl
													className='feedback-message feedback-item feedback-msg'
													variant='outlined'
													style={{ width: '100%' }}
												>
													<ListItem alignItems='flex-start'>
														<ListItemAvatar>
															{userDetail.imagePath ? (
																<Avatar src={userDetail.imagePath} />
															) : (
																<Avatar>{getUserName(userDetail)}</Avatar>
															)}
														</ListItemAvatar>
														<ListItemText
															primary={`${userDetail.firstName} ${userDetail.lastName}`}
															className='feedback-field'
															secondary={
																<TextField
																	label=''
																	multiline
																	rows={4}
																	placeholder={t('typeMessageHere')}
																	value={formData.message}
																	inputRef={callbackRef}
																	// onFocus={handleEvent}
																	onChange={setMessageValue}
																	error={formData.submit && formData.message.trim() === ''}
																	helperText={
																		formData.submit && formData.message.trim() === '' ? t('enterValidMessage') : ''
																	}
																/>
															}
														/>
													</ListItem>
												</FormControl>
											</div>
										) : (
											//=== if giving feedback directly by going to others goal
											<FormControl className='feedback-message' variant='outlined' style={{ width: '100%' }}>
												<TextField
													label='Message'
													multiline
													rows={4}
													placeholder={t('typeMessageHere')}
													value={formData.message}
													inputRef={callbackRef}
													// onFocus={handleEvent}
													onChange={setMessageValue}
													error={formData.submit && formData.message.trim() === ''}
													helperText={formData.submit && formData.message.trim() === '' ? t('enterValidMessage') : ''}
												/>
											</FormControl>
										)}
									</Fragment>
								)}
								<div className='okr-form-action feedback-action'>
									<Button className='submitBtn btn1' onClick={(event) => submitRequest(event, 1)} color='primary'>
										{t('send')}
									</Button>
									<Button className='cancel-btn btn2' onClick={(event) => submitRequest(event, 2)} color='primary'>
										{t('cancel')}
									</Button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Fragment>
	);
}
