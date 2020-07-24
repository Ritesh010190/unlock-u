/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect, useCallback } from 'react';
import {
	List,
	ListItem,
	FormControl,
	FormControlLabel,
	Checkbox,
	InputLabel,
	ButtonGroup,
	Button,
	Drawer,
	IconButton,
	Typography,
	Select,
	MenuItem,
	Collapse,
	Tooltip,
} from '@material-ui/core';
import { RightArrowIcon } from '../../config/svg/NotificationSvg';
import { FeedbackRightArrow } from '../../config/svg/FeedbackSvg';
import OkrProgress from './OkrProgress';
import Contributors from './Contributors';
import { getLocalStorageItem, setLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { getQuarterStartEnd, getMonthDate, createUUID, formatDate } from '../../config/utils';
import { ORGANIZATION_ID } from '../../config/constant';
import LinearLoader from '../Common/Loader';
import AlertDialog from '../Common/Dialog';
import LoadSkeleton from '../Common/LoadSkeleton';
import noFound from '../../images/no-found.svg';

export const ImportObjective = (props) => {
	const { addGoalsStatus, handleDrawerClose, getPreviousCycleDetails, listAlignOkrSuccess, listAlignOkrResult } = props;
	const [okrLink, setOkrLink] = useState('importObjective');
	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const { employeeId } = JSON.parse(getLocalStorageItem('userDetail'));
	const [modalOpen, setModalOpen] = useState(false);
	const [importCycle, setImportCycle] = useState([]);
	const [active, setActive] = useState(0);
	const [loader, setLoader] = useState(false);
	const cycleEndDate = getLocalStorageItem('cycleEndDate') || null;

	const getPreviousCycle = useCallback(() => {
		const data = `organisationId=${ORGANIZATION_ID}&currentCycleId=${cycleId}&cycleYear=${selectedYear}`;
		getPreviousCycleDetails(data).then((response) => {
			if (response.status === 200) {
				setImportCycle(response.data);
				getPreviousYearData(response.data[0]);
			}
		});
	}, []);

	useEffect(() => {
		setLoader(true);
		getPreviousCycle();
	}, [getPreviousCycle]);

	const [goalList, setGoalList] = useState([]);

	useEffect(() => {
		if (listAlignOkrSuccess) {
			setLoader(false);
			if (listAlignOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setLocalStorageItem(importCycle[active].organizationCycleId, JSON.stringify(goalListUpdated));
				setGoalList(goalListUpdated);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [listAlignOkrSuccess]);

	const updateExpandOption = (isExpand) => {
		return (
			props.listAlignOkrResult.myGoalOkrResponses &&
			props.listAlignOkrResult.myGoalOkrResponses.map((item) => {
				item.expand = isExpand;
				return item;
			})
		);
	};

	const handleClick = (e, item, index) => {
		e.preventDefault();
		setGoalList([]);
		setActive(index);
		if (getLocalStorageItem(item.organizationCycleId)) {
			const filterPrevious = JSON.parse(getLocalStorageItem(item.organizationCycleId));
			if (filterPrevious.length > 0) {
				setGoalList(filterPrevious);
			} else {
				setLoader(true);
				getPreviousYearData(item);
			}
		} else {
			setLoader(true);
			getPreviousYearData(item);
		}
	};

	const getPreviousYearData = ({ organizationCycleId, cycleYear }) => {
		const data = `empId=${employeeId}&cycle=${organizationCycleId}&year=${cycleYear}`;
		props.getAlignObjective(data);
	};

	const handleChange = (e, goal) => {
		e.stopPropagation();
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

	const handleLinkChange = (event) => {
		props.openDrawer(event, event.target.value); /*  */
		setOkrLink(event.target.value);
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
		setLocalStorageItem(importCycle[active].organizationCycleId, JSON.stringify(updatedList));
		setGoalList([...updatedList]);
	};
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));

	const findAllCheckedValues = () => {
		let checkedObjective = [];
		let checkedKeys = [];
		importCycle.forEach((item) => {
			const storage = getLocalStorageItem(item.organizationCycleId);
			const data = storage && storage.length > 0 ? JSON.parse(storage) : [];
			if (data.length > 0) {
				checkedObjective = [
					...data
						.filter((item) => item.checked === true)
						.map((obj) => {
							obj.importedType = 1;
							obj.importedId = obj.goalObjectiveId;
							obj.employeeId = userDetail.employeeId;
							obj.goalObjectiveId = 0;
							obj.contributors = [];
							obj.year = currentYear;
							obj.score = 0;
							obj.objectiveCycleId = cycleId;
							obj.startDate = formatDate(new Date());
							obj.endDate = formatDate(cycleEndDate);
							obj.dueDate = formatDate(cycleEndDate);
							obj.myGoalsDetails = obj.myGoalsDetails
								.filter((goal) => goal.checked === true)
								.map((item) => {
									item.importedId = item.goalKeyId;
									item.importedType = 2;
									item.goalKeyId = 0;
									item.contributors = [];
									obj.dueDate = formatDate(cycleEndDate);
									return item;
								});

							return obj;
						}),
				];
			}
		});

		return [...checkedObjective, ...checkedKeys];
	};

	const resetData = () => {
		// will work

		try {
			setGoalList([]);
			importCycle.forEach((item) => {
				removeLocalStorageItem(item.organizationCycleId);
			});
		} catch (e) {}
		// getPreviousCycle();
	};

	const [checkSaveType, setCheckSaveType] = useState(1);
	const submitRequest = (e, type) => {
		e.preventDefault();
		const dataToBeSave = findAllCheckedValues();
		if (dataToBeSave) {
			setCheckSaveType(type);
			setLoader(true);
			props.addMyGoals(dataToBeSave);
		}
	};

	useEffect(() => {
		if (addGoalsStatus === 'success' || addGoalsStatus === 'error') {
			setLoader(false);
			if (checkSaveType === 2) {
				resetData();
				handleDrawerClose('', addGoalsStatus);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addGoalsStatus]);

	const handleDrawerConfirmation = () => {
		setModalOpen(true);
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			resetData();

			handleDrawerClose('', addGoalsStatus);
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
						<Typography variant='h4'>{'Import Previous Objectives'}</Typography>
						<Select
							value={okrLink}
							onChange={handleLinkChange}
							className='drawer-okr-links'
							inputProps={{
								name: 'category',
								id: 'category-name',
							}}
						>
							<MenuItem value={'importObjective'}>{'Import Previous Objectives'}</MenuItem>
							<MenuItem value={'alignObjective'}>{'Align to Objectives'}</MenuItem>
							<MenuItem value={'createObjective'}>{'Create New Objective'}</MenuItem>
						</Select>
					</div>
					{loader && <LinearLoader data={props.listAlignOkrSuccess === 'success'} />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<FormControl className='objective-cycle' variant='outlined' style={{ width: '100%' }}>
										<InputLabel shrink htmlFor='obj-cycle'>
											Objective Cycle
										</InputLabel>
										<ButtonGroup className='active-cycle' color='primary' aria-label='outlined primary button group'>
											{importCycle && importCycle.length > 0
												? importCycle.map((item, idx) => (
														<Button
															className={idx === active ? 'active-cycle' : ''}
															onClick={(e) => handleClick(e, item, idx)}
															key={`${idx}`}
														>
															{item.symbol}, {item.cycleYear}
														</Button>
												  ))
												: 'No Cycle found'}
										</ButtonGroup>
									</FormControl>

									{goalList && goalList.length > 0 ? (
										<div className='import-okr-list'>
											{goalList.map((okr) => {
												return (
													<Fragment key={createUUID()}>
														<List component='ul' className='' key={createUUID()}>
															<ListItem className='import-okr-col1'>
																<Tooltip
																	title={okr.isObjectiveDisabled ? 'You have already imported this Objective' : ''}
																	placement='bottom-start'
																>
																	<FormControlLabel
																		control={
																			<Checkbox
																				color='primary'
																				disabled={okr.isObjectiveDisabled}
																				checked={okr.checked ? true : false}
																				onChange={(e) => alignToObjective(e, 'okr', okr.goalObjectiveId, okr)}
																			/>
																		}
																		label=''
																	/>
																</Tooltip>
																<div>
																	<div className='okr-objective'>
																		<Typography variant='body2' component='span'></Typography>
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
																				<Typography variant='body2'>
																					{getMonthDate(okr.dueDate)}, Session: {okr.dueCycle}
																				</Typography>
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
																okr.myGoalsDetails.map((kr) => (
																	<List key={`previous${kr.goalKeyId}`}>
																		<ListItem className='import-okr-col1'>
																			<Tooltip
																				title={kr.isKeyDisabled ? 'You have already imported this Key Result' : ''}
																				placement='bottom-start'
																			>
																				<FormControlLabel
																					control={
																						<Checkbox
																							color='primary'
																							disabled={kr.isKeyDisabled}
																							checked={kr.checked ? true : false}
																							onChange={(e) => alignToObjective(e, 'kr', kr.goalKeyId, okr)}
																						/>
																					}
																					label=''
																				/>
																			</Tooltip>
																			<div className='import-key-details'>
																				<Typography>{kr.keyDescription}</Typography>
																				<div class='contributors'>
																					<Contributors
																						type='key'
																						contributors={kr.contributors}
																						dueDate={kr.dueDate}
																					/>
																				</div>
																				<Typography variant='body2'>{getMonthDate(kr.dueDate)}</Typography>
																			</div>
																		</ListItem>
																		<ListItem className='import-okr-col2'>
																			<div className='okr-progress'>
																				<OkrProgress
																					type='okr'
																					id={kr.goalKeyId}
																					okr={kr}
																					value={kr.score}
																					dueDate={kr.dueDate}
																					{...props}
																				/>
																			</div>
																		</ListItem>
																	</List>
																))}
														</Collapse>
													</Fragment>
												);
											})}{' '}
										</div>
									) : listAlignOkrSuccess && goalList.length === 0 ? (
										<Fragment>
											<LoadSkeleton />
											<div className='no-record-message' align='center'>
												<Typography variant='h1' component='h2'>
													{'OOPS!'}
												</Typography>
												<Typography variant='h3'>{'No record found'}</Typography>
												<Typography>It seems you need to harum quidem rerum facils</Typography>
												<img alt={'No Record Found'} src={noFound} />
											</div>
										</Fragment>
									) : (
										<LoadSkeleton />
									)}

									{goalList && goalList.length > 0 && (
										<div className='okr-form-action'>
											<Button
												disabled={addGoalsStatus === 'pending' || !goalList.find((item) => item.checked)}
												className='submitBtn btn1'
												color='primary'
												onClick={(e) => submitRequest(e, 1)}
											>
												{'Save & Add Another'}
											</Button>
											<Button
												disabled={addGoalsStatus === 'pending' || !goalList.find((item) => item.checked)}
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
