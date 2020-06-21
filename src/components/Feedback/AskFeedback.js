import React, { useState } from 'react';
import { Typography, List, ListItem, ListItemText, FormControl, InputLabel, TextField } from '@material-ui/core';
import GlobalSearch from '../Common/GlobalSearch';

export default function AskFeedback(props) {
	console.log(props, '--------->');
	const { askFeedback, objective, type, id } = props;
	const { okrObjective, okrDetailsList } = objective || { okrObjective: '', okrDetailsList: [] };
	const [formData, setFormData] = useState({
		message: '',
	});

	const giveFeedback = {
		feedbackDetailId: 0,
		raisedTypeId: 0,
		raisedForId: 0,
		feedbackRequestId: 0,
		feedbackOnTypeId: 0,
		feedbackOnId: 0,
		sharedRemark: 'string',
		status: 0,
	};
	const feedbackAsk = {
		raisedTypeId: 0,
		raisedForId: 0,
		feedbackById: 0,
		feedbackOnTypeId: 0,
		feedbackOnId: 0,
		requestRemark: 'string',
	};

	const setMessageValue = (event) => {
		setFormData({ ...formData, message: event.target.value });
	};

	return (
		<div className='feedback-action-area'>
			<div className='feedback-head'>
				<Typography variant='h4'>{askFeedback ? 'Ask feedback' : 'Give Feedback'}</Typography>
			</div>
			<div className='feedback-body'>
				<div className='feedback-objective'>
					<Typography variant='body2' component='span'>
						Organizational
					</Typography>
					<Typography variant={type === 'okr' ? 'h4' : ''}>{okrObjective}</Typography>
				</div>
				<div className='feedback-keys-list'>
					<List>
						{type === 'okr' ? (
							okrDetailsList.map((item) => {
								return (
									<ListItem>
										<ListItemText primary={item.keyDesc} />
									</ListItem>
								);
							})
						) : (
							<ListItem>
								<ListItemText primary={okrDetailsList.find((item) => item.keyId === id).keyDesc} />
							</ListItem>
						)}
					</List>
				</div>
				<div>
					<form className='feedback-form' noValidate autoComplete='off'>
						{askFeedback && (
							<FormControl className='short-desc' variant='outlined' style={{ width: '100%' }}>
								<InputLabel shrink for='ask-feedback-from'>
									Who are you asking feedback from?
								</InputLabel>
								<GlobalSearch />
							</FormControl>
						)}
						<FormControl className='short-desc' variant='outlined' style={{ width: '100%' }}>
							<TextField
								id='standard-multiline-static'
								label='Message'
								multiline
								rows={4}
								placeholder='Type your message here'
								onChange={setMessageValue}
							/>
						</FormControl>
					</form>
				</div>
			</div>
		</div>
	);
}
