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
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import OkrProgress from './OkrProgress';
import Contributors from './Contributors';
import { getLocalStorageItem, setLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import { getMonthDate, createUUID } from '../../config/utils';
import LinearLoader from '../Common/Loader';
import AlertDialog from '../Common/Dialog';
import LoadSkeleton from '../Common/LoadSkeleton';
import noFound from '../../images/no-found.svg';
import { useTranslation } from 'react-i18next';

export const ImportObjective = (props) => {
	const {
		addGoalsStatus,
		handleDrawerClose,
		getPreviousCycleDetails,
		listAlignOkrSuccess,
		listAlignOkrResult,
		goalList,
		handleChange,
		cycleId,
		selectedYear,
		alignToObjective,
		updateExpandOption,
		setGoalList,
		findAllCheckedValues,
		open,
	} = props;
	const { t } = useTranslation();
	const [okrLink, setOkrLink] = useState('importObjective');
	const { employeeId, organisationId } = JSON.parse(getLocalStorageItem('userDetail'));
	const [modalOpen, setModalOpen] = useState(false);
	const [importCycle, setImportCycle] = useState([]);
	const [active, setActive] = useState(0);
	const [loader, setLoader] = useState(false);
	const [selectedPrevData, setSelectedPrevData] = useState({ organizationCycleId: 0, cycleYear: 0 });
	const currentCycleId = getLocalStorageItem('currentCycleId');
	const getPreviousCycle = useCallback(() => {
		const data = `organisationId=${organisationId}&currentCycleId=${cycleId}&cycleYear=${selectedYear}`;
		getPreviousCycleDetails(data).then((response) => {
			if (response.status === 200) {
				setImportCycle(response.data.entityList);
				if (response.data.entityList[0]) {
					getPreviousYearData(response.data.entityList[0]);
					setSelectedPrevData({
						organizationCycleId: response.data.entityList[0].organizationCycleId,
						cycleYear: response.data.entityList[0].cycleYear,
					});
				}
			}
		});
	}, []);

	useEffect(() => {
		setLoader(true);
		getPreviousCycle();
	}, [getPreviousCycle]);

	useEffect(() => {
		if (listAlignOkrSuccess) {
			setLoader(false);
			if (listAlignOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				if (importCycle && importCycle[active] && importCycle[active].organizationCycleId) {
					setLocalStorageItem(importCycle[active].organizationCycleId, JSON.stringify(goalListUpdated));
				}
				setGoalList(goalListUpdated);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [listAlignOkrSuccess]);

	const handleClick = (e, item, index) => {
		e.preventDefault();
		setGoalList([]);
		setActive(index);
		setSelectedPrevData({ organizationCycleId: item.organizationCycleId, cycleYear: item.cycleYear });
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
		const data = `empId=${employeeId}&cycle=${organizationCycleId}&year=${cycleYear}&&currentCycleId=${currentCycleId}`;
		props.getAlignObjective(data);
	};

	const handleLinkChange = (event) => {
		props.openDrawer(event, event.target.value); /*  */
		setOkrLink(event.target.value);
	};

	const getAlignObjective = (e, type, id, objective) => {
		const { target } = e;
		const isCheck = target.checked ? true : false;
		const updatedList = alignToObjective(e, type, id, objective, isCheck);
		if (importCycle[active]) setLocalStorageItem(importCycle[active].organizationCycleId, JSON.stringify(updatedList));
		setGoalList([...updatedList]);
	};

	const findValues = () => {
		let checkedObjective = [];
		importCycle.forEach((item) => {
			const storage = getLocalStorageItem(item.organizationCycleId);
			const data = storage && storage.length > 0 ? JSON.parse(storage) : [];
			checkedObjective = [...checkedObjective, ...findAllCheckedValues(data, 2)];
		});
		return checkedObjective;
	};

	const resetData = () => {
		// will work

		try {
			setGoalList([]);
			importCycle.forEach((item) => {
				removeLocalStorageItem(item.organizationCycleId);
			});
		} catch (err) {}
		// getPreviousCycle();
	};

	const [checkSaveType, setCheckSaveType] = useState(1);
	const submitRequest = (e, type) => {
		e.preventDefault();
		const dataToBeSave = findValues();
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

			if (addGoalsStatus === 'success') {
				getPreviousYearData(selectedPrevData);
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [addGoalsStatus]);

	const handleDrawerConfirmation = () => {
		if (goalList && goalList.length > 0) {
			setModalOpen(true);
		} else {
			resetData();
			handleDrawerClose('', addGoalsStatus);
		}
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
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{'Import a Goal From Previous Cycle'}</Typography>
						<Select
							value={okrLink}
							onChange={handleLinkChange}
							className='drawer-okr-links'
							inputProps={{
								name: 'category',
								id: 'category-name',
							}}
						>
							<MenuItem value={'importObjective'}>{'Import a Goal From previous Cycle'}</MenuItem>
							<MenuItem value={'alignObjective'}>{"Contribute To A Colleague's Goal"}</MenuItem>
							<MenuItem value={'createObjective'}>{'Create A New Goal'}</MenuItem>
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
																				onChange={(e) => getAlignObjective(e, 'okr', okr.goalObjectiveId, okr)}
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
																					{`${okr.myGoalsDetails.length} Keys Result(s)`} <RightArrowIcon />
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
																							onChange={(e) => getAlignObjective(e, 'kr', kr.goalKeyId, okr)}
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
												{t('saveAndAddBtn')}
											</Button>
											<Button
												disabled={addGoalsStatus === 'pending' || !goalList.find((item) => item.checked)}
												className='btn5'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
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
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
