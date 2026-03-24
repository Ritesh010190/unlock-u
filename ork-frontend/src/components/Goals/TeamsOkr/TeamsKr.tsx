import React, { Fragment, useState, useCallback, useEffect } from 'react';
import { NativeCheckbox as Checkbox, NativeCollapse as Collapse } from '../utils/NativeMui';
import { getUserName, getRandomBackgroundColor, getRandomColor, formatDate } from '../utils/goalUtils';
import { ExpandArrowIcon } from '../assets/icons/CommonSvg';
import { useClickAway } from '../hooks/useClickAway';
import AlertDialog from '../common/GoalsDialog';
import { TeamContributorDetail } from '../KeyResult/TeamContributorDetail';
import { SearchIcon } from '../assets/icons/CommonSvg';
import _ from 'lodash';
import { UserAvatarGroup } from '../common/GoalsUserAvatarGroup';
import DatePicker from '../bridges/DatePicker';
import { Enums } from '../config/enums';
import { NumbersIcon, PercentageIcon } from '../assets/icons/MyGoalSvg';
import moment from 'moment';
import { NoSearchRecord } from '../common/GoalsNoSearchRecord';
import { BorderCheckboxIcon, CheckedIcon } from '../assets/icons/formElementIcons';

export const TeamsKr: React.FC<any> = (props) => {
	const {
		treeNodesData,
		open,
		teamsLoading,
		t,
		setOpen,
		keyAttribute,
		selectedContributorDetails,
		okrMasterData,
		contributorDetails,
		deleteContributor,
		setSelectedValues,
		onSaveTeamContributorsDetailClick,
		completeOrgData,
		setTreeNodesData,
		getCurrencyIcon,
		selectedMetricDetail,
		selectedValues,
		keyData,
	} = props;
	const [modalProps, setModalProps] = useState<any>({
		open: false,
		data: null,
		message: '',
	});
	const [nextClicked, setNextClicked] = useState<boolean>(false);
	const [selectedTeamIds, setSelectedTeamIds] = useState<any[]>([]);
	const [isParentChecked, setIsParentChecked] = useState<boolean>(false);
	const [isParentOpen, setIsParentOpen] = useState<boolean>(true);
	const [isParentCheckboxClicked, setIsParentCheckboxClicked] = useState<boolean>(false);

	useEffect(() => {
		setSelectedTeamIds(selectedValues);
	}, [selectedValues]);

	const handleClose = () => {
		setOpen(false);
		setNextClicked(false);
		setIsParentChecked(false);
	};

	const clickAwayRef = useClickAway<HTMLDivElement>(handleClose);

	const deleteContributorFromKR = async (contributor: any, showMessage: boolean) => {
		await deleteContributor(contributor, false, showMessage);
	};

	const handleCloseModal = (e: any, action: any) => {
		if (action === 1) {
			setModalProps({
				...modalProps,
				open: false,
			});
			let showMessage = false;
			let total = modalProps.data.missingContributor.length;
			let counter = 0;
			modalProps.data.missingContributor.forEach((contributor: any) => {
				let childId = contributor.split('_')[1];
				let contributorIs = contributorDetails.filter((cont: any) => childId === cont.employeeId);
				if (contributorIs.length > 0) {
					counter++;
					if (total === counter) {
						showMessage = true;
					}
					deleteContributorFromKR(contributorIs[0], showMessage);
				}
			});
			setSelectedValues(modalProps.data.selectedT);
			handleClose();
			let selectedTeamsData: any[] = [];
			treeNodesData[0].children.forEach((child: any) => {
				if (modalProps.data.selectedT.indexOf(child.id.toString()) !== -1) {
					selectedTeamsData.push(child);
				}
			});
			onSaveTeamContributorsDetailClick(modalProps.data.event, modalProps.data.krContributorDetail, selectedTeamsData);
			setNextClicked(false);
		} else {
			setModalProps({
				...modalProps,
				data: null,
			});
		}
	};

	const onSaveContributorDetailClick = (event: any, krContributorDetail: any) => {
		let missingContributor: any[] = [];
		let selectedT: any[] = [];
		if (selectedValues.length > 0) {
			selectedValues.forEach((selectedVal: any) => {
				let exists = false;
				selectedTeamIds.forEach((existingTeam: any) => {
					if (existingTeam === selectedVal) {
						exists = true;
					}
				});
				if (!exists) {
					missingContributor.push(selectedVal);
				}
			});
		}
		selectedTeamIds.forEach((existingTeam: any) => {
			selectedT.push(existingTeam);
		});
		if (0 && missingContributor.length > 0) {
			setModalProps({
				open: true,
				message: t('deleteContributorFromTeam'),
				data: {
					missingContributor: missingContributor,
					selectedT: selectedT,
					event: event,
					krContributorDetail: krContributorDetail,
				},
			});
		} else {
			setSelectedValues(selectedT);
			handleClose();
			let selectedTeamsData: any[] = [];
			treeNodesData[0].children.forEach((child: any) => {
				if (selectedT.indexOf(child.id.toString()) !== -1) {
					selectedTeamsData.push(child);
				}
			});
			onSaveTeamContributorsDetailClick(event, krContributorDetail, selectedTeamsData);
			setNextClicked(false);
		}
	};

	const handleCancel = () => {
		setNextClicked(false);
		handleClose();
	};

	const handleBack = () => {
		setNextClicked(false);
	};

	const handleInputThrottled = (value: any) => {
		delayedQuery(value, completeOrgData, treeNodesData, selectedTeamIds);
	};

	const delayedQuery = useCallback(
		_.debounce(
			(searchString, fullTreeData, tNodeData, selectedTeams) =>
				_handleSearch(searchString, fullTreeData, tNodeData, selectedTeams),
			500
		),
		[]
	);

	const _handleSearch = (searchString: any, fullTreeData: any[], tNodeData: any[], selectedTeams: any[]) => {
		let filteredData = [];
		let objData: any[] = Object.assign([], fullTreeData);
		let treeData1 = [];
		let treeData: any = tNodeData;
		let element: any;
		if (treeData && treeData.length > 0) {
			element = Object.assign({}, treeData[0]);
		} else {
			element = Object.assign({}, fullTreeData[0]);
		}
		let childData: any[] = [];
		if (fullTreeData && fullTreeData.length > 0) {
			let hasParent = false;
			if (selectedTeams.indexOf(fullTreeData[0].id.toString()) !== -1) {
				element.expanded = true;
				element.isChecked = true;
				fullTreeData[0].expanded = true;
				fullTreeData[0].isChecked = true;
				hasParent = true;
			}
			fullTreeData[0].children.forEach((child: any, key: any) => {
				let childIndex = -1;
				if (element.children) {
					childIndex = element.children.findIndex((child1: any) => child.id === child1.id);
				}
				if (childIndex > -1) {
					childData.push(element.children[childIndex]);
					element.expanded = true;
				} else {
					childData.push(child);
				}
				if (selectedTeams.indexOf(childData[key].id.toString()) !== -1) {
					childData[key].isChecked = true;
					childData[key].hasForm = true;
				} else {
					childData[key].isChecked = false;
					childData[key].hasForm = false;
				}
			});
			if (hasParent === false) {
				element.expanded = true;
				element.isChecked = false;
			}
			element.children = childData;
			objData[0] = element;
			treeData1.push(element);
		}
		if (searchString.length >= 3) {
			let teamData = objData[0];
			let dataToAdd = Object.assign({});
			if (teamData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
				dataToAdd = teamData;
			} else if (teamData.children && teamData.children.length > 0) {
				let childToAdd: any[] = [];
				teamData.children.forEach((childData: any) => {
					if (childData.fullName.toLowerCase().indexOf(searchString.toLowerCase()) > -1) {
						childToAdd.push(childData);
					}
				});
				if (childToAdd.length > 0) {
					dataToAdd = Object.assign(dataToAdd, teamData);
					dataToAdd.expanded = true;
					dataToAdd.children = childToAdd;
				}
			}
			if (Object.keys(dataToAdd).length > 0) {
				filteredData.push(dataToAdd);
			}
			setTreeNodesData(filteredData);
		} else {
			setTreeNodesData(treeData1);
		}
	};

	const handleNext = async () => {
		handleInputThrottled('');
		setNextClicked(true);
	};

	const parentOpen = () => {
		setIsParentOpen(!isParentOpen);
	};

	const parentSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		setIsParentChecked(isChecked);
		let selectedIds: any[] = [];
		if (isChecked === true) {
			item.children.forEach((child: any) => {
				selectedIds.push(child.id);
			});
		}
		setSelectedTeamIds(selectedIds);
		setIsParentCheckboxClicked(isChecked);
	};

	const childSelected = (item: any, e: any) => {
		let isChecked: boolean = e.target.checked;
		let selectedIds: any[] = Object.assign([], selectedTeamIds);
		const index = selectedTeamIds.indexOf(item.id, 0);
		if (isChecked === true && index === -1) {
			selectedIds.push(item.id);
		} else if (isChecked === false) {
			if (index > -1) {
				selectedIds.splice(index, 1);
			}
		}
		setSelectedTeamIds(selectedIds);
		setIsParentChecked(completeOrgData[0].children.length === selectedIds.length);

		if (isChecked === false) {
			setIsParentCheckboxClicked(
				completeOrgData[0].children.length > selectedIds.length ? false : isParentCheckboxClicked
			);
		}
	};

	const checkNumber = (value: any, oldValue: any) => {
		const regexp = /^[0-9\b]+$/;
		const regexpWithDecimal = /^(\d*\.)?\d+$/;
		if (selectedMetricDetail.selectedMetric.metricId && selectedMetricDetail.selectedMetric.metricId === 2) {
			// this is for decimal
			if (value === '' || regexpWithDecimal.test(value)) {
				return parseFloat(!Boolean(value) ? 0 : value);
			} else {
				return oldValue;
			}
		} else {
			// this is for number only
			if (value === '' || regexp.test(value)) {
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
			} else if (
				treeData['targetValue'] &&
				treeData['startValue'] &&
				treeData['targetValue'] !== treeData['startValue'] &&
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
		let treeData1 = Object.assign([], treeNodesData);
		treeData1[0].children.forEach((element: any) => {
			if (element.id === nodeData.id) {
				element = nodeData;
			}
		});
		setTreeNodesData(treeData1);
	};
	const resetForm = (nodeData: any) => {
		nodeData['dueDate'] = keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate;
		nodeData['startDate'] = keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate;
		nodeData['startValue'] = keyAttribute.startValue ? keyAttribute.startValue : keyData.startValue;
		nodeData['targetValue'] = keyAttribute.targetValue ? keyAttribute.targetValue : keyData.targetValue;
		delete nodeData['invalid'];
		let treeData = Object.assign([], treeNodesData);
		setTreeNodesData(null);
		treeData[0].children.forEach((element: any) => {
			if (element.id === nodeData.id) {
				element = nodeData;
			}
		});
		setTreeNodesData(treeData);
	};

	return (
		<Fragment>
			{open ? (
				nextClicked === false ? (
					<div
						className={
							keyAttribute && !keyAttribute.goalKeyId
								? 'createdPopover'
								: 'contributor-details-popover teams-section-kr'
						}
					>
						<div ref={clickAwayRef} className='contributors contibutor-score teams-data'>
							<div className='teams-section-kr tree-view-popover contributor-details-popover'>
								<div className='search-btn'>
									<div className='search-icon'>
										<SearchIcon />
									</div>
									<input
										type='text'
										placeholder={t('searchTeamMember')}
										className='search-area'
										autoFocus={true}
										onChange={(e: any) => handleInputThrottled(e.target.value)}
									/>
								</div>
								{treeNodesData !== null && treeNodesData.length > 0 ? (
									<div>
										<div className='k-treeview teams-list matListTeams' id='custom-scroll'>
											{treeNodesData.map((item: any) => (
												<div>
													<li className='okr-list-item' id={`custom-scroll-id-${item.id}`}>
														<span className='list-item-icon'>
															{isParentOpen ? (
																<span
																	className='triggerIcon'
																	onClick={() => {
																		parentOpen();
																	}}
																>
																	<ExpandArrowIcon />
																</span>
															) : (
																<span
																	className='expand_icon triggerIcon'
																	onClick={() => {
																		parentOpen();
																	}}
																>
																	<ExpandArrowIcon />
																</span>
															)}
															<Checkbox
																edge='end'
																size='medium'
																onChange={(e) => {
																	parentSelected(item, e);
																}}
																checked={isParentChecked}
																icon={<BorderCheckboxIcon />}
																checkedIcon={<CheckedIcon />}
															/>
														</span>
														<span
															onClick={() => {
																parentOpen();
															}}
														>
															<UserInfo userInfo={item} chartProps={props} />
														</span>
													</li>
													{isParentCheckboxClicked && (
														<div className='child'>
															{' '}
															<PageFormSection
																keyAttribute={keyAttribute}
																selectedMetricDetail={selectedMetricDetail}
																data={item}
																valueChanged={valueChanged}
																resetForm={resetForm}
																getCurrencyIcon={getCurrencyIcon}
															/>
														</div>
													)}
													{item.children.map((child: any) => (
														<Collapse className='tree-child' in={isParentOpen} timeout='auto' unmountOnExit>
															<ul className='okr-list-root' component-attr='div' id={`custom-scroll-id-${child.id}`}>
																<li className='okr-list-item'>
																	<span className='list-item-icon'>
																		<Checkbox
																			icon={<BorderCheckboxIcon />}
																			checkedIcon={<CheckedIcon />}
																			edge='end'
																			size='medium'
																			checked={selectedTeamIds.indexOf(child.id) !== -1}
																			onChange={(e) => {
																				childSelected(child, e);
																			}}
																		/>
																	</span>
																	<span>
																		<UserInfo userInfo={child} chartProps={props} />
																	</span>
																</li>
															</ul>
															{selectedTeamIds.indexOf(child.id) !== -1 && !isParentCheckboxClicked && (
																<div className='child'>
																	{' '}
																	<PageFormSection
																		keyAttribute={keyAttribute}
																		selectedMetricDetail={selectedMetricDetail}
																		data={child}
																		valueChanged={valueChanged}
																		resetForm={resetForm}
																		getCurrencyIcon={getCurrencyIcon}
																	/>
																</div>
															)}
														</Collapse>
													))}
												</div>
											))}
										</div>

										<div className='teams-okr-btns'>
											<button type='button' className='cancelBtnClass btn-link' onClick={handleCancel}>
												Cancel
											</button>

											<button type='button' className='btn-primary' onClick={handleNext}>
												Next
											</button>
										</div>
									</div>
								) : teamsLoading ? (
									<div className='teams-loader'>
										<span>{t('loading')}</span>
									</div>
								) : (
									<NoSearchRecord />
								)}
							</div>
						</div>
					</div>
				) : (
					<div>
						<div className='contributor-details-popover'>
							<div ref={clickAwayRef} className='contributors contibutor-score teams-data'>
								<div className='tree-view-popover contributor-details-popover'>
									<TeamContributorDetail
										t={t}
										selectedContributorDetails={selectedContributorDetails}
										keyAttribute={keyAttribute}
										okrMasterData={okrMasterData}
										onHandleCancelClick={handleCancel}
										handleBack={handleBack}
										onSaveContributorDetailClick={onSaveContributorDetailClick}
									></TeamContributorDetail>
								</div>
								{modalProps && modalProps.open && (
									<AlertDialog
										module='organization'
										message={modalProps.message}
										handleCloseModal={handleCloseModal}
										modalOpen={modalProps.open}
									/>
								)}
							</div>
						</div>
					</div>
				)
			) : (
				<span></span>
			)}
		</Fragment>
	);
};

export const UserInfo = (props: any) => {
	let kr = props.userInfo;
	return (
		<div className='user-team-wrap'>
			<div className='user-info user-team-info'>
				<div className='user-img'>
					{kr && kr.imagePath ? (
						<img alt={`${kr.fullname}`} src={kr.imagePath} className='rounded-full' />
					) : (
						<span
							className='rounded-full'
							style={{
								backgroundColor: getRandomBackgroundColor(kr.backGroundColorCode),
								color: getRandomColor(kr.colorCode),
							}}
						>
							{getUserName({
								firstName: '',
								lastName: '',
								fullName: kr.fullName,
							})}
						</span>
					)}
				</div>
				<div className='user-info-details'>
					<h4>{kr.fullName}</h4>
					{kr.isParent && (
						<p
							className='text-okr-h6'
							style={{
								backgroundColor: getRandomBackgroundColor(kr.parentTeamBackGroundColorCode),
								color: getRandomColor(kr.parentTeamColorCode),
							}}
						>
							{kr.secondaryText}
						</p>
					)}

					{kr.isParent ? (
						<h6 className='text-okr-h6'>
							{kr.teamCount !== undefined ? <span className='secondary-text-span'>{kr.teamCount} Teams</span> : ''}
							{kr.membersCount !== undefined && kr.teamCount !== undefined ? (
								<span className='secondary-text-span'> | </span>
							) : (
								''
							)}
							{kr.membersCount !== undefined && kr.membersCount !== 0 ? (
								<span className='secondary-text-span'>{kr.membersCount} Members</span>
							) : (
								<span className='secondary-text-span'>No Member</span>
							)}
						</h6>
					) : (
						<h6 className='text-okr-h6'>
							{kr.secondaryText ? <span className='secondary-text-span'>{kr.secondaryText}</span> : ''}
						</h6>
					)}
				</div>
			</div>
		</div>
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
		<div className="pt-4 pr-[4.25em] pb-4 pl-[5em] relative bg-okr-expanded after:content-[''] after:absolute after:bg-okr-expanded after:w-full after:h-full after:top-0 after:left-[-100px] after:z-[-1]">
			<div className='display-flex' style={{ justifyContent: 'space-between' }}>
				{props.data.isParent === true ? (
					<UserAvatarGroup
						contributorDetails={props.data.children}
						avatarClassName='contributor-people-img'
						avatarGroupClassName='contributor-user-avatar'
						max={1}
					/>
				) : (
					<span className='avatar-box'></span>
				)}

				<span className='display-flex text-okr-primary text-okr-base leading-none cursor-pointer' onClick={resetForm}>
					Reset
				</span>
			</div>

			<div className='display-flex pb-[1em] text-okr-primary'>
				{props.selectedMetricDetail.selectedMetric.metricId &&
				props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
				props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
					<span className='display-flex flex-1'>Assign a Target</span>
				) : (
					<span className='display-flex flex-1'></span>
				)}
			</div>
			<div className='date-settings'>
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
			</div>
			{props.selectedMetricDetail.selectedMetric.metricId &&
			props.selectedMetricDetail.selectedMetric.metricId !== 5 &&
			props.selectedMetricDetail.selectedMetric.metricId !== 4 ? (
				<div className='kr-metrics-fileds'>
					<div className='kr-metrics-fileds-inner'>
						<div className='current-value w-full'>
							<label htmlFor='start-value'>Current</label>
							<div className='w-full'>
								<span className='input-adornment start'>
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
									type='text'
									id='start-value'
									placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
									value={props.data['startValue']}
									maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
									onChange={(e) => {
										valueChanged(e.target.value, 'startValue', 'text');
									}}
								/>
							</div>
							{props.data['invalid'] && props.data['invalid']['startValue'] && (
								<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>{props.data['invalid']['startValue']}</p>
							)}
						</div>
						<span className='matrics-field-seprator'>{'/'}</span>
						<div className='target-value w-full'>
							<label htmlFor='target-date'>Target</label>
							<div className='w-full'>
								<span className='input-adornment start'>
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
									type='text'
									id='target-date'
									placeholder={props.selectedMetricDetail.selectedMetric.metricId === 2 ? '0' : '0'}
									value={props.data['targetValue']}
									maxLength={Enums.MAX_LENGTH_CURRENT_TARGET as number}
									onChange={(e) => {
										valueChanged(e.target.value, 'targetValue', 'text');
									}}
								/>
							</div>
							{props.data['invalid'] && props.data['invalid']['targetValue'] && (
								<p className='text-red-500 text-okr-h6 flex items-center gap-1 mt-1'>{props.data['invalid']['targetValue']}</p>
							)}
						</div>
					</div>
				</div>
			) : (
				''
			)}
		</div>
	);
};
