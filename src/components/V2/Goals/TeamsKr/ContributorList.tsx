import React, { Fragment, useState, useEffect } from 'react';
import {
	Avatar,
	Box,
	Typography,
	ListItem,
	List,
	TextField,
	InputAdornment,
	Button,
	Chip,
	Popover,
	Tooltip,
} from '@material-ui/core';
import {
	getUserName,
	getRandomBackgroundColor,
	getRandomColor,
	formatDate,
	getMonthDate,
	abbreviateNumber,
	getCurrentQuarterAndYear,
} from '../../../../config/utils';
import { AddIconSvg, EditIcon, ExternalContributorIcon } from '../../../../config/svg/CommonSvg';
import _ from 'lodash';
import { UserAvatarGroup } from '../../../Common/UserAvatarGroup';
import DatePicker from '../../../../components/Common/DatePicker';
import { Enums } from '../../../../config/enums';
import { NumberFormatComponent } from '../../../Common/NumberFormat';
import { NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import moment from 'moment';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import KeyboardBackspaceIcon from '@material-ui/icons/KeyboardBackspace';
import { AvatarGroup } from '@material-ui/lab';
import { OKRButton } from '../../../Common/OKRButton';

export const ContributorList: React.FC<any> = (props) => {
	const {
		open,
		t,
		keyAttribute,
		contributorList,
		completeOrgData,
		getCurrencyIcon,
		selectedMetricDetail,
		handleBack,
		handleNext,
		handleCancel,
		teamDetails,
		targetValue,
		dueCycle,
	} = props;
	const [selectedUsersData, setSelectedUsersData] = useState<any[]>([]);
	const [openTarget, setOpenTarget] = useState<boolean>(false);
	const [openId, setOpenId] = useState<any>(0);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [prevValue, setPrevValue] = useState<any>({});
	const [hasError, setHasError] = useState<boolean>(false);
	const { year, quarterSymbol } = getCurrentQuarterAndYear();

	useEffect(() => {
		if (contributorList && contributorList.length > 0 && completeOrgData[0].children.length > 0) {
			setSelectedUsersData(contributorList);
			isSaveButtonActive();
		}
	}, [completeOrgData, contributorList]);

	useEffect(() => {
		isSaveButtonActive();
	}, [selectedUsersData]);

	const checkNumber = (value: any, oldValue: any) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (selectedMetricDetail.selectedMetric.metricId && selectedMetricDetail.selectedMetric.metricId === 2) {
			// this is for decimal
			if (value === '') {
				return '';
			} else if (value !== '' || regexpWithDecimal.test(value)) {
				return parseFloat(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		} else {
			// this is for number only
			if (value === '') {
				return '';
			} else if (value !== '' || regexp.test(value)) {
				return parseInt(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		}
	};
	const getDateDifference = (date: any, otherDate: any, keyName: string) => {
		const datesDifferenceInDays = moment(new Date(otherDate || new Date())).isAfter(
			new Date(formatDate(date) || new Date()),
			'days'
		);
		const daysDiff = moment(new Date(formatDate(date) || new Date())).diff(
			moment(new Date(otherDate || new Date())),
			'days'
		);
		return keyName === 'dueDate' ? (daysDiff > 0 ? date : '') : datesDifferenceInDays ? date : '';
	};
	const getValidField = (field: string, fieldType: string, value: any, treeData: any) => {
		if (fieldType === 'date') {
			let otherKey = 'dueDate';
			let errorMsg = 'Start date should be greater than due date';
			if (field === 'dueDate') {
				otherKey = 'startDate';
				errorMsg = 'Due date should not be lesser than start date';
			}
			if (treeData[otherKey]) {
				treeData[field] = getDateDifference(value, treeData[otherKey], field);
			} else {
				treeData[field] = value;
			}
			if (treeData[field] === '') {
				if (treeData['invalid']) {
					treeData['invalid'][field] = errorMsg;
				} else {
					treeData['invalid'] = {};
					treeData['invalid'][field] = errorMsg;
				}
			} else if (treeData['invalid']) {
				delete treeData['invalid'][field];
			}
		} else {
			treeData[field] = checkNumber(value, treeData[field]);
			if (treeData['targetValue'] && treeData['startValue'] && treeData['targetValue'] == treeData['startValue']) {
				if (treeData['invalid']) {
					treeData['invalid']['targetValue'] = 'Current and Target value is same';
				} else {
					treeData['invalid'] = { targetValue: 'Current and Target value is same' };
				}
			} else if (
				treeData['targetValue'] &&
				treeData['startValue'] &&
				treeData['targetValue'] != treeData['startValue'] &&
				treeData['invalid']
			) {
				delete treeData['invalid']['targetValue'];
			}
		}
		return treeData;
	};
	const valueChanged = (field: any, fieldType: any, value: any, treeData: any) => {
		if (fieldType === 'date') {
			value = formatDate(value);
		}
		let nodeData: any = getValidField(field, fieldType, value, treeData);
		let treeData1 = Object.assign([], selectedUsersData);
		treeData1.forEach((element: any) => {
			if (element.id === nodeData.id) {
				element = nodeData;
			}
		});
		setSelectedUsersData(treeData1);
	};

	const getCurrencyIconSpan = () => {
		let icon: any = '';
		if (props.selectedMetricDetail.selectedMetric.name === 'Percentage') {
			icon = <PercentageIcon />;
		} else if (props.selectedMetricDetail.selectedMetric.name === 'Numbers') {
			icon = <NumbersIcon />;
		} else {
			icon = props.getCurrencyIcon(
				props.selectedMetricDetail.selectedCurrencyDetail?.name
					? props.selectedMetricDetail.selectedCurrencyDetail.name
					: 'Dollar'
			);
		}
		return <span className='currency-span'>{icon}</span>;
	};
	const handleTarget = (e: any, selectedUser: any) => {
		e.preventDefault();
		e.stopPropagation();
		let data = Object.assign({}, selectedUser);
		setPrevValue(data);
		setAnchorEl(e.currentTarget);
		setOpenTarget(anchorEl ? false : true);
		setOpenId(data.id);
	};
	const handleClosePopup = () => {
		setAnchorEl(null);
		setOpenTarget(false);
		setOpenId(0);
		setPrevValue({});
	};
	const isSaveButtonActive = () => {
		let isError: boolean = false;
		if (
			selectedMetricDetail &&
			selectedMetricDetail.selectedMetric.metricId !== 5 &&
			selectedMetricDetail.selectedMetric.metricId !== 4
		) {
			selectedUsersData.forEach((userData: any) => {
				if (userData.targetValue === 0 || userData.targetValue === '') {
					isError = true;
				}
			});
		}
		setHasError(isError);
	};
	return (
		<Fragment>
			{open ? (
				<Box
					className={
						keyAttribute && !keyAttribute.goalKeyId ? 'createdPopover' : 'contributor-details-popover teams-section-kr'
					}
				>
					<OKRDrawer
						open={open}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={t('AssignTarget')}
						headerPostFix={targetValue === 0 ? '' : { value: targetValue, icon: getCurrencyIconSpan() }}
						children={
							<Box className='okr-drawer-content'>
								<Box className='assign-target-panel'>
									<Box className='kr-contributor-listing' onClick={() => {}}>
										<Box className='kr-contributor-list-head'>
											<List component='ul'>
												<ListItem className='user-col1'>
													<Typography variant='body2'>{t('nameLabel')}</Typography>
												</ListItem>
												<ListItem className='user-col2'>
													<Typography variant='body2'>{t('startTarget')}</Typography>
												</ListItem>
												<ListItem className='user-col3'>
													<Typography variant='body2'>{t('commonDueDate')}</Typography>
												</ListItem>
											</List>
										</Box>

										<Box className='kr-contributor-list-content'>
											{selectedUsersData.length > 0 &&
												selectedUsersData.map((selectedUser: any) => (
													<Box className='kr-contributor-list-row'>
														<Box>
															<List component='ul'>
																<ListItem className='user-col1'>
																	<Box display='flex'>
																		<Box className='contributors'>
																			<AvatarGroup className='contributor-list'>
																				{selectedUser && selectedUser.imagePath ? (
																					<Avatar alt={`${selectedUser.fullname}`} src={selectedUser.imagePath} />
																				) : (
																					<Avatar
																						style={{
																							backgroundColor: getRandomBackgroundColor(
																								selectedUser.backGroundColorCode
																							),
																							color: getRandomColor(selectedUser.colorCode),
																						}}
																					>
																						{getUserName({
																							firstName: '',
																							lastName: '',
																							fullName: selectedUser.fullName,
																						})}
																					</Avatar>
																				)}
																			</AvatarGroup>
																		</Box>
																		<Box className='contributor-user-info'>
																			<Typography variant='h4'>{selectedUser.fullName}</Typography>
																			<Typography variant='body2'>
																				{selectedUser.secondaryText ? (
																					<span className='secondary-text-span'>{selectedUser.secondaryText}</span>
																				) : (
																					''
																				)}
																			</Typography>
																			{selectedUser && selectedUser?.teamName && (
																				<Box className='teams-chips'>
																					{selectedUser?.isExternal && (
																						<Tooltip title={t('externalContributorTooltip')} arrow>
																							<span className='external-link'>
																								{' '}
																								<ExternalContributorIcon />{' '}
																							</span>
																						</Tooltip>
																					)}
																					<Tooltip title={selectedUser?.teamName} arrow>
																						<Chip
																							className='chip'
																							style={{
																								backgroundColor: getRandomBackgroundColor(
																									selectedUser?.teambackGroundColorCode
																								),
																								color: getRandomColor(selectedUser?.teamcolorCode),
																							}}
																							label={selectedUser?.teamName}
																						/>
																					</Tooltip>
																				</Box>
																			)}
																		</Box>
																	</Box>
																</ListItem>
																<ListItem className='user-col2'>
																	{selectedMetricDetail.selectedMetric.metricId &&
																		selectedMetricDetail.selectedMetric.metricId !== 5 &&
																		selectedMetricDetail.selectedMetric.metricId !== 4 && (
																			<Box>
																				{openTarget && openId === selectedUser.id ? (
																					<Box className='edit_icon-target'>
																						{prevValue &&
																							((prevValue.startValue !== '' && prevValue.startValue !== 0) ||
																								(prevValue.targetValue !== 0 && prevValue.targetValue !== '')) && (
																								<Box display='flex' className='dispFlex'>
																									<Typography variant='body1'>
																										{getCurrencyIconSpan()}
																										{prevValue.startValue === ''
																											? 0
																											: abbreviateNumber(prevValue.startValue)}{' '}
																										/{getCurrencyIconSpan()}
																										{prevValue.targetValue === ''
																											? 0
																											: abbreviateNumber(prevValue.targetValue)}
																									</Typography>
																								</Box>
																							)}
																					</Box>
																				) : (
																					((selectedUser.startValue !== 0 && selectedUser.startValue !== '') ||
																						(selectedUser.targetValue !== 0 && selectedUser.targetValue !== '')) && (
																						<Box className='edit_icon-target'>
																							<Box display='flex' className='dispFlex'>
																								<Typography variant='body1'>
																									{getCurrencyIconSpan()}
																									{selectedUser.startValue === ''
																										? 0
																										: abbreviateNumber(selectedUser.startValue)}{' '}
																									/ {getCurrencyIconSpan()}
																									{selectedUser.targetValue === ''
																										? 0
																										: abbreviateNumber(selectedUser.targetValue)}
																								</Typography>
																							</Box>
																						</Box>
																					)
																				)}
																				{(openTarget &&
																					openId === selectedUser.id &&
																					prevValue &&
																					(prevValue.startValue === 0 || prevValue.startValue === '') &&
																					(prevValue.targetValue === 0 || prevValue.targetValue === '')) ||
																				((selectedUser.startValue === 0 || selectedUser.startValue === '') &&
																					(selectedUser.targetValue === 0 || selectedUser.targetValue === '')) ? (
																					<OKRButton
																						className='target-btn'
																						disabled={false}
																						icon={<AddIconSvg />}
																						text={t('target')}
																						handleClick={(e) => {
																							handleTarget(e, selectedUser);
																						}}
																					/>
																				) : (
																					<OKRButton
																						className={'edit-btn'}
																						icon={<EditIcon />}
																						title={t('editLabel')}
																						handleClick={(e) => {
																							handleTarget(e, selectedUser);
																						}}
																					/>
																				)}
																				<Popover
																					className='popper-contributor-progress'
																					open={openTarget && openId === selectedUser.id}
																					anchorEl={anchorEl}
																					onClose={handleClosePopup}
																					anchorOrigin={{
																						vertical: 'bottom',
																						horizontal: 'center',
																					}}
																					transformOrigin={{
																						vertical: 'top',
																						horizontal: 'center',
																					}}
																				>
																					<Box className='kr-metrics-fileds'>
																						<Box className='kr-metrics-fileds-wrap'>
																							<Box display='flex'>
																								<CurrentInputValue
																									keyAttribute={keyAttribute}
																									selectedMetricDetail={selectedMetricDetail}
																									data={selectedUser}
																									valueChanged={valueChanged}
																									getCurrencyIcon={getCurrencyIcon}
																								/>
																								<Box className='matrics-field-seprator' component='span'>
																									{'/'}
																								</Box>
																								<TargetInputValue
																									keyAttribute={keyAttribute}
																									selectedMetricDetail={selectedMetricDetail}
																									data={selectedUser}
																									valueChanged={valueChanged}
																									getCurrencyIcon={getCurrencyIcon}
																								/>
																							</Box>
																						</Box>
																					</Box>
																				</Popover>
																			</Box>
																		)}
																	{selectedMetricDetail.selectedMetric.metricId &&
																		selectedMetricDetail.selectedMetric.metricId === 5 &&
																		selectedMetricDetail.selectedMetric.description}
																	{selectedMetricDetail.selectedMetric.metricId &&
																		selectedMetricDetail.selectedMetric.metricId === 4 &&
																		selectedMetricDetail.selectedMetric.description}
																</ListItem>
																<ListItem className='user-col3'>
																	<Box className='date-settings'>
																		<Box className='calender-date'>
																			{/*getMonthDate(selectedUser.dueDate)*/}
																			<DueDateInput data={selectedUser} valueChanged={valueChanged} />
																		</Box>
																		<Typography variant='body2'>
																			{`${t('cycle')}: `}
																			{dueCycle ? dueCycle : quarterSymbol + ', ' + year}
																		</Typography>
																	</Box>
																</ListItem>
															</List>
														</Box>
													</Box>
												))}
										</Box>
									</Box>
								</Box>
							</Box>
						}
						moreButton={false}
						handleDrawerClose={handleCancel}
						handleSaveClick={(event: any) => {
							handleNext(2);
						}}
						handleCancelClick={props.handleCancel}
						hideDefaultButton={false}
						isSaveButtonDisabled={hasError}
						saveButtonText={'Next'}
						showBackButton={true}
						backButton={
							<Button
								className='backBtn'
								onClick={() => {
									handleBack(0);
								}}
							>
								{<KeyboardBackspaceIcon />}
								{t('back')}
							</Button>
						}
						drawerClassName={'okr-right-panel kr-sub-panel'}
						hideCloseIcon={true}
					/>
				</Box>
			) : (
				<span></span>
			)}
		</Fragment>
	);
};

export const CurrentInputValue = (props: any) => {
	return (
		<TextField
			className='current-value'
			label={'Start'}
			placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
			value={props.data['startValue']}
			fullWidth
			onChange={(e) => {
				props.valueChanged('startValue', 'text', e.target.value, props.data);
			}}
			inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
			InputProps={{
				...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
					inputComponent: NumberFormatComponent,
				}),
				startAdornment: (
					<InputAdornment position='start'>
						{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
							<PercentageIcon />
						) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
							<NumbersIcon />
						) : (
							props.getCurrencyIcon(
								props.selectedMetricDetail.selectedCurrencyDetail?.name
									? props.selectedMetricDetail.selectedCurrencyDetail.name
									: 'Dollar'
							)
						)}
					</InputAdornment>
				),
			}}
			error={props.data['invalid'] && props.data['invalid']['startValue'] ? true : false}
			helperText={
				props.data['invalid'] && props.data['invalid']['startValue'] ? props.data['invalid']['startValue'] : ''
			}
		/>
	);
};

export const TargetInputValue = (props: any) => {
	return (
		<TextField
			className='target-value'
			label={'Target'}
			placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
			value={props.data['targetValue']}
			fullWidth
			onChange={(e: any) => {
				props.valueChanged('targetValue', 'text', e.target.value, props.data);
			}}
			inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
			InputProps={{
				...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
					inputComponent: NumberFormatComponent,
				}),
				startAdornment: (
					<InputAdornment position='start'>
						{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
							<PercentageIcon />
						) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
							<NumbersIcon />
						) : (
							props.getCurrencyIcon(
								props.selectedMetricDetail.selectedCurrencyDetail?.name
									? props.selectedMetricDetail.selectedCurrencyDetail.name
									: 'Dollar'
							)
						)}
					</InputAdornment>
				),
			}}
			error={props.data['invalid'] && props.data['invalid']['targetValue'] ? true : false}
			helperText={
				props.data['invalid'] && props.data['invalid']['targetValue'] ? props.data['invalid']['targetValue'] : ''
			}
		/>
	);
};

export const DueDateInput = (props: any) => {
	const [endDate, setEndDate] = useState('');
	const valueChanged = (value: any, field: any, type: any) => {
		setEndDate(getMonthDate(value));
		props.valueChanged(field, type, value, props.data);
	};
	return (
		<DatePicker
			id={'kr-due-date'}
			name={''}
			showLabel={true}
			format='MMM d'
			open={true}
			disableToolbar={false}
			value={props.data['dueDate'] ? props.data['dueDate'] : endDate ? endDate : ''}
			handleDateChange={(date: any) => {
				valueChanged(date, 'dueDate', 'date');
			}}
			minDate={new Date(props.data['startDate'] || new Date())}
			maxDate={new Date(props.data['dueDate'] || new Date())}
			error={props.data['invalid'] && props.data['invalid']['dueDate'] ? true : false}
			helperText={props.data['invalid'] && props.data['invalid']['dueDate'] ? props.data['invalid']['dueDate'] : ''}
		/>
	);
};

export const PageFormSection = (props: any) => {
	const [startDate, setStartDate] = useState('');
	const [endDate, setEndDate] = useState('');
	const valueChanged = (value: any, field: any, type: any) => {
		if (field === 'startDate') {
			setStartDate(formatDate(value));
			props.valueChanged(field, type, value, props.data);
		} else if (field === 'dueDate') {
			setEndDate(formatDate(value));
			props.valueChanged(field, type, value, props.data);
		} else {
			props.valueChanged(field, type, value, props.data);
		}
	};
	const resetForm = () => {
		props.resetForm(props.data);
	};
	return (
		<div className='team-expanded-form'>
			<Box display='flex' justifyContent='space-between'>
				{props.data.isParent === true ? (
					<UserAvatarGroup
						contributorDetails={props.data.children}
						avatarClassName='contributor-people-img'
						avatarGroupClassName='contributor-user-avatar'
					/>
				) : (
					<span className='avatar-box'></span>
				)}

				<span className='disp-flex reset' onClick={resetForm}>
					Reset
				</span>
			</Box>

			<div className='assign-target-title disp-flex'>
				{props.selectedMetricDetail.selectedMetric.metricId &&
				props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
				props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
					<span className='assign-title disp-flex'>Assign a Target</span>
				) : (
					<span className='assign-title disp-flex'></span>
				)}
			</div>
			<Box className='date-settings'>
				<DatePicker
					id={'kr-start-date'}
					name={''}
					showLabel={false}
					value={props.data['startDate'] ? props.data['startDate'] : startDate ? startDate : ''}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					module='key-attribute'
					handleDateChange={(date: any) => {
						valueChanged(date, 'startDate', 'date');
					}}
					error={props.data['invalid'] && props.data['invalid']['startDate'] ? true : false}
					helperText={
						props.data['invalid'] && props.data['invalid']['startDate'] ? props.data['invalid']['startDate'] : ''
					}
				/>
				<DatePicker
					id={'kr-due-date'}
					name={''}
					showLabel={true}
					format='MMM d, yyyy'
					open={true}
					disableToolbar={false}
					value={props.data['dueDate'] ? props.data['dueDate'] : endDate ? endDate : ''}
					handleDateChange={(date: any) => {
						valueChanged(date, 'dueDate', 'date');
					}}
					error={props.data['invalid'] && props.data['invalid']['dueDate'] ? true : false}
					helperText={props.data['invalid'] && props.data['invalid']['dueDate'] ? props.data['invalid']['dueDate'] : ''}
				/>
			</Box>
			{props.selectedMetricDetail.selectedMetric.metricId &&
			props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
			props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
				<Box className='kr-metrics-fileds'>
					<Box display='flex'>
						<TextField
							className='current-value'
							label={'Current'}
							placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
							value={props.data['startValue']}
							fullWidth
							onChange={(e) => {
								valueChanged(e.target.value, 'startValue', 'text');
							}}
							inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
							InputProps={{
								...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
									inputComponent: NumberFormatComponent,
								}),
								startAdornment: (
									<InputAdornment position='start'>
										{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
											<PercentageIcon />
										) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
											<NumbersIcon />
										) : (
											props.getCurrencyIcon(
												props.selectedMetricDetail.selectedCurrencyDetail?.name
													? props.selectedMetricDetail.selectedCurrencyDetail.name
													: 'Dollar'
											)
										)}
									</InputAdornment>
								),
							}}
							error={props.data['invalid'] && props.data['invalid']['startValue'] ? true : false}
							helperText={
								props.data['invalid'] && props.data['invalid']['startValue'] ? props.data['invalid']['startValue'] : ''
							}
						/>
						<Box className='matrics-field-seprator' component='span'>
							{'/'}
						</Box>
						<TextField
							className='target-value'
							label={'Target'}
							placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
							value={props.data['targetValue']}
							fullWidth
							onChange={(e) => {
								valueChanged(e.target.value, 'targetValue', 'text');
							}}
							inputProps={{ maxLength: Enums.MAX_LENGTH_CURRENT_TARGET }}
							InputProps={{
								...(props.selectedMetricDetail.selectedMetric.name !== 'Percentage' && {
									inputComponent: NumberFormatComponent,
								}),
								startAdornment: (
									<InputAdornment position='start'>
										{props.selectedMetricDetail.selectedMetric.name === 'Percentage' ? (
											<PercentageIcon />
										) : props.selectedMetricDetail.selectedMetric.name === 'Numbers' ? (
											<NumbersIcon />
										) : (
											props.getCurrencyIcon(
												props.selectedMetricDetail.selectedCurrencyDetail?.name
													? props.selectedMetricDetail.selectedCurrencyDetail.name
													: 'Dollar'
											)
										)}
									</InputAdornment>
								),
							}}
							error={props.data['invalid'] && props.data['invalid']['targetValue'] ? true : false}
							helperText={
								props.data['invalid'] && props.data['invalid']['targetValue']
									? props.data['invalid']['targetValue']
									: ''
							}
						/>
					</Box>
				</Box>
			) : (
				''
			)}
		</div>
	);
};
