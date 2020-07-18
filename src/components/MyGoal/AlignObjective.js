import React, { useState, useEffect, Fragment } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	InputLabel,
	Button,
	Select,
	MenuItem,
	List,
	ListItem,
	FormControlLabel,
	Checkbox,
	Collapse,
} from '@material-ui/core';
import GlobalSearch from '../Common/GlobalSearch';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { getQuarterStartEnd, getMonthDate } from '../../config/utils';
import LinearLoader from '../Common/Loader';
import OkrProgress from './OkrProgress';
import Contributors from './Contributors';

export const AlignObjective = (props) => {
	const { handleDrawerClose, addGoalsStatus } = props;
	const [okrLink, setOkrLink] = useState('Align to Objectives');
	const [alignData, setAlignData] = useState([]);
	const [loader, setLoader] = useState(false);

	let { currentYear } = getQuarterStartEnd();

	const handleLinkChange = (event) => {
		setOkrLink(event.target.value);
	};

	const alignToObjective = (e, type, id, objective) => {
		const { target } = e;
		const isCheck = target.checked && target.checked ? true : false;
		if (isCheck) {
			//first check goal id is already added or not
			let goalIdExist = alignData.map((item) => {
				if (item.goalObjectiveId === objective.goalObjectiveId) {
					return true;
				}
			});
			alert(goalIdExist);

			if (type === 'kr') {
				alignData.push({
					objectiveId: 0,
					goalObjectiveId: objective.goalObjectiveId,
					employeeId: selectedUser,
					isPrivate: false,
					objectiveName: objective.objectiveName,
					objectiveDescription: '',
					objectiveCycleId: 17,
					startDate: objective.startDate,
					endDate: objective.endDate,
					importedType: 2,
					importedId: id,
					contributors: [],
					myGoalsDetails: objective.myGoalsDetails,
				});
			} else if (type === 'okr') {
				alignData.push({
					objectiveId: 0,
					goalObjectiveId: objective.goalObjectiveId,
					employeeId: selectedUser,
					isPrivate: false,
					objectiveName: objective.objectiveName,
					objectiveDescription: '',
					objectiveCycleId: 17,
					startDate: objective.startDate,
					endDate: objective.endDate,
					importedType: 1,
					importedId: id,
					contributors: [],
					myGoalsDetails: objective.myGoalsDetails,
				});
			}
		} else {
			//remove from alignData
			if (type === 'kr') {
			} else if (type === 'okr') {
			}
		}
	};
	const resetData = () => {
		// will work
	};

	const [checkSaveType, setCheckSaveType] = useState(1);
	const submitRequest = (e, type) => {
		e.preventDefault();
		setCheckSaveType(type);
		setLoader(true);

		props.addMyGoals(alignData);
	};

	const [selectedUser, setSelectedUser] = useState(0);
	const onSelectedUser = (selected) => {
		setLoader(true);
		setSelectedUser(selected[0].employeeId);
		const data = `empId=${selectedUser}&cycle=17&year=${currentYear}`;
		props.getAlignObjective(data);
	};

	const [goalList, setGoalList] = useState([]);
	useEffect(() => {
		if (props.listAlignOkrSuccess) {
			setLoader(false);
			if (props.listAlignOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setGoalList(goalListUpdated);
			}
		}
	}, [props.listAlignOkrSuccess]);
	const handleChange = (e, goal) => {
		e.preventDefault();
		const updatedList = goalList.map((item) => {
			if (item.goalObjectiveId === goal.goalObjectiveId) {
				if (item.expand) {
					item.expand = false;
				} else {
					item.expand = true;
				}
			}
			return item;
		});
		setGoalList(updatedList);
	};

	const updateExpandOption = (isExpand) => {
		return (
			props.listAlignOkrResult.myGoalOkrResponses &&
			props.listAlignOkrResult.myGoalOkrResponses.map((item) => {
				item.expand = isExpand;
				return item;
			})
		);
	};

	useEffect(() => {
		if (addGoalsStatus === 'success' || addGoalsStatus === 'error') {
			setLoader(false);
			if (checkSaveType === 2) {
				props.handleDrawerClose();
			}
			if (addGoalsStatus === 'success') {
				resetData();
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addGoalsStatus]);

	return (
		<Drawer className='okr-drawer' anchor='right' open={true}>
			<IconButton className='drawer-close-btn' onClick={handleDrawerClose}>
				<RightArrowIcon />
			</IconButton>
			<div className='okr-drawer-area'>
				<div className='drawer-head'>
					<Typography variant='h4'>{'Align Objective'}</Typography>
					<Select
						value={okrLink}
						onChange={handleLinkChange}
						className='drawer-okr-links'
						inputProps={{
							name: 'category',
							id: 'category-name',
						}}
					>
						<MenuItem value={'Import Previous Objectives'}>{'Import Previous Objectives'}</MenuItem>
						<MenuItem value={'Create New Objective'}>{'Create New Objective'}</MenuItem>
					</Select>
				</div>
				{loader && <LinearLoader data={props.listAlignOkrSuccess === 'success'} />}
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
								{props.listAlignOkrResult.myGoalOkrResponses &&
									props.listAlignOkrResult.myGoalOkrResponses.length > 0 ? (
										goalList.map((okr) => (
											<div className='import-okr-list' key={`okr${okr.goalObjectiveId}`}>
												<List component='ul' className=''>
													<ListItem className='import-okr-col1'>
														<FormControlLabel
															control={
																<Checkbox
																	onClick={(e) => alignToObjective(e, 'okr', okr.goalObjectiveId, okr)}
																	color='primary'
																	value={okr.goalObjectiveId}
																/>
															}
															label=''
														/>
														<div>
															<div className='okr-objective'>
																<Typography variant='body2' component='span'>
																	{props.type === 2 ? '' : ''}
																</Typography>
																<Typography>{okr.objectiveName}</Typography>
															</div>
															<div className='okr-keys'>
																<Fragment>
																	<div className='okr-keys-cycle'>
																		<Button
																			variant='contained'
																			className={okr.expand ? 'btn3 btn-collapsed' : 'btn3'}
																			onClick={(e) => handleChange(e, okr)}
																		>
																			{`${okr.myGoalsDetails.length} Keys Result(s)`} <FeedbackRightArrow />
																		</Button>
																		<Typography variant='body2'>Cycle: Q2, 2020</Typography>
																	</div>
																</Fragment>
															</div>
														</div>
													</ListItem>
													<ListItem className='import-okr-col2'>
														<div className='okr-progress'>
															<OkrProgress />
														</div>
													</ListItem>
												</List>
												<Collapse in={okr.expand} className='import-keys-list'>
													{okr.myGoalsDetails.map((item) => (
														<List>
															<ListItem className='import-okr-col1' key={`krDesc${item.goalKeyId}`}>
																<FormControlLabel
																	control={
																		<Checkbox
																			onClick={(e) => alignToObjective(e, 'kr', item.goalKeyId, okr)}
																			color='primary'
																			value={item.goalKeyId}
																		/>
																	}
																	label=''
																/>
																<div className='import-key-details'>
																	<Typography>{item.keyDescription}</Typography>
																	<div class='contributors'>
																		<Contributors />
																	</div>
																	<Typography variant='body2'>Cycle: Q2-2020</Typography>
																</div>
															</ListItem>
															<ListItem className='import-okr-col2'>
																<div className='okr-progress'>
																	<OkrProgress />
																</div>
															</ListItem>
														</List>
													))}
												</Collapse>
											</div>
										))
									) : props.listAlignOkrSuccess ? (
										<div className='welcome-content'>
											<div align='center'>No goal list available</div>
										</div>
									) : (
											<Typography></Typography>
										)}

								<div className='okr-form-action'>
									<Button
										disabled={addGoalsStatus === 'pending'}
										className='submitBtn btn1'
										color='primary'
										onClick={(e) => submitRequest(e, 1)}
									>
										{'Save & Add Another'}
									</Button>
									<Button
										disabled={addGoalsStatus === 'pending'}
										className='btn5'
										color='primary'
										onClick={(e) => submitRequest(e, 2)}
									>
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
