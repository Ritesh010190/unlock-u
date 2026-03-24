import React, { Fragment, useEffect, useRef, useState } from 'react';
import {
	NativeSwitch as Switch,
	NativeFormControlLabel as FormControlLabel,
	NativeChip as Chip,
	NativeTooltip as Tooltip,
} from '../utils/NativeMui';
import { OKRButton } from '../common/GoalsButton';
import { AlertInfoIcon, DeleteIcon, EditIcon, ExternalContributorIcon, SortIcon } from '../assets/icons/CommonSvg';
import { UserAvatarGroup } from '../common/GoalsUserAvatarGroup';
import {
	abbreviateNumber,
	getCurrentQuarterAndYear,
	getKRStatus,
	getMonthDate,
	getRandomBackgroundColor,
	getRandomColor,
	getUserDetails,
	getUserName,
} from '../utils/goalUtils';
import { NumbersIcon, PercentageIcon } from '../assets/icons/MyGoalSvg';
import { getLocalStorageItem } from '../utils/storage';
import '../../../styles/pages/drawer/contributorsListPanel.scss';
import { ErrorIcon } from '../assets/icons/formElementIcons';
import { Enums } from '../config/enums';
import { checkNumber } from '../utils/goalUtils';
import AlertDialog from '../common/GoalsDialog';
import { cn } from '../utils/cn';

export const KrContributorList: React.FC<any> = (props) => {
	const {
		t,
		keyData,
		keyAttribute,
		objectiveEndDate,
		getCurrencyIcon,
		okrMasterData,
		onDeleteContributor,
		sortContributorsList,
		sortingColumn,
		sortOrder,
		setCallOut,
		setAnchorElCallouts,
		initialCallout,
		calloutsData,
		anchorElCallouts,
		updatedContributorList,
		setUpdatedContributorList,
		targetValue,
		krStartValue,
		updateGroupTargetValue,
		isLocked,
	} = props;
	const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	const [filteredConList, setFilteredConList] = useState<any[]>([]);
	const [selectedMetricDetail, setSelectedMetricDetail] = useState<any>(null);
	const [selectedCurrencyData, setSelectedCurrencyData] = useState<any>([]);
	const [isGroupTarget, setIsGroupTarget] = useState<boolean>(
		keyAttribute?.id?.includes('-') ? keyAttribute?.isGroupTarget : keyAttribute?.isGroupTarget || false
	);
	const [groupTargetChangeProps, setGroupTargetChangeProps] = useState<any>({ open: false, message: '', details: {} });

	useEffect(() => {
		// if (selectedMetricDetail?.metricId !== Enums.ONE) {
		setIsGroupTarget(
			keyAttribute?.id?.includes('-') ? keyAttribute?.isGroupTarget : keyAttribute?.isGroupTarget || false
		);
		// } else {
		// 	setIsGroupTarget(false);
		// }
	}, [selectedMetricDetail, keyAttribute]);
	useEffect(() => {
		const { selectedMetric, selectedCurrencyDetail } = getMetricDetails();
		setSelectedMetricDetail(selectedMetric);
		setSelectedCurrencyData(selectedCurrencyDetail);
	}, []);

	useEffect(() => {
		// setFilteredConList(updatedContributorList);
		if (updatedContributorList && updatedContributorList.length > 0) {
			const isGroup = keyAttribute?.id?.includes('-')
				? keyAttribute?.isGroupTarget
				: keyAttribute?.isGroupTarget || false;
			const updatedContributorListData = updatedContributorList?.map((item: any) => {
				if (isGroup) {
					item.targetValue = targetValue;
					item.startValue = krStartValue;
					item.isGroupTarget = isGroup;
				}
				return item;
			});
			setFilteredConList(updatedContributorListData);
		}
	}, [updatedContributorList]);

	const changeGroupTargetDetail = (name: any, checked: any) => {
		filteredConList.length > 0 &&
			filteredConList.forEach((selectedUser: any, index: number) => {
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
				updateValue('startValue', startValueD, index);
				setTimeout(() => {
					updateValue('targetValue', targetValueD, index);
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
	const getMetricDetails = () => {
		const { metricMasters } = okrMasterData;
		const selectedMetricId = keyAttribute?.metricId
			? keyAttribute.metricId
			: keyData?.metricId === 0
			? 5
			: keyData?.metricId;
		const selectedCurrencyId = keyAttribute?.currencyId ? keyAttribute.currencyId : keyData?.currencyId;
		let selectedCurrencyDetail: any = null;
		const selectedMetric =
			metricMasters && metricMasters.length
				? metricMasters.find((item: any) => item.metricId === selectedMetricId)
				: null;
		if (selectedMetric && selectedMetric?.name === 'Currency') {
			const { metricDataMaster } = selectedMetric;
			const selectedCurrency =
				metricDataMaster && metricDataMaster.length
					? metricDataMaster.find((item: any) => item.dataId === selectedCurrencyId)
					: null;
			selectedCurrencyDetail = selectedCurrency;
		}
		return { selectedMetric, selectedCurrencyDetail };
	};
	const getMetricCurrencyIconString = (value: any) => {
		let component: string = '';
		if (selectedMetricDetail?.name === 'Currency') {
			component = (selectedCurrencyData?.symbol ? selectedCurrencyData?.symbol : 'Dollar') + '' + value;
		} else if (selectedMetricDetail?.name === 'Percentage') {
			component = value + '%';
		} else if (selectedMetricDetail?.name === 'Numbers') {
			component = '#' + value;
		} else if (selectedMetricDetail?.metricId === 4 || selectedMetricDetail?.metricId === 5) {
			component = selectedMetricDetail.description + ' ' + value;
		}
		return component;
	};
	const getMetricCurrencyIcon = (item: any) => {
		let component: React.ReactNode = <></>;
		if (selectedMetricDetail.name === 'Currency') {
			component = <>{getCurrencyIcon(selectedCurrencyData?.name ? selectedCurrencyData.name : 'Dollar')}</>;
		} else if (selectedMetricDetail.name === 'Percentage') {
			component = (
				<>
					<PercentageIcon />
				</>
			);
		} else if (selectedMetricDetail.name === 'Numbers') {
			component = (
				<>
					<NumbersIcon />
				</>
			);
		} else if (selectedMetricDetail.metricId === 4 || selectedMetricDetail.metricId === 5) {
			component = <>{`${selectedMetricDetail.description}`}</>;
		}

		return component;
	};

	//callouts
	const refcontributorList: any = useRef();
	useEffect(() => {
		props.updateCalloutPanel && props.updateCalloutPanel('');
		setTimeout(() => {
			props.updateCalloutPanel('krContributorDrawer');
		}, 500);

		return () => {
			props.updateCalloutPanel && props.updateCalloutPanel('');
		};
	}, []);
	useEffect(() => {
		if (
			getLocalStorageItem('showCallouts') &&
			refcontributorList.current &&
			props.activeOnboardingPanel === 'krContributorDrawer' &&
			getLocalStorageItem('krContributorDrawercalloutDone') === null
		) {
			setTimeout(() => {
				setAnchorElCallouts && setAnchorElCallouts(refcontributorList.current);
				setCallOut && setCallOut(calloutsData[9]);
			}, 800);
		} else {
			setAnchorElCallouts && setAnchorElCallouts(null);
			setCallOut && setCallOut(initialCallout);
		}
	}, [props.activeOnboardingPanel]);

	const updateValue = (key: string, keyValue: any, keyIndex: number) => {
		let list = [...updatedContributorList];
		list[keyIndex][key] = checkNumber(key, keyValue, selectedCurrencyData);
		delete list[keyIndex].targetErrorText;
		delete list[keyIndex].startErrorText;
		setUpdatedContributorList(list);
	};
	// const userDetail: any = JSON.parse(getLocalStorageItem('userDetail') || '{}');
	return (
		<>
			<div className='drawer-inner-content'>
				<div className='drawer-content-subpanel okr-drawer-form-area'>
					<div className='contributors-list-panel' ref={refcontributorList}>
						{(keyAttribute?.importedId === Enums.ZERO && keyAttribute?.id?.includes('-')) ||
						(keyAttribute?.importedId === Enums.ZERO && !keyAttribute?.id?.includes('-') && keyAttribute?.goalKeyId) ? (
							<div className='group-target-switch'>
								<FormControlLabel
									control={
										<Switch
											checked={isGroupTarget || false}
											name='isGroupTarget'
											inputProps={{ 'aria-label': 'controlled' }}
											onClick={handleGroupTargetClick}
											disabled={isLocked}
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
							{!isGroupTarget && keyAttribute?.keyValueDeviation > 0 && (
								<h5 className='over-assigned'>
									{t('overAssigned')} {getMetricCurrencyIconString(keyAttribute?.keyValueDeviation)}
								</h5>
							)}
						</div>
						{filteredConList && filteredConList.length ? (
							<div
								className={cn('animate-[fade-in_1.1s]', isGroupTarget && 'group-contributor-listing')}
								onClick={() => {}}
							>
								<div className='kr-contributor-list-head'>
									<ul>
										<li className='w-[40%] pr-0'>
											<p
												className={sortingColumn === 'firstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
												onClick={(e) => sortContributorsList(e, 'firstName')}
											>
												<span className='flex items-center'>
													<span className='txt-wrap'>{t('nameLabel')}</span> <SortIcon />
												</span>
											</p>
										</li>
										{isGroupTarget ? null : (
											<li className='w-[33%]'>
												<p
													className={sortingColumn === 'targetValue' ? `sort-title ${sortOrder}` : 'sort-title asc'}
													onClick={(e) => sortContributorsList(e, 'targetValue')}
												>
													<span className='flex items-center'>
														<span className='txt-wrap'>{t('startTarget')}</span>
														<SortIcon />
													</span>
												</p>
											</li>
										)}
										<li className='w-[20%]'>
											<p
												className={sortingColumn === 'dueDate' ? `sort-title ${sortOrder}` : 'sort-title asc'}
												onClick={(e) => sortContributorsList(e, 'dueDate')}
											>
												<span className='flex items-center'>
													<span className='txt-wrap'>{t('dueDate')}</span>
													<SortIcon />
												</span>
											</p>
										</li>
										{/* <li className='user-col4'></li> */}
									</ul>
								</div>
								<div className='kr-contributor-list-content'>
									{filteredConList.length ? (
										filteredConList.map((item: any, itemIndex: number) => (
											<div
												key={item.employeeId}
												className='transition-all hover:bg-okr-hover hover:shadow-[0px_10px_30px_rgba(41,41,41,0.2)]'
												id={`kr-contributor-list-${item.employeeId}`}
											>
												<div className={cn('contributor-expand-collapse-view', item.isActive === false && 'disabled')}>
													<ul>
														<li className='w-[40%] pr-0'>
															<div className='user-info'>
																{item.isActive === false ? (
																	<Tooltip
																		placement='top'
																		arrow
																		classes={{ popper: 'tooltip-alert' }}
																		title={t('pendingTargetDistributionMsg')}
																	>
																		<span className='relative badge-icon okr-badge-icon'>
																			<span className='inline-flex'>
																				<AlertInfoIcon />
																			</span>
																		</span>
																	</Tooltip>
																) : (
																	<></>
																)}
																<UserAvatarGroup
																	contributorDetails={[{ ...item }]}
																	avatarClassName=''
																	isButtonVisible={false}
																	isButtonDisable={true}
																	avatarGroupClassName='contributor-user-avatar'
																	max={1}
																/>
																<div className='user-info-details'>
																	{item?.fullName ? (
																		item?.fullName.length > 22 && !isGroupTarget ? (
																			<Tooltip title={item?.fullName} arrow>
																				<h4>{item.fullName.substring(0, 22) + '...'}</h4>
																			</Tooltip>
																		) : (
																			<h4>{item.fullName}</h4>
																		)
																	) : item?.firstName ? (
																		(item?.firstName + item?.lastName).length > 22 && !isGroupTarget ? (
																			<Tooltip title={item?.firstName + ' ' + item?.lastName} arrow>
																				<h4>{(item?.firstName + ' ' + item?.lastName).substring(0, 22)}...</h4>
																			</Tooltip>
																		) : (
																			<h4>{`${item?.firstName} ${item?.lastName}`}</h4>
																		)
																	) : (
																		<></>
																	)}
																	{/* <h4>
																	{item.fullName ? item.fullName : `${item?.firstName} ${item?.lastName}`}
																</h4> */}
																	{!item.isKrOwner &&
																		(item?.emailId && item?.emailId.length > 30 && !isGroupTarget ? (
																			<Tooltip title={item.emailId} arrow>
																				<span className='subtitle2'>{item.emailId.substring(0, 30) + '...'}</span>
																			</Tooltip>
																		) : (
																			<span className='subtitle2'>{item.emailId}</span>
																		))}
																	{/* {item?.designation && item?.designation.length > 25 ? (
																	<Tooltip title={item.designation} arrow>
																		<span className='subtitle2'>
																			{item.designation.substring(0, 25) + '...'}
																		</span>
																	</Tooltip>
																) : (
																	<span className='subtitle2'>{item.designation}</span>
																)} */}
																	{item.isKrOwner ? (
																		<>
																			{userDetail?.emailId && userDetail?.emailId.length > 25 && !isGroupTarget ? (
																				<Tooltip title={userDetail.emailId} arrow>
																					<span className='subtitle2'>
																						{userDetail.emailId.substring(0, 25) + '...'}
																					</span>
																				</Tooltip>
																			) : (
																				<span className='subtitle2'>{userDetail.emailId}</span>
																			)}
																			<div className='owner-tag'>
																				<span className='owner-chip'>{t('mySelfTab')}</span>
																			</div>
																		</>
																	) : (
																		item &&
																		item?.teamName &&
																		item?.isExternal && (
																			<div className='teams-chips' id={`kr-contributor-team-${item.employeeId}`}>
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
																	{/* {item && item.teamName && (
																	<div className='teams-chips'>
																		{item?.isExternal && (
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
																					? item.teamName
																					: ''
																			}
																			arrow
																		>
																			<Chip
																				className='chip'
																				style={{
																					backgroundColor: getRandomBackgroundColor(item?.backGroundColorCode),
																					color: getRandomColor(item?.colorCode),
																				}}
																				label={item.teamName}
																			/>
																		</Tooltip>
																	</div>
																)} */}
																</div>
															</div>
														</li>
														{isGroupTarget ? null : (
															<li className='w-[33%]'>
																{/* added assign target input field start here*/}
																<div className='manage-contributor-metric-field'>
																	<div className='kr-metrics-fileds kr-metrics-full-width'>
																		<div className='kr-metrics-fileds-inner'>
																			<div className='flex'>
																				<div
																					className={cn(
																						'current-value helperText-bottom',
																						item.startErrorText && 'error'
																					)}
																				>
																					<div className='w-full'>
																						<span className='inline-flex items-center mr-2'>
																							{getMetricCurrencyIcon(item)}
																						</span>
																						<input
																							className='w-full border-0 border-b border-okr-input-field/50 py-1 text-okr-base outline-none focus:border-okr-primary'
																							id='current-value'
																							placeholder='0'
																							value={item.startValue}
																							maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
																							onChange={(event: any) => {
																								updateValue('startValue', event.target.value, itemIndex);
																							}}
																							disabled={isLocked || item.isActive === false ? true : false}
																						/>
																					</div>
																					{item.startErrorText && (
																						<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>
																							<ErrorIcon /> {item.startErrorText}
																						</p>
																					)}
																				</div>
																				<span className='matrics-field-seprator'>{'/'}</span>
																				<div
																					className={cn(
																						'target-value helperText-bottom',
																						item.targetErrorText && 'error'
																					)}
																				>
																					<div className='w-full'>
																						<span className='inline-flex items-center mr-2'>
																							{getMetricCurrencyIcon(item)}
																						</span>
																						<input
																							className='w-full border-0 border-b border-okr-input-field/50 py-1 text-okr-base outline-none focus:border-okr-primary'
																							id='target-value'
																							placeholder='0'
																							value={item.targetValue}
																							onChange={(event: any) => {
																								updateValue('targetValue', event.target.value, itemIndex);
																							}}
																							disabled={isLocked || item.isActive === false ? true : false}
																						/>
																					</div>
																					{item.targetErrorText && (
																						<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>
																							<ErrorIcon /> {item.targetErrorText}
																						</p>
																					)}
																				</div>
																			</div>
																		</div>
																	</div>
																</div>
																{/* added assign target input field start here*/}
																{/* <Tooltip
															title={
																!getLocalStorageItem('showCallouts') || anchorElCallouts === null
																	? t('metricNotChangeMessage')
																	: ''
															}
															arrow
														>
															<p>{getMetricCurrencyIcon(item)}</p>
														</Tooltip> */}
															</li>
														)}
														<li className='w-[20%]'>
															<div className='date'>
																<p>{getMonthDate(item?.dueDate || objectiveEndDate)}</p>
																<h6>
																	{props.goalDetail && props.goalDetail?.okr?.goalTypeId
																		? props.goalDetail.okr.dueCycle
																		: props.userSelectedCycle?.symbol + ', ' + props.userSelectedCycle?.year}
																</h6>
															</div>
															{!isLocked && !item.isKrOwner && (
																<OKRButton
																	className='delete-btn'
																	id={`kr-contributor-delete-${item.employeeId}`}
																	disabled={false}
																	icon={<DeleteIcon />}
																	handleClick={(event: any) =>
																		onDeleteContributor(event, item, 'Delete', isGroupTarget)
																	}
																	title={
																		!getLocalStorageItem('showCallouts') || anchorElCallouts === null ? t('delete') : ''
																	}
																/>
															)}
														</li>

														{/* <li className='user-col4'>
														<div className='btn-wrap'>
															<OKRButton
																className='edit-btn'
																id={`kr-contributor-edit-${item.employeeId}`}
																disabled={false}
																icon={<EditIcon />}
																handleClick={(event: any) => onEditContributor(event, item, 'Edit')}
																title={
																	!getLocalStorageItem('showCallouts') || anchorElCallouts === null
																		? t('editLabel')
																		: ''
																}
															/>
															<OKRButton
																className='delete-btn'
																id={`kr-contributor-delete-${item.employeeId}`}
																disabled={false}
																icon={<DeleteIcon />}
																handleClick={(event: any) => onDeleteContributor(event, item, 'Delete')}
																title={
																	!getLocalStorageItem('showCallouts') || anchorElCallouts === null ? t('delete') : ''
																}
															/>
														</div>
													</li> */}
													</ul>
												</div>
											</div>
										))
									) : (
										<></>
									)}
								</div>
							</div>
						) : (
							<></>
						)}
					</div>
				</div>
			</div>
			{groupTargetChangeProps && groupTargetChangeProps?.open && (
				<AlertDialog
					module='myGoal'
					message={groupTargetChangeProps?.message || t('groupTargetChangeMessage')}
					handleCloseModal={handleCloseGroupTargetModal}
					modalOpen={groupTargetChangeProps?.open || false}
				/>
			)}
		</>
	);
};
