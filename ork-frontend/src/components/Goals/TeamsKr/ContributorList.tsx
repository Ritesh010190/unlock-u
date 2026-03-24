import React, { Fragment, useState, useEffect, useRef } from 'react';
import {
	NativeSwitch as Switch,
	NativeFormControlLabel as FormControlLabel,
	NativeChip as Chip,
	NativeTooltip as Tooltip,
} from '../utils/NativeMui';
import {
	getUserName,
	getRandomBackgroundColor,
	getRandomColor,
	formatDate,
	abbreviateNumber,
	getCurrentQuarterAndYear,
} from '../utils/goalUtils';
import {
	AddIconSvg,
	AlertInfoIcon,
	DeleteIcon,
	EditIcon,
	ExternalContributorIcon,
} from '../assets/icons/CommonSvg';
import { Enums } from '../config/enums';
import { NumberFormatComponent } from '../common/GoalsNumberFormat';
import { NumbersIcon, PercentageIcon } from '../assets/icons/MyGoalSvg';
import moment from 'moment';
import { OKRDrawer } from '../common/GoalsDrawer';
import { OKRButton } from '../common/GoalsButton';
import { getLocalStorageItem } from '../utils/storage';
import AlertDialog from '../common/GoalsDialog';
import ReactDateRangePicker from '../bridges/ReactDateRangePicker';
import '../../../styles/pages/drawer/assignTargetPanel.scss';
import { CancelIcon } from '../assets/icons/Action';
import { ErrorIcon } from '../assets/icons/formElementIcons';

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
		targetValue,
		krStartValue = 0,
		setCallOut,
		anchorElCallouts,
		setAnchorElCallouts,
		initialCallout,
		showAssignKrDateCallouts,
		setShowAssignKrDateCallouts,
		showAssignKrTargetCallouts,
		setShowAssignKrTargetCallouts,
		setShowAssignKrTitleCallouts,
		showAssignKrTitleCallouts,
		calloutsData,
		saveButtonText,
		onDeleteContributor,
		updateGroupTargetValue,
		isDeleteInProgress,
		isLocked,
	} = props;
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const [selectedUsersData, setSelectedUsersData] = useState<any[]>([]);
	const [openTarget, setOpenTarget] = useState<boolean>(false);
	const [openId, setOpenId] = useState<any>(0);
	const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
	const [prevValue, setPrevValue] = useState<any>({});
	const [hasError, setHasError] = useState<boolean>(false);
	const { year } = getCurrentQuarterAndYear();
	const [subModalProps, setSubModalProps] = useState<any>(null);
	const [defaultSelectedUsersData, setDefaultSelectedUsersData] = useState([]);
	const [saveClicked, setSaveClicked] = useState<boolean>(false);
	const [defaultIsGroupTargetValue, setDefaultIsGroupTargetValue] = useState<boolean>(
		keyAttribute?.isGroupTarget || false
	);
	const [isGroupTarget, setIsGroupTarget] = useState<boolean>(
		keyAttribute?.id?.includes('-') ? keyAttribute?.isGroupTarget : keyAttribute?.isGroupTarget || false
	);
	const [groupTargetChangeProps, setGroupTargetChangeProps] = useState<any>({ open: false, message: '', details: {} });

	useEffect(() => {
		setDefaultIsGroupTargetValue(keyAttribute?.isGroupTarget || false);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	useEffect(() => {
		// if (selectedMetricDetail.selectedMetric?.metricId !== Enums.ONE) {
		setIsGroupTarget(
			keyAttribute?.id?.includes('-') ? keyAttribute?.isGroupTarget : keyAttribute?.isGroupTarget || false
		);
		// } else {
		// 	setIsGroupTarget(false);
		// }
	}, [selectedMetricDetail, keyAttribute]);
	useEffect(() => {
		if (contributorList && contributorList.length > 0 && completeOrgData.length > 0) {
			const isGroup = keyAttribute?.id?.includes('-')
				? keyAttribute?.isGroupTarget
				: keyAttribute?.isGroupTarget || false;
			const updatedContributorList = contributorList?.map((item: any) => {
				if (isGroup) {
					item.targetValue = targetValue;
					item.startValue = krStartValue;
					item.isGroupTarget = isGroup;
				}
				return item;
			});
			setSelectedUsersData(updatedContributorList);
		}
	}, [completeOrgData, contributorList]);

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
			if (treeData['targetValue'] && treeData['startValue'] && treeData['targetValue'] === treeData['startValue']) {
				if (treeData['invalid']) {
					treeData['invalid']['targetValue'] = 'Current and Target value is same';
				} else {
					treeData['invalid'] = { targetValue: 'Current and Target value is same' };
				}
			} else if (treeData['targetValue'] && treeData['targetValue'] !== treeData['startValue'] && treeData['invalid']) {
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
		let treeData1 = selectedUsersData.map((item: any) => item);
		treeData1.forEach((element: any) => {
			if (element.id === nodeData.id) {
				element = nodeData;
			}
		});
		setSelectedUsersData(treeData1);
	};
	const changeGroupTargetDetail = (name: any, checked: any) => {
		selectedUsersData.length > 0 &&
			selectedUsersData.forEach((selectedUser: any, index: number) => {
				const startValueD = checked
					? krStartValue
					: selectedUser?.employeeId === userDetail?.employeeId
					? krStartValue
					: 0;
				const targetValueD = checked
					? targetValue
					: selectedUser?.employeeId === userDetail?.employeeId
					? targetValue
					: 0;
				selectedUser[name] = checked;
				valueChanged('startValue', 'text', startValueD, selectedUser);
				setTimeout(() => {
					valueChanged('targetValue', 'text', targetValueD, selectedUser);
				}, 1000);
			});
		setIsGroupTarget(checked || false);
		updateGroupTargetValue && updateGroupTargetValue(checked);
	};
	const handleGroupTargetClick = (e: any) => {
		const { name, checked } = e?.target || {};
		if (keyAttribute?.goalKeyId && keyAttribute?.goalStatusId !== Enums.GOAL_STATUS_DRAFT) {
			setGroupTargetChangeProps({ open: true, message: t('groupTargetChangeMessage'), details: { name, checked } });
		} else {
			changeGroupTargetDetail(name, checked);
		}
	};
	const handleCloseGroupTargetModal = (event: any, type: number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			const { name, checked } = groupTargetChangeProps?.details || {};
			changeGroupTargetDetail(name, checked);
			setGroupTargetChangeProps({ open: false, message: '', details: {} });
		} else {
			setGroupTargetChangeProps({ open: false, message: '', details: {} });
		}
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
	const isSaveButtonActive = (checkValid = false) => {
		let isError: boolean = false;
		if (
			selectedMetricDetail &&
			selectedMetricDetail.selectedMetric.metricId !== 5 &&
			selectedMetricDetail.selectedMetric.metricId !== 4
		) {
			const selectedUsersDataList = selectedUsersData.map((item: any) => item);
			let isPositiveFlow = parseInt(keyAttribute.startValue || 0) < parseInt(keyAttribute.targetValue || 0);

			selectedUsersDataList.forEach((item: any) => {
				const start = parseInt(item.startValue === '' ? 0 : item.startValue);
				const target = parseInt(item.targetValue === '' ? 0 : item.targetValue);
				if ((item.isKrOwner && target > 0 && start === target) || (!item.isKrOwner && start === target)) {
					item['invalid'] = {};
					item['invalid']['targetValue'] = t('startTargetSame');
					isError = true;
				}
				if ((isPositiveFlow && start > target) || (!isPositiveFlow && start < target)) {
					item['invalid'] = {};
					if (isPositiveFlow) {
						item['invalid']['targetValue'] = t('startValueCannotBeGreater');
					} else {
						item['invalid']['startValue'] = t('startValueCannotBeLesser');
					}
					isError = true;
				}
			});
			setSelectedUsersData(selectedUsersDataList);
		}
		return isError;
	};
	//callouts
	const assignTarget: any = useRef();
	const inputRefcommonDueDate: any = useRef();
	const inputRefcommonDueDateOther: any = useRef();
	const inputRefstartTarget: any = useRef();
	const inputRefstartTargetOther: any = useRef();
	useEffect(() => {
		props.updateCalloutPanel && props.updateCalloutPanel('');
		setTimeout(() => {
			props.updateCalloutPanel('assignTargetDrawer');
		}, 500);
		let listContributors = JSON.parse(JSON.stringify(contributorList));
		setDefaultSelectedUsersData(listContributors);

		return () => {
			props.updateCalloutPanel && props.updateCalloutPanel('');
		};
	}, []);
	useEffect(() => {
		setShowAssignKrTargetCallouts && setShowAssignKrTargetCallouts(false);
		setAnchorElCallouts && setAnchorElCallouts(null);
		setCallOut && setCallOut(initialCallout);
		if (
			open &&
			props.activeOnboardingPanel === 'assignTargetDrawer' &&
			getLocalStorageItem('showCallouts') &&
			getLocalStorageItem('assignTargetDrawercalloutDone') === null &&
			assignTarget.current
		) {
			setTimeout(() => {
				setAnchorElCallouts && setAnchorElCallouts(assignTarget.current);
				setCallOut && setCallOut(calloutsData[6]);
			}, 700);
		} else {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut && setCallOut(initialCallout);
		}
	}, [props.activeOnboardingPanel && open]);
	useEffect(() => {
		//Callout for prev Assign Kr Title
		if (showAssignKrTitleCallouts && assignTarget) {
			setAnchorElCallouts && setAnchorElCallouts(assignTarget.current);
			setCallOut && setCallOut(calloutsData[6]);
			setShowAssignKrTargetCallouts(false);
		}
	}, [showAssignKrTitleCallouts]);
	useEffect(() => {
		//Callout for Assign Due Date
		if (showAssignKrDateCallouts && inputRefcommonDueDate && inputRefcommonDueDate.current) {
			setAnchorElCallouts && setAnchorElCallouts(inputRefcommonDueDate.current);
			setCallOut && setCallOut(calloutsData[8]);
			setShowAssignKrTargetCallouts(false);
		}
	}, [showAssignKrDateCallouts]);
	useEffect(() => {
		//Callout for Assign Target
		if (showAssignKrTargetCallouts && inputRefstartTarget && inputRefstartTarget.current) {
			setShowAssignKrDateCallouts(false);
			setShowAssignKrTitleCallouts(false);
			setAnchorElCallouts && setAnchorElCallouts(inputRefstartTarget.current);
			if (selectedMetricDetail.selectedMetric.name === 'NoUnits') {
				setCallOut && setCallOut({ ...calloutsData[7], text: 'No Unit does not require targets' });
			} else if (selectedMetricDetail.selectedMetric.name === 'Boolean') {
				setCallOut && setCallOut({ ...calloutsData[7], text: 'Bullion Unit is simply measured in Y/N' });
			} else {
				setCallOut && setCallOut(calloutsData[7]);
			}
		}
	}, [showAssignKrTargetCallouts]);

	const checkAssignContributorUpdated = (e: any) => {
		let isUpdated: boolean = false;
		if (
			selectedMetricDetail &&
			selectedMetricDetail.selectedMetric.metricId !== 5 &&
			selectedMetricDetail.selectedMetric.metricId !== 4
		) {
			contributorList.forEach((userData: any, index: any) => {
				if (
					userData.dueDate !== defaultSelectedUsersData[index]['dueDate'] ||
					userData.startValue !== defaultSelectedUsersData[index]['startValue'] ||
					userData.targetValue !== defaultSelectedUsersData[index]['targetValue']
				) {
					isUpdated = true;
				}
			});
		} else {
			contributorList.forEach((userData: any, index: any) => {
				if (userData.dueDate !== defaultSelectedUsersData[index]['dueDate']) {
					isUpdated = true;
				}
			});
		}
		if (isUpdated === false) {
			handleCancel(e);

			updateGroupTargetValue && updateGroupTargetValue(defaultIsGroupTargetValue);
			props.updateCalloutPanel && props.updateCalloutPanel('');
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
			}, 500);
		} else {
			setSubModalProps(true);
		}
	};
	const handleCloseSubModal = (event: any, type: number) => {
		event.preventDefault();
		event.stopPropagation();
		if (type === 1) {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut && setCallOut(initialCallout);
			handleCancel(event);

			updateGroupTargetValue && updateGroupTargetValue(defaultIsGroupTargetValue);
			props.updateCalloutPanel && props.updateCalloutPanel('');
			setTimeout(() => {
				props.updateCalloutPanel && props.updateCalloutPanel('krDrawer');
			}, 500);
		}
		setSubModalProps(false);
	};

	const getMetricCurrencyIconString = (value: any) => {
		let component: string = '';
		if (selectedMetricDetail.selectedMetric.name === 'Currency') {
			component =
				(selectedMetricDetail.selectedCurrencyDetail.symbol
					? selectedMetricDetail.selectedCurrencyDetail.symbol
					: 'Dollar') +
				'' +
				value;
		} else if (selectedMetricDetail.selectedMetric.name === 'Percentage') {
			component = value + '%';
		} else if (selectedMetricDetail.selectedMetric.name === 'Numbers') {
			component = '#' + value;
		} else if (
			selectedMetricDetail.selectedMetric.metricId === 4 ||
			selectedMetricDetail.selectedMetric.metricId === 5
		) {
			component = selectedMetricDetail.selectedMetric.description + ' ' + value;
		}
		return component;
	};

	return (
		<Fragment>
			{open ? (
				<div
					className={
						keyAttribute && !keyAttribute.goalKeyId ? 'createdPopover' : 'contributor-details-popover teams-section-kr'
					}
				>
					<OKRDrawer
						open={open}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={t('contributorsText')}
						headerPostFix={
							targetValue === 0 ? '' : { value: targetValue, icon: getCurrencyIconSpan(), krStartValue: krStartValue }
						}
						children={
							<div className='drawer-inner-content'>
								<div className='drawer-content-subpanel'>
									<div className='assign-target-panel' ref={assignTarget}>
										{(keyAttribute?.importedId === Enums.ZERO && keyAttribute?.id?.includes('-')) ||
										(keyAttribute?.importedId === Enums.ZERO &&
											!keyAttribute?.id?.includes('-') &&
											keyAttribute?.goalKeyId) ? (
											<div className='group-target-switch'>
												<FormControlLabel
													control={
														<Switch
															checked={isGroupTarget || false}
															name='isGroupTarget'
															inputProps={{ 'aria-label': 'controlled' }}
															disabled={isLocked}
															onClick={handleGroupTargetClick}
														/>
													}
													label={t('groupTargetLabel')}
													labelPlacement='end'
													className='toggle-label'
												/>
											</div>
										) : (
											<></>
										)}
										<div className='target-assignment-msg'>
											{/* <h5 className='under-assigned'>
												{t('underAssigned')}
											</h5> */}
											{!isGroupTarget && !keyAttribute?.isMetricChanged && keyAttribute?.keyValueDeviation > 0 && (
												<h5 className='over-assigned'>
													{t('overAssigned')} {getMetricCurrencyIconString(keyAttribute?.keyValueDeviation)}
												</h5>
											)}
										</div>
										<div
											className={`animate-[fade-in_1.1s] ${isGroupTarget ? 'group-contributor-listing' : ''}`}
											onClick={() => {}}
										>
											<div className='kr-contributor-list-head'>
												<ul>
													<li className='w-[40%] pr-0'>
														<span className='text-okr-h6'>{t('nameLabel')}</span>
													</li>
													{isGroupTarget ? null : (
														<li className='w-[33%]'>
															<span className='text-okr-h6'>{t('startTarget')}</span>
														</li>
													)}
													<li className='w-[20%]'>
														<span className='text-okr-h6'>{t('dueDate')}</span>
													</li>
												</ul>
											</div>

											<div className='kr-contributor-list-content'>
												{selectedUsersData.length > 0 &&
													selectedUsersData.map((selectedUser: any, index: number) => (
														<div
															className={`transition-all hover:bg-okr-hover hover:shadow-[0px_10px_30px_rgba(41,41,41,0.2)] ${selectedUser.isActive === false ? 'disabled' : ''}`}
															id={`kr-contributors-list-${selectedUser.employeeId}`}
														>
															<div>
																<ul>
																	<li className='w-[40%] pr-0' id={`kr-contributor-list-${selectedUser.employeeId}`}>
																		<div className='user-info'>
																			<div className='user-img' id={`kr-contributor-avatar-${selectedUser.employeeId}`}>
																				{selectedUser.isActive === false ? (
																					<Tooltip
																						placement='top'
																						arrow
																						classes={{ popper: 'tooltip-alert' }}
																						title={t('pendingTargetDistributionMsg')}
																					>
																						<span
																							className='badge-icon okr-badge-icon'
																							style={{ position: 'relative', display: 'inline-flex' }}
																						>
																							<span style={{ position: 'absolute', top: 0, right: 0, zIndex: 1 }}>
																								<AlertInfoIcon />
																							</span>
																						</span>
																					</Tooltip>
																				) : (
																					<></>
																				)}

																				{selectedUser && selectedUser.imagePath ? (
																					<img
																						className='rounded-full'
																						alt={`${selectedUser.fullname}`}
																						src={selectedUser.imagePath}
																						title={selectedUser.fullname}
																					/>
																				) : (
																					<span
																						className='rounded-full'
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
																					</span>
																				)}
																			</div>

																			<div className='user-info-details'>
																				{selectedUser?.fullName &&
																				selectedUser?.fullName.length > 15 &&
																				!isGroupTarget ? (
																					<Tooltip title={selectedUser.fullName} arrow>
																						<h4 id={`kr-contributor-name-${selectedUser.employeeId}`}>
																							{selectedUser.fullName.substring(0, 15) + '...'}
																						</h4>
																					</Tooltip>
																				) : (
																					<h4 id={`kr-contributor-name-${selectedUser.employeeId}`}>
																						{selectedUser.fullName}
																					</h4>
																				)}
																				{!selectedUser.isKrOwner &&
																					(selectedUser?.emailId &&
																					selectedUser?.emailId.length > 25 &&
																					!isGroupTarget ? (
																						<Tooltip title={selectedUser.emailId} arrow>
																							<span className='text-okr-h6'>
																								{selectedUser.emailId.substring(0, 25) + '...'}
																							</span>
																						</Tooltip>
																					) : (
																						<span className='text-okr-h6'>{selectedUser.emailId}</span>
																					))}
																				{/* {selectedUser.secondaryText ? (
																					selectedUser?.secondaryText && selectedUser?.secondaryText.length > 25 ? (
																						<Tooltip title={selectedUser.secondaryText} arrow>
																							<span
																								className='text-okr-h6'
																								id={`kr-contributor-designation-${selectedUser.employeeId}`}
																							>
																								<span className='secondary-text-span'>
																									{selectedUser.secondaryText.substring(0, 25) + '...'}
																								</span>
																							</span>
																						</Tooltip>
																					) : (
																						<span
																							className='text-okr-h6'
																							id={`kr-contributor-designation-${selectedUser.employeeId}`}
																						>
																							<span className='secondary-text-span'>{selectedUser.secondaryText}</span>
																						</span>
																					)
																				) : (
																					''
																				)} */}
																				{selectedUser.isKrOwner ? (
																					<>
																						{userDetail?.emailId &&
																						userDetail?.emailId.length > 25 &&
																						!isGroupTarget ? (
																							<Tooltip title={userDetail.emailId} arrow>
																								<span className='text-okr-h6'>
																									{userDetail.emailId.substring(0, 25) + '...'}
																								</span>
																							</Tooltip>
																						) : (
																							<span className='text-okr-h6'>{userDetail.emailId}</span>
																						)}
																						<div className='owner-tag'>
																							<span className='owner-chip'>{t('mySelfTab')}</span>
																						</div>
																					</>
																				) : (
																					selectedUser?.isExternal && (
																						<div
																							className='teams-chips'
																							id={`kr-contributor-team-${selectedUser.employeeId}`}
																						>
																							<Tooltip
																								title={
																									!getLocalStorageItem('showCallouts') || anchorElCallouts === null
																										? t('externalContributorTooltip')
																										: ''
																								}
																								arrow
																							>
																								<span className='external-link'>
																									{' '}
																									<ExternalContributorIcon />{' '}
																								</span>
																							</Tooltip>
																						</div>
																					)
																				)}

																				{/* {selectedUser && selectedUser?.teamName && (
																					<div
																						className='teams-chips'
																						id={`kr-contributor-team-${selectedUser.employeeId}`}
																					>
																						{selectedUser?.isExternal && (
																							<Tooltip
																								title={
																									!getLocalStorageItem('showCallouts') || anchorElCallouts === null
																										? t('externalContributorTooltip')
																										: ''
																								}
																								arrow
																							>
																								<span className='external-link'>
																									{' '}
																									<ExternalContributorIcon />{' '}
																								</span>
																							</Tooltip>
																						)}
																						<Tooltip
																							title={
																								!getLocalStorageItem('showCallouts') || anchorElCallouts === null
																									? selectedUser?.teamName
																									: ''
																							}
																							arrow
																						>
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
																					</div>
																				)} */}
																			</div>
																		</div>
																	</li>
																	{isGroupTarget ? null : (
																		<li
																			className='w-[33%]'
																			ref={index === 0 ? inputRefstartTarget : inputRefstartTargetOther}
																		>
																			{/* added assign target input field start here*/}
																			<div className='assign-target-metric-field'>
																				<div className='kr-metrics-fileds kr-metrics-full-width'>
																					<div className='kr-metrics-fileds-inner'>
																						<div className='flex'>
																							<CurrentInputValue
																								keyAttribute={keyAttribute}
																								selectedMetricDetail={selectedMetricDetail}
																								data={selectedUser}
																								valueChanged={valueChanged}
																								getCurrencyIcon={getCurrencyIcon}
																								isGroupTarget={isGroupTarget}
																								isLocked={isLocked}
																							/>
																							<span className='matrics-field-seprator'>{'/'}</span>
																							<TargetInputValue
																								keyAttribute={keyAttribute}
																								selectedMetricDetail={selectedMetricDetail}
																								data={selectedUser}
																								valueChanged={valueChanged}
																								getCurrencyIcon={getCurrencyIcon}
																								isGroupTarget={isGroupTarget}
																								isLocked={isLocked}
																							/>
																						</div>
																					</div>
																				</div>
																			</div>
																		</li>
																	)}
																	<li
																		className='w-[20%]'
																		ref={index === 0 ? inputRefcommonDueDate : inputRefcommonDueDateOther}
																	>
																		<div className='set-timeline-area'>
																			<div
																				className='calender-date helperText-bottom'
																				id={`due-date-${selectedUser.employeeId}`}
																			>
																				{/*getMonthDate(selectedUser.dueDate)*/}
																				<DueDateInput
																					data={selectedUser}
																					selectedCycleDetails={props.userSelectedCycle}
																					okrDueDate={keyAttribute?.dueDate}
																					durationCycleDetail={props.durationCycleDetail}
																					valueChanged={valueChanged}
																					isGroupTarget={isGroupTarget}
																					isLocked={isLocked}
																				/>
																			</div>
																		</div>
																		{!isLocked && !isDeleteInProgress && !selectedUser.isKrOwner && (
																			<OKRButton
																				className='assign-target-delete'
																				icon={<DeleteIcon />}
																				handleClick={(event: any) =>
																					onDeleteContributor(event, selectedUser, 'Delete', isGroupTarget)
																				}
																				title={t('delete')}
																			/>
																		)}
																	</li>
																</ul>
															</div>
														</div>
													))}
											</div>
										</div>
									</div>
								</div>
							</div>
						}
						moreButton={false}
						handleDrawerClose={(e: any) => {
							checkAssignContributorUpdated(e);
						}}
						handleSaveClick={(event: any) => {
							setSaveClicked(true);
							if (!isSaveButtonActive(true)) {
								handleNext(2);
							}
						}}
						handleCancelClick={(e: any) => {
							checkAssignContributorUpdated(e);
						}}
						hideDefaultButton={false}
						saveButtonText={'Save'}
						showBackButton={true}
						isSaveButtonDisabled={isLocked || isDeleteInProgress}
						backButton={
							!isLocked ? (
								<button
									className='btn-link'
									onClick={() => {
										handleBack(0);
										setAnchorElCallouts && setAnchorElCallouts(null);
										setCallOut && setCallOut(initialCallout);
									}}
								>
									{
										<svg
											xmlns='http://www.w3.org/2000/svg'
											width='24'
											height='24'
											viewBox='0 0 24 24'
											fill='currentColor'
										>
											<path d='M21 11H6.83l3.58-3.59L9 6l-6 6 6 6 1.41-1.41L6.83 13H21v-2z' />
										</svg>
									}
									{t('backContributor')}
								</button>
							) : (
								<></>
							)
						}
						isAnyDrawerOpened={props.isAnyDrawerOpened}
						appDrawerInfo={props.appDrawerInfo}
						drawerClassName={'main-drawer-panel main-drawer-subpanel'}
						// hideCloseIcon={true}
					/>
				</div>
			) : (
				<span></span>
			)}
			{subModalProps && (
				<AlertDialog
					module='myGoal'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseSubModal}
					modalOpen={subModalProps}
				/>
			)}
			{groupTargetChangeProps && groupTargetChangeProps?.open && (
				<AlertDialog
					module='myGoal'
					message={groupTargetChangeProps?.message || t('groupTargetChangeMessage')}
					handleCloseModal={handleCloseGroupTargetModal}
					modalOpen={groupTargetChangeProps?.open || false}
				/>
			)}
		</Fragment>
	);
};

export const CurrentInputValue = (props: any) => {
	const isDisabled = props.isLocked || props?.isGroupTarget ? true : props.data.isActive === false ? true : false;
	const hasError = props.data['invalid'] && props.data['invalid']['startValue'] ? true : false;

	return (
		<div className={`current-value helperText-bottom${hasError ? ' error' : ''}`}>
			<div className='w-full' style={{ width: '100%' }}>
				<span className='inline-flex items-center mr-2'>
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
				</span>
				<input
					className='w-full border-0 border-b border-okr-input-field/50 py-1 text-okr-base outline-none focus:border-okr-primary'
					id='current-value'
					placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
					value={props.data['startValue'] || ''}
					onChange={(e) => {
						props.valueChanged('startValue', 'text', e.target.value, props.data);
					}}
					maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
					disabled={isDisabled}
				/>
			</div>
			{hasError && (
				<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>
					<ErrorIcon /> {props.data['invalid']['startValue']}
				</p>
			)}
		</div>
	);
};

export const TargetInputValue = (props: any) => {
	const isDisabled = props.isLocked || props?.isGroupTarget ? true : props.data.isActive === false ? true : false;
	const hasError = props.data['invalid'] && props.data['invalid']['targetValue'] ? true : false;

	return (
		<div className={`target-value helperText-bottom${hasError ? ' error' : ''}`}>
			<div className='w-full' style={{ width: '100%' }}>
				<span className='inline-flex items-center mr-2'>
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
				</span>
				<input
					className='w-full border-0 border-b border-okr-input-field/50 py-1 text-okr-base outline-none focus:border-okr-primary'
					id='target-value'
					placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
					value={props.data['targetValue'] || ''}
					onChange={(e: any) => {
						props.valueChanged('targetValue', 'text', e.target.value, props.data);
					}}
					maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
					disabled={isDisabled}
				/>
			</div>
			{hasError && (
				<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>
					<ErrorIcon /> {props.data['invalid']['targetValue']}
				</p>
			)}
		</div>
	);
};

export const DueDateInput = (props: any) => {
	const [selectedDateRange, setSelectedDateRange] = useState<any>();
	useEffect(() => {
		props.data['okrDueDate'] && setSelectedDateRange(moment(new Date(props.data['okrDueDate'])));
	}, [props]);
	const valueChanged = (value: any, field: any, type: any) => {
		props.valueChanged(field, type, value, props.data);
	};

	return (
		<ReactDateRangePicker
			type={'ContributorList'}
			selectedCycleDetails={props.selectedCycleDetails}
			startDateValue={props.data['dueDate'] || new Date()}
			minimumDate={props.data['startDate'] || new Date()}
			maximumDate={props['okrDueDate'] || props.data['dueDate'] || new Date()}
			handleDateSelection={(range: any, start: any, end: any, selectionType: String, isCycleChanged: Boolean) => {
				range && setSelectedDateRange(range);
				valueChanged(new Date(formatDate(start)), 'dueDate', 'date');
			}}
			isDateRangeTextFieldVisible={false}
			isOnlyDueDateVisible={true}
			allCycleDetails={[]}
			isCycleVisible={false}
			isEndOfMonthVisible={false}
			numberOfCalendars={Enums.ONE}
			selectionType={'single'}
			selectedDateRange={selectedDateRange}
			setSelectedDateRange={setSelectedDateRange}
			isDatePickerDisable={props.isLocked || props?.isGroupTarget ? true : props.data.isActive === false ? true : false}
		/>
	);
};
