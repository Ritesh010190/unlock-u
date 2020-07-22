/* eslint-disable react-hooks/exhaustive-deps */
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
	Tooltip,
	Box
} from '@material-ui/core';
import { Skeleton } from '@material-ui/lab';
import { useSnackbar } from 'notistack';

import GlobalSearch from '../Common/GlobalSearch';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import { getQuarterStartEnd, getMonthDate, createUUID } from '../../config/utils';
import LinearLoader from '../Common/Loader';
import OkrProgress from './OkrProgress';
import Contributors from './Contributors';
import { getLocalStorageItem } from '../../services/StorageService';
import AlertDialog from '../Common/Dialog';
import { TipsIcon } from '../../config/svg/MyGoalSvg';
import noFound from '../../images/no-found.svg';

export const AlignObjective = (props) => {
	const { enqueueSnackbar } = useSnackbar();

	const { handleDrawerClose, alignGoalsStatus } = props;
	const [okrLink, setOkrLink] = useState('alignObjective');
	const [loader, setLoader] = useState(false);
	const [modalOpen, setModalOpen] = useState(false);

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const uuid = createUUID();
	const handleLinkChange = (event) => {
		props.openDrawer(event, event.target.value); /*  */
		setOkrLink(event.target.value);
	};

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	const findAllCheckedValues = () => {
		const checkedObjective = [
			...goalList
				.filter((item) => item.checked === true)
				.map((obj) => {
					obj.importedId = obj.goalObjectiveId;
					obj.importedType = 1;

					obj.goalObjectiveId = 0;
					obj.objectiveCycleId = cycleId;
					obj.employeeId = userDetail.employeeId;
					obj.contributors = [];
					obj.year = currentYear;
					obj.score = 0;
					obj.myGoalsDetails = obj.myGoalsDetails
						.filter((goal) => goal.checked === true)
						.map((item) => {
							item.contributors = [];
							return item;
						});
					return obj;
				}),
		];
		// let checkedKeys = [];
		// goalList.forEach((item) => {
		// 	if (item.checked === false) {
		// 		checkedKeys = [
		// 			...checkedKeys,
		// 			...item.myGoalsDetails
		// 				.filter((goal) => goal.checked === true)
		// 				.map((obj) => {
		// 					obj.importedType = 2;
		// 					obj.importedId = obj.goalKeyId;
		// 					obj.objectiveCycleId = cycleId;
		// 					obj.year = currentYear;
		// 					obj.goalObjectiveId = 0;
		// 					obj.employeeId = userDetail.employeeId;
		// 					obj.objectiveName = obj.keyDescription;
		// 					obj.objectiveDescription = '';
		// 					obj.myGoalsDetails = [];
		// 					obj.contributors = [];
		// 					obj.startDate = item.startDate;
		// 					obj.endDate = obj.dueDate;
		// 					obj.score = 0;
		// 					delete obj['goalKeyId'];
		// 					delete obj['keyDescription'];
		// 					return obj;
		// 				}),
		// 		];
		// 	}
		// });

		return checkedObjective;
	};

	const alignToObjective = (e, type, id, objective) => {
		const { target } = e;
		const isCheck = target.checked && target.checked ? true : false;
		const updatedList = goalList.map((obj) => {
			if (type === 'okr') {
				if (obj.goalObjectiveId === id) {
					obj.checked = isCheck;
					obj.myGoalsDetails = [
						...obj.myGoalsDetails.map((keys) => {
							keys.checked = isCheck;
							return keys;
						}),
					];
				}
			} else if (type === 'kr') {
				if (objective.goalObjectiveId === obj.goalObjectiveId) {
					obj.myGoalsDetails = [
						...obj.myGoalsDetails.map((keys) => {
							if (keys.goalKeyId === id) {
								keys.checked = isCheck;
							}
							return keys;
						}),
					];
					const checkedLength = obj.myGoalsDetails.filter((keys) => keys.checked === true);
					if (checkedLength.length === 0) {
						obj.checked = false;
					} else {
						obj.checked = true;
					}
				}
			}
			return obj;
		});
		setGoalList([...updatedList]);
	};

	const resetData = () => {
		// will work
		setGoalList([]);
		setSelected([]);
	};

	const [checkSaveType, setCheckSaveType] = useState(1);
	const submitRequest = (e, type) => {
		e.preventDefault();
		const dataToBeSave = findAllCheckedValues();
		if (dataToBeSave) {
			setLoader(true);
			setCheckSaveType(type);
			props.alignMyGoals(dataToBeSave);
		}
	};
	const [selected, setSelected] = useState([]);
	const onSelectedUser = (selected) => {
		setLoader(true);
		if (selected.length > 0) {
			setSelected(selected);
			const empId = selected[0].employeeId;
			const data = `empId=${empId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getAlignObjective(data);
		}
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
		if (alignGoalsStatus === 'success') {
			setLoader(false);
			if (checkSaveType === 2) {
				resetData();
				props.handleDrawerClose('event', alignGoalsStatus);
			}
			enqueueSnackbar('Goal aligned successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (alignGoalsStatus === 'error') {
			enqueueSnackbar('Error while aligning Goal', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [alignGoalsStatus]);

	const handleDrawerConfirmation = () => {
		setModalOpen(true);
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			resetData();
			handleDrawerClose('', alignGoalsStatus);
		}
		setModalOpen(false);
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{'Align to Objectives'}</Typography>
						<Select
							value={okrLink}
							onChange={handleLinkChange}
							className='drawer-okr-links'
							inputProps={{
								name: 'category',
								id: 'category-name',
							}}
						>
							<MenuItem value={'alignObjective'}>{'Align to Objectives'}</MenuItem>
							<MenuItem value={'importObjective'}>{'Import Previous Objectives'}</MenuItem>
							<MenuItem value={'createObjective'}>{'Create New Objective'}</MenuItem>
						</Select>
					</div>
					{loader && <LinearLoader data={props.listAlignOkrSuccess === 'success'} />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<FormControl className='feedback-employee-search' variant='outlined'>
										<InputLabel shrink for='ask-feedback-from' margin={10}>
											Search Objectives <TipsIcon />
										</InputLabel>
										<GlobalSearch module={'feedback'} onSelectedUser={onSelectedUser} {...props} />
									</FormControl>
									{goalList && goalList.length > 0 ? (
										goalList.map((okr) => (
											<div className='import-okr-list' key={`okr${okr.goalObjectiveId}_${uuid}`}>
												<List component='ul' className=''>
													<ListItem className='import-okr-col1'>
														<Tooltip
															title={okr.isObjectiveDisabled ? 'You are already aligned with this Objective' : ''}
															placement='bottom-start'
														>
															<FormControlLabel
																control={
																	<Checkbox
																		disabled={okr.isObjectiveDisabled === true}
																		checked={okr.checked ? true : false}
																		onChange={(e) => alignToObjective(e, 'okr', okr.goalObjectiveId, okr)}
																		color='primary'
																		value={okr.goalObjectiveId}
																	/>
																}
																label=''
															/>
														</Tooltip>

														<div>
															<div className='okr-objective'>
																<Typography variant='body2' component='span'>
																	{props.type === 2 ? '' : ''}
																</Typography>
																<Tooltip
																	title={okr.objectiveName.length > 120 ? okr.objectiveName : ''}
																	arrow
																	placement='bottom-start'
																>
																	<Typography>
																		{okr.objectiveName.length > 120
																			? `${okr.objectiveName.slice(0, 120)}...`
																			: okr.objectiveName}
																	</Typography>
																</Tooltip>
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
																		<Typography variant='body2'>Cycle: {okr.dueCycle}</Typography>
																	</div>
																</Fragment>
															</div>
														</div>
													</ListItem>
													<ListItem className='import-okr-col2'>
														<div className='okr-progress'>
															<OkrProgress
																type='okr'
																id={okr.goalObjectiveId}
																okr={okr}
																value={okr.score}
																dueDate={okr.dueDate}
																{...props}
															/>
														</div>
													</ListItem>
												</List>
												<Collapse in={okr.expand} className='import-keys-list'>
													{okr.myGoalsDetails &&
														okr.myGoalsDetails.length > 0 &&
														okr.myGoalsDetails.map((item) => {
															return (
																<List>
																	<ListItem className='import-okr-col1' key={`krDesc${item.goalKeyId}`}>
																		<Tooltip
																			title={item.isKeyDisabled ? 'You are already aligned with this Key Result' : ''}
																			placement='bottom-start'
																		>
																			<FormControlLabel
																				control={
																					<Checkbox
																						disabled={item.isKeyDisabled === true}
																						checked={item.checked ? true : false}
																						onChange={(e) => alignToObjective(e, 'kr', item.goalKeyId, okr)}
																						color='primary'
																						value={item.goalKeyId}
																					/>
																				}
																				label={''}
																			/>
																		</Tooltip>
																		<div className='import-key-details'>
																			<Tooltip
																				title={
																					item.keyDescription && item.keyDescription.length > 130
																						? item.keyDescription
																						: ''
																				}
																				arrow
																			>
																				<Typography>
																					{item.keyDescription && item.keyDescription.length > 130
																						? `${item.keyDescription.slice(0, 130)}...`
																						: item.keyDescription}
																				</Typography>
																			</Tooltip>
																			<div class='contributors'>
																				<Contributors type='align' contributors={item.selectedUser} />
																			</div>
																			<Typography variant='body2'>{getMonthDate(item.dueDate)}</Typography>
																		</div>
																	</ListItem>
																	<ListItem className='import-okr-col2'>
																		<div className='okr-progress'>
																			<OkrProgress
																				type='okr'
																				id={item.goalKeyId}
																				okr={okr}
																				value={item.score}
																				dueDate={item.dueDate}
																				{...props}
																			/>
																		</div>
																	</ListItem>
																</List>
															);
														})}
												</Collapse>
											</div>
										))
									) : props.listAlignOkrSuccess ? (
										<Fragment>
											<Box className="no-data-found" display="flex" justifyContent="space-between" mb={2}>
												<div>
													<Skeleton width={20} height={20} animation='false' />
												</div>
												<div>
													<Fragment>
														<Skeleton width={300} animation='false' />
														<Box display="flex" mr={20}>
															<Skeleton width={70} animation='false' />
															<Skeleton width={70} animation='false' />
														</Box>
													</Fragment>
												</div>
												<div>
													<Skeleton width={20} animation='false' />
													<Skeleton width={200} animation='false'>
														<Typography>.</Typography>
													</Skeleton>
												</div>
											</Box>
											<div className="no-record-message" align="center">
												<Typography variant='h1' component='h2'>
													{'OOPS!'}
												</Typography>
												<Typography variant='h3'>{'No record found'}</Typography>
												<Typography>It seems you need to harum quidem rerum facils</Typography>
												<img alt={'No Record Found'} src={noFound} />
											</div>
										</Fragment>
									) : (
												<Typography></Typography>
											)}

									{goalList && goalList.length > 0 && (
										<div className='okr-form-action'>
											<Button
												disabled={alignGoalsStatus === 'pending'}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={alignGoalsStatus === 'pending'}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{'Save & Exit'}
											</Button>
										</div>
									)}
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>
			{modalOpen && (
				<AlertDialog
					module='mygoal'
					message={'You have unsaved items. Are you sure you want cancel it?'}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
