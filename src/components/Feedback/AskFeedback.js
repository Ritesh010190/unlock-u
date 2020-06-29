/* eslint-disable no-restricted-globals */
import React, { useState, useEffect, Fragment } from 'react';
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
} from '@material-ui/core';
import GlobalSearch from '../Common/GlobalSearch';
import { getLocalStorageItem } from '../../services/StorageService';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import LinearLoader from '../Common/Loader';

export default function AskFeedback(props) {
	const { isAskFeedback, objective, type, id } = props;
	const { okrObjective, okrDetailsList } = objective || { okrObjective: '', okrDetailsList: [] };

	const [checked, setChecked] = useState(false);
	const [loader, setLoader] = useState(false);
	const [formData, setFormData] = useState({
		message:
			'I would really appreciate your feedback. Please take a few minutes to provide me your valuable feedback. Thank you very much!',
		submit: false,
	});

	useEffect(() => {
		if (props.askFeedbackStatus === 'success' || props.askFeedbackStatus === 'error') {
			setLoader(false);
			// props.handleFeedbackClose(event);
		} else if (props.giveFeedbackStatus === 'success' || props.giveFeedbackStatus === 'error') {
			setLoader(false);
			// props.handleFeedbackClose(event);
		} else if (props.askFeedbackStatus === 'pending' || props.giveFeedbackStatus === 'pending') {
			setLoader(true);
		}
	}, [props]);

	const handleChange = () => {
		setChecked((prev) => !prev);
	};

	const setMessageValue = (event) => {
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, message: event.target.value });
	};

	const submitRequest = (event, type) => {
		event.preventDefault();
		event.stopPropagation();
		setFormData({ ...formData, submit: true });
		if (type === 2) {
			setFormData({
				...formData,
				message: '',
				submit: false,
			});
			props.handleFeedbackClose(event);
		} else {
			if (formData.message.trim() !== '') {
				feedbackRequest();
			}
		}
	};

	const feedbackRequest = () => {
		const feedbackOnTypeId = type === 'okr' ? 1 : 2;
		const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
		if (userDetail) {
			if (isAskFeedback) {
				if (formData.selectedUser) {
					const feedbackAsk = {
						raisedTypeId: 1,
						raisedForId: formData.selectedUser[0].employeeId,
						feedbackById: userDetail.employeeId,
						feedbackOnTypeId,
						feedbackOnId: type === 'okr' ? objective.okrId : getSelectedKR(),
						requestRemark: formData.message,
					};
					props.askFeedback(feedbackAsk);
				}
			} else {
				if (getLocalStorageItem('currentUser')) {
					const currentUser = JSON.parse(getLocalStorageItem('currentUser'));
					const giveFeedback = {
						feedbackDetailId: 0,
						raisedTypeId: 1,
						raisedForId: currentUser.employeeId,
						feedbackRequestId: 0,
						feedbackOnTypeId,
						feedbackOnId: type === 'okr' ? objective.okrId : getSelectedKR(),
						sharedRemark: formData.message,
						status: 1,
					};
					props.giveFeedback(giveFeedback);
				}
			}
			// eslint-disable-next-line no-restricted-globals
		}
	};

	const onSelectedUser = (selected) => {
		setFormData({ ...formData, selectedUser: selected });
		console.log(selected, '------->');
	};

	const getSelectedKR = () => {
		const selectedKR = okrDetailsList.find((item) => item.keyId === id);
		return selectedKR.keyId;
	};

	const handleEvent = (event) => {
		event.preventDefault();
		event.stopPropagation();
	};

	return (
		<div className='feedback-action-area' onClick={handleEvent}>
			<div className='feedback-head'>
				<Typography variant='h4'>{isAskFeedback ? 'Ask feedback' : 'Give Feedback'}</Typography>
			</div>
			{loader && (
				<LinearLoader data={props.giveFeedbackStatus === 'success' || props.askFeedbackStatus === 'success'} />
			)}
			<div className='feedback-body' id='custom-scroll'>
				<div className='feedback-body-inner'>
					<div className='feedback-objective'>
						<Typography variant='body2' component='span'>
							{objective.type === 2 ? 'Organizational' : 'Aspirational'}
						</Typography>
						<Typography className={type === 'okr' ? 'active-obj' : ''}>{okrObjective}</Typography>
					</div>
					<div className='feedback-keys-list'>
						{type === 'okr' ? (
							<Fragment>
								<Button variant='contained' className={checked ? 'btn3 btn-collapsed' : 'btn3'} onClick={handleChange}>
									{`${okrDetailsList.length} Keys Result(s)`} <FeedbackRightArrow />
								</Button>
								<Collapse in={checked}>
									<List>
										{okrDetailsList.map((item) => (
											<ListItem key={`krDesc${item.keyId}`}>
												<ListItemText primary={item.keyDesc} />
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
										primary={okrDetailsList.find((item) => item.keyId === id).keyDesc}
									/>
								</ListItem>
							</List>
						)}
					</div>
					<div className='feedback-form-area'>
						<form className='feedback-form' noValidate autoComplete='off'>
							{isAskFeedback && (
								<FormControl className='feedback-employee-search' variant='outlined'>
									<InputLabel shrink for='ask-feedback-from' margin={10}>
										Who are you asking feedback from?
									</InputLabel>
									<GlobalSearch module={'feedback'} onSelectedUser={onSelectedUser} {...props} />
									{!formData.selectedUser && formData.submit ? (
										<Typography variant='caption' color='error'>
											{'Please select employee'}
										</Typography>
									) : (
										''
									)}
								</FormControl>
							)}
							<FormControl className='feedback-message' variant='outlined' style={{ width: '100%' }}>
								<TextField
									id='standard-multiline-static'
									label='Message'
									multiline
									rows={4}
									placeholder='Type your message here'
									value={formData.message}
									onFocus={handleEvent}
									onChange={setMessageValue}
									error={formData.submit && formData.message.trim() === ''}
									helperText={formData.submit && formData.message.trim() === '' ? 'Please enter valid message' : ''}
								/>
							</FormControl>
							<div className='feedback-form-action'>
								<Button className='submitBtn btn1' onClick={(event) => submitRequest(event, 1)} color='primary'>
									Send
								</Button>
								<Button className='cancel-btn btn2' onClick={(event) => submitRequest(event, 2)} color='primary'>
									Cancel
								</Button>
								{/** <Button className='request-btn btn4' color='primary'>
								Request 1:1
							</Button> **/}
							</div>
						</form>
					</div>
				</div>
			</div>
		</div>
	);
}
