/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect, Fragment } from 'react';
import {
	Drawer,
	IconButton,
	Typography,
	FormControl,
	Button,
	Select,
	MenuItem,
	List,
	ListItem,
	FormControlLabel,
	Checkbox,
	Collapse,
	Tooltip,
	Box,
	Icon,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../Common/GlobalSearch';
import { RightArrowIcon } from '../../config/svg/ArrowSvg';
import { TipsIcon } from '../../config/svg/CommonSvg';
import { getMonthDate, createUUID } from '../../config/utils';
import LinearLoader from '../Common/Loader';
import OkrProgress from './OkrProgress';
import Contributors from './Contributors';
import AlertDialog from '../Common/Dialog';
import noFound from '../../images/no-found.svg';
import LoadSkeleton from '../Common/LoadSkeleton';
import { IS_VISIBLE } from '../../config/constant';
import { useTranslation } from 'react-i18next';

export const AlignObjective = (props) => {
	const { enqueueSnackbar } = useSnackbar();

	const {
		handleDrawerClose,
		alignGoalsStatus,
		goalList,
		handleChange,
		cycleId,
		selectedYear,
		alignToObjective,
		updateExpandOption,
		findAllCheckedValues,
		setGoalList,
	} = props;
	const { t } = useTranslation();
	const [okrLink, setOkrLink] = useState('alignObjective');
	const [modalOpen, setModalOpen] = useState(false);
	const [loader, setLoader] = useState(false);

	const uuid = createUUID();

	useEffect(() => {
		if (props.listAlignOkrSuccess) {
			if (props.listAlignOkrResult) {
				const goalListUpdated = updateExpandOption(false);
				setGoalList(goalListUpdated);
			}
		}
		setTimeout(() => {
			setLoader(false);
		}, 2000);
	}, [props.listAlignOkrSuccess]);

	const handleLinkChange = (event) => {
		props.openDrawer(event, event.target.value); /*  */
		setOkrLink(event.target.value);
	};

	const findValues = () => {
		return findAllCheckedValues(goalList, 1);
	};

	const [checkSaveType, setCheckSaveType] = useState(1);
	const submitRequest = (e, type) => {
		e.preventDefault();
		const dataToBeSave = findValues();
		if (dataToBeSave.length > 0) {
			setLoader(true);
			setCheckSaveType(type);
			props.alignMyGoals(dataToBeSave);
		} else {
			enqueueSnackbar('Select atleast one objective', { variant: 'error', autoHideDuration: 3000 });
		}
	};

	const resetData = () => {
		// will work
		setGoalList([]);
		setSelected([]);
	};

	const getAlignObjective = (e, type, id, objective) => {
		const { target } = e;
		const isCheck = target.checked && target.checked ? true : false;
		const updatedList = alignToObjective(e, type, id, objective, isCheck);
		setGoalList([...updatedList]);
	};

	const [selected, setSelected] = useState([]);
	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setLoader(true);
			setGoalList([]); //=== reset goal list

			setSelected(selected);
			const empId = selected[0].employeeId;
			const data = `empId=${empId}&cycle=${cycleId}&year=${selectedYear}`;
			props.getAlignObjective(data);
		}
	};

	useEffect(() => {
		if (alignGoalsStatus === 'success') {
			setLoader(false);
			if (checkSaveType === 2) {
				resetData();
				props.handleDrawerClose('event', alignGoalsStatus);
			} else {
				const empId = selected[0].employeeId;
				const data = `empId=${empId}&cycle=${cycleId}&year=${selectedYear}`;
				props.getAlignObjective(data);
			}
			enqueueSnackbar('Goal aligned successfully', { variant: 'success', autoHideDuration: 3000 });
		} else if (alignGoalsStatus === 'error') {
			enqueueSnackbar('Error while aligning Goal', { variant: 'error', autoHideDuration: 3000 });
		}
	}, [alignGoalsStatus]);

	const handleDrawerConfirmation = () => {
		const dataToBeSave = findValues();
		if (dataToBeSave && dataToBeSave.length > 0) {
			setModalOpen(true);
		} else {
			resetData();
			handleDrawerClose('', alignGoalsStatus);
		}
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
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={props.open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{"Contribute To A Colleague's Goal"}</Typography>
						<Select
							value={okrLink}
							onChange={handleLinkChange}
							className='drawer-okr-links'
							inputProps={{
								name: 'category',
								id: 'category-name',
							}}
						>
							<MenuItem value={'alignObjective'}>{"Contribute To A Colleague's Goal"}</MenuItem>
							{IS_VISIBLE && <MenuItem value={'importObjective'}>{'Import a Goal From Previous Cycle'}</MenuItem>}
							<MenuItem value={'createObjective'}>{'Create A New Goal'}</MenuItem>
						</Select>
					</div>
					{loader && <LinearLoader data={props.listAlignOkrSuccess === 'success'} />}
					<div
						className='okr-drawer-content'
						id='custom-scroll'
						data-aos='fade-in'
						data-aos-duration='1500'
						data-aos-anchor-placement='top-center'
					>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<div className='align-colleague-label'>
										<Typography>Whose goal(s) do you wish to align to?</Typography>
										<Tooltip
											title={
												'Search the objectives of employees in your organization with whom you would like to align your OKRs.'
											}
										>
											<Icon className='allign-tooltip'>
												<TipsIcon />
											</Icon>
										</Tooltip>
									</div>
									<FormControl className='feedback-employee-search' variant='outlined'>
										<GlobalSearch
											module={'feedback'}
											onSelectedUser={onSelectedUser}
											placeHolderText={'Search Colleague'}
											{...props}
										/>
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
																		onChange={(e) => getAlignObjective(e, 'okr', okr.goalObjectiveId, okr)}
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
																<Box
																	style={{
																		overflow: 'hidden',
																		textOverflow: 'ellipsis',
																		display: '-webkit-box',
																		WebkitLineClamp: 2,
																		WebkitBoxOrient: 'vertical',
																	}}
																>
																	<Tooltip
																		title={okr.objectiveName.length > 120 ? okr.objectiveName : ''}
																		arrow
																		placement='bottom-start'
																	>
																		<Typography>{okr.objectiveName}</Typography>
																	</Tooltip>
																</Box>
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
																			{okr.dueCycle ? `Cycle: ${okr.dueCycle}` : ''}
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
																						onChange={(e) => getAlignObjective(e, 'kr', item.goalKeyId, okr)}
																						color='primary'
																						value={item.goalKeyId}
																					/>
																				}
																				label={''}
																			/>
																		</Tooltip>
																		<div className='import-key-details'>
																			<Box
																				style={{
																					overflow: 'hidden',
																					textOverflow: 'ellipsis',
																					display: '-webkit-box',
																					WebkitLineClamp: 2,
																					WebkitBoxOrient: 'vertical',
																				}}
																			>
																				<Tooltip
																					title={
																						item.keyDescription && item.keyDescription.length > 130
																							? item.keyDescription
																							: ''
																					}
																					arrow
																				>
																					<Typography>{item.keyDescription}</Typography>
																				</Tooltip>
																			</Box>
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
											<div className='no-record-message' align='center'>
												<Typography variant='h1' component='h2'>
													{'OOPS!'}
												</Typography>
												<Typography variant='h3'>{'No record found'}</Typography>
												<Typography>
													It seems your colleague is yet to create his goals. <br />
													Once it is created, you would be able to align to them.
												</Typography>
												<img alt={'No Record Found'} src={noFound} />
											</div>
										</Fragment>
									) : loader ? (
										<LoadSkeleton />
									) : (
										<Typography></Typography>
									)}

									{goalList && goalList.length > 0 && !loader && (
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
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
};
