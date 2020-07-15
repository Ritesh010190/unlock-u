import React, { useState } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	InputLabel, Button,
	Select, MenuItem,
	List, ListItem,
	FormControlLabel,
	Checkbox,
} from '@material-ui/core';
import GlobalSearch from '../Common/GlobalSearch';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { GoalModel } from '../../config/constant';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';

export const AlignObjective = (props) => {
	const { handleDrawerClose } = props;
	const [okrLink, setOkrLink] = useState('Align to Objectives');
	const [goal, setGoal] = useState(GoalModel);
	const [isFormSubmit, setIsFormSubmit] = useState(false);

	const handleLinkChange = (event) => {
		setOkrLink(event.target.value);
	};

	const submitRequest = () => {
		setIsFormSubmit(true);
		const data = [{ ...goal }];
		props.addMyGoals(data);
	};

	const onSelectedUser = (selected) => {
		console.log('selected user', selected);
		const data = `empId=${selected[0].employeeId}&cycle=17`;
		props.getAlignObjective(data);
	};

	const handleChange = (e, okrId) => {
		e.preventDefault();
		const { target } = e;
		console.log('target', target)
		console.log('okrId', okrId);
	}

	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='okr-drawer-area'>
				<div className='drawer-head'>
					<Typography variant='h4'>{'Align Objective	'}</Typography>
					<Select
						value={okrLink}
						onChange={handleLinkChange}
						className='drawer-okr-links'
						inputProps={{
							name: 'category',
							id: 'category-name',
						}}
					>
						<MenuItem value={'Align to Objectives'}>{'Align to Objectives'}</MenuItem>
						<MenuItem value={'Import Previous Objectives'}>{'Import Previous Objectives'}</MenuItem>
						<MenuItem value={'Create New Objective'}>{'Create New Objective'}</MenuItem>
					</Select>
				</div>
				<div className='okr-drawer-content' id='custom-scroll'>
					<div className='okr-drawer-content-inner'>
						<div className='okr-drawer-form-area'>
							<form className='okr-form-fields' noValidate autoComplete='off'>

								<FormControl className='feedback-employee-search' variant='outlined'>
									<InputLabel shrink for='ask-feedback-from' margin={10}>
										Search Objectives
									</InputLabel>
									<GlobalSearch module={'alignObjective'} onSelectedUser={onSelectedUser} {...props} />
								</FormControl>

								{props.listAlignOkrResult.myGoalOkrResponses && props.listAlignOkrResult.myGoalOkrResponses.length > 0 ? (
										props.listAlignOkrResult.myGoalOkrResponses.map((okr) => (
											<div className='okr-listing-content' key={`okr${okr.okrId}`}>
												<List component='ul'>
													<ListItem className='okr-col1'>
														<FormControlLabel
															control={
																<Checkbox
																	onClick={(e) => handleChange(e, okr.okrId)}
																	color='primary'
																	value={okr.okrId}
																/>
															}
															label=''
														/>
														<div className='okr-objective'>
															<Typography variant='body2' component='span'>
																{props.type === 2 ? '' : ''}
															</Typography>
															<Typography>{okr.objectiveName}</Typography>
														</div>
														<div className='okr-keys'>
															<Button
																variant='contained'
																className={okr.expand ? 'btn3 btn-collapsed' : 'btn3'}
																onClick={(e) => handleChange(e, okr)}
															>
																{`${okr.myGoalKeyResponses.length} Keys Result(s)`} <FeedbackRightArrow />
															</Button>
														</div>
													</ListItem>
												</List>
										</div>
									)) 
								) : props.listOkrSuccess ? (
									<div className='welcome-content'>
										<div align='center'>
											No goal list available
										</div>
									</div>
								) : (
									<Typography></Typography>
								)}
							
								<div className='okr-form-action'>
									<Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 1)}>
										{'Save & Add Another'}
									</Button>
									<Button className='cancel-btn btn2' color='primary' onClick={(e) => submitRequest(e, 2)}>
										{'Save & Exit'}
									</Button>
								</div>
							</form>
						</div>
					</div>
				</div>
			</div>
		</Drawer>
	);
};
