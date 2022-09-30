import React, { useState, useEffect } from 'react';
import { Avatar, Box, Checkbox, Chip, Collapse, Slider, Tooltip, Typography } from '@material-ui/core';
import { SearchField } from '../../Common/SearchField';
import { CycleDropdownQuickLinks } from '../../Common/CycleDropdownQuickLinks';
import { OKRButton } from '../../Common/OKRButton';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../config/svg/formElementIcons';
import { getRandomBackgroundColor, getRandomColor, getUserDetails } from '../../../config/utils';
import NofoundImg from '../../../images/no-found-conversation.svg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import { EditIcon } from '../../../config/svg/CommonSvgIcon';
import GlobalSearch from '../../Common/GlobalSearch';
import { getUserName } from '../../../config/utils';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';
import { OkrProgressBar } from '../../OkrAction/OkrProgressBar';

export const PeopleSearch: React.FC<any> = (props) => {
	
	const { t, okrKrSelectionData, setOkrKrSelectionData } = props;
	const [expandedKrList, setExpandedKrList] = useState<number[]>([]);
	const handleExpandKeyResult = (e: any, okr: any) => {
		let list = Object.assign([], expandedKrList);
		const elementIndex = list.indexOf(okr.goalObjectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(okr.goalObjectiveId);
		}
		setExpandedKrList(list);
	};
	const [showLoadMore, setShowLoadMore] = useState(false);
	const [pageIndex, setPageIndex] = useState(1);
	const [searchText, setSearchText] = useState('');
	const [isCurrentCycleImport, setIsCurrentCycleImport] = useState<string>('');
	const [isPreviousCycleImport, setIsPreviousCycleImport] = useState<any[]>([]);
	const [pastCycles, setPastCycles] = useState<any[]>([]);
	const [futureCycles, setFutureCycles] = useState<any[]>([]);
	const userDetail: any = getUserDetails();
	const [goalNatureData, setGoalNatureData] = useState<any>({});
	const [currentCycleSelection, setCurrentCycleSelection] = useState<any[]>([]);
	const [selectedCycleLabel, setSelectedCycleLabel] = useState<string>('');
	const [filteredList, setFilteredList] = useState<any[]>([]);
	const [listPending, setListPending] = useState<boolean>(true);
	const [selectedPeople, setSelectedPeople] = useState<any>({});

	useEffect(() => {
		if (props.myOkrImportDataStatus === 'success') {
			const list: any = Object.assign([], props.myOkrImportData?.records);
			if (searchText) {
				setPageIndex(props.myOkrImportData.pageIndex);
				if (
					props.myOkrImportData?.totalPages > 1 &&
					props.myOkrImportData?.totalPages > props.myOkrImportData?.pageIndex
				) {
					setShowLoadMore(true);
				} else {
					setShowLoadMore(false);
				}
				if (props.myOkrImportData?.pageIndex === 1) {
					setFilteredList(list);
				} else {
					if (props.myOkrImportData.records) {
						setFilteredList([...filteredList, ...props.myOkrImportData.records]);
					} else if (props.conversationList.entityList === null) {
						setFilteredList([]);
					}
				}
				listPending && setListPending(false);
			} else {
				setFilteredList(list);
				setListPending(false);
			}
		}
	}, [props.myOkrImportDataStatus]);

	useEffect(() => {
		let myOkrImportDropdown: any = [];
		let lastTwoPreviousYear: any = [];
		let dataFound = false;
		let past: any[] = [];
		let future: any[] = [];
		setListPending(true);
		props.teamCycleDetails?.forEach((cycleData: any) => {
			let yearCycleData = { ...cycleData, quarterDetails: [] };
			cycleData.quarterDetails?.forEach((cycleOkrData: any) => {
				if (cycleOkrData.isCurrentQuarter === true) {
					lastTwoPreviousYear = myOkrImportDropdown.slice(-2);
					dataFound = true;
					setIsCurrentCycleImport(cycleOkrData.organisationCycleId);
					past.push({ ...yearCycleData });
					yearCycleData.quarterDetails = [];
				}
				yearCycleData.quarterDetails.push(cycleOkrData);
				!dataFound && myOkrImportDropdown.push(cycleOkrData.organisationCycleId);
			});
			if (!dataFound) {
				past.push(yearCycleData);
			} else {
				future.push(yearCycleData);
			}
		});
		setFutureCycles(future);
		setPastCycles(past);
		setIsPreviousCycleImport(lastTwoPreviousYear);
		fetchMyOkrData(lastTwoPreviousYear, '', 10, 1);
		let natureD: any = {};
		props.okrMasterData?.okrNature.forEach((item: any, index: number) => {
			natureD[item.okrNatureId] = item.name;
		});
		setGoalNatureData(natureD);
	}, [selectedPeople.employeeId]);

	const fetchMyOkrData = (cycleId: any[], searchString: string, pageSize: number, pageIdx: number) => {
		const payload: any = {
			employeeId: selectedPeople.employeeId,
			cycleId: cycleId,
			search: searchString,
			pageSize: pageSize,
			pageIndex: pageIdx,
		};
		if (!searchString) {
			setOkrKrSelectionData([]);
			setCurrentCycleSelection(cycleId);
		}
		props.postMyOkrImport(payload);
		setSearchText(searchString);
		setPageIndex(pageIdx);
	};

	const handleCycleClick = (type: number, cycleId = 0, cycleLabel: string) => {
		if (type === 2) {
			setListPending(true);
			fetchMyOkrData([isCurrentCycleImport], '', 10, 1);
		} else if (type === 1) {
			setListPending(true);
			fetchMyOkrData(isPreviousCycleImport, '', 10, 1);
		} else if (type === 3) {
			setListPending(true);
			fetchMyOkrData([cycleId], '', 10, 1);
		}
		setSelectedCycleLabel(cycleLabel);
	};

	const performSearch = (searchString: string, currentCycleS: any) => {
		if (!searchText || !searchString) {
			setListPending(true);
		}
		fetchMyOkrData(!searchString ? currentCycleS : [], searchString, 10, 1);
		setShowLoadMore(true);
	};
	const parentSelected = (item: any, e: any) => {
		const okrKey = item.goalObjectiveId;
		let isChecked: boolean = e.target.checked;
		let okrKrSelectionL: any[] = Object.assign({}, okrKrSelectionData);
		if (isChecked === true) {
			okrKrSelectionL[okrKey] = {
				okrName: item.objectiveName,
				krList: {},
			};
			item.importKrResponses.forEach((child: any) => {
				okrKrSelectionL[okrKey].krList[child.goalkeyId] = child.keyDescription;
			});
		} else {
			if (okrKrSelectionL[okrKey] !== undefined) {
				delete okrKrSelectionL[okrKey];
			}
		}
		setOkrKrSelectionData(okrKrSelectionL);
	};

	const childSelected = (krData: any, okrData: any, e: any) => {
		const krKey = krData.goalkeyId;
		const okrKey = okrData.goalObjectiveId;
		let isChecked: boolean = e.target.checked;
		let okrKrSelectionL: any[] = Object.assign({}, okrKrSelectionData);
		if (isChecked === true) {
			if (okrKrSelectionL[okrKey] === undefined) {
				okrKrSelectionL[okrKey] = {
					okrName: okrData.objectiveName,
					krList: {},
				};
			}
			okrKrSelectionL[okrKey].krList[krKey] = krData.keyDescription;
		} else {
			if (okrKrSelectionL[okrKey] && okrKrSelectionL[okrKey].krList[krKey]) {
				delete okrKrSelectionL[okrKey].krList[krKey];
				if (Object.keys(okrKrSelectionL[okrKey].krList).length === 0) {
					delete okrKrSelectionL[okrKey];
				}
			}
		}
		setOkrKrSelectionData(okrKrSelectionL);
	};
	

	const onSelectedUser = (selectedUser: any) => {
		setSelectedPeople(selectedUser[0]);
	};
	const handlePeopleEdit = () => {
		setSelectedPeople({});
	};
	console.log('dddd', selectedPeople.employeeId);
	return (
		<Box className='drawer-form-fields'>
			{Object.keys(selectedPeople).length > 0 ? (
				<Box className='drawer-input-field import-src-people'>
					<Box className='searched-people'>
						<Box className='user-info'>
							<Box className='user-img'>
								{selectedPeople && selectedPeople?.imagePath ? (
									<Avatar
										className='avatar-default'
										alt={`${selectedPeople?.firstName} ${selectedPeople?.lastName}`}
										src={selectedPeople?.imagePath}
									/>
								) : (
									<Avatar className='avatar-default'>
										{getUserName({
											firstName: selectedPeople?.firstName,
											lastName: selectedPeople?.lastName,
											fullName: selectedPeople?.fullname,
										})}
									</Avatar>
								)}
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>
									{selectedPeople?.firstName} {selectedPeople?.lastName}
								</Typography>
								<Typography variant='subtitle2'>{selectedPeople?.designation}</Typography>
							</Box>
						</Box>
						<OKRButton
							handleClick={handlePeopleEdit}
							className='editIcon'
							icon={<EditIcon />}
							title={t('editLabel')}
							tooltipPlacement={'top'}
						/>
					</Box>
				</Box>
			) : (
				<Box className='drawer-input-field '>
					<GlobalSearch
						{...props}
						module={'myGoal'}
						customClass={'user-quick-search-type2'}
						placeHolderText={t('srcUser')}
						customId={'import-user-src'}
						fetchCycleUsers={true}
						onSelectedUser={onSelectedUser}
					/>
				</Box>
			)}

			{Object.keys(selectedPeople).length > 0 ? (
				<>
					<Box className='drawer-input-field'>
				<Box className='src-okr-head'>
					<SearchField {...props} currentCycleSelection={currentCycleSelection} performSearch={performSearch} />
					<CycleDropdownQuickLinks
						{...props}
						futureCyclesList={futureCycles}
						pastCyclesList={pastCycles}
						handleCycleClick={handleCycleClick}
						selectedCycleLabel={selectedCycleLabel}
						searchText={searchText}
					/>
				</Box>
			</Box>
			<Box className='drawer-input-field'>
				{!listPending ? (
					filteredList.length > 0 ? (
						filteredList.map((myCycleData: any) => (
							<Box className='department-content'>
								<Box className='department-title'>
									<Typography variant='h6'>
										<Typography component={'span'}>{myCycleData.dueCycle}</Typography>
									</Typography>
								</Box>
								{myCycleData.importOkrResponses.map((myOkrData: any) => (
									<Box className={`import-okr-list import-myokr-list ${expandedKrList ? 'expanded-okr' : ''}`}>
										<Box className='okr-status-info'>
											{myOkrData.isDraft && <Chip className='draft-chip' label={t('draft')} />}
											<Box className='okr-nature-type-tag'>
												<Typography variant='subtitle2' className='operational'>
													{goalNatureData[myOkrData.goalNatureId]}
												</Typography>
											</Box>
										</Box>
										<Box className='import-obj-row'>
											<Box className='import-obj-col'>
												<Box className='import-obj-title'>
													<Checkbox
														checkedIcon={<CheckedIcon />}
														aria-label='OKR Checkbox'
														indeterminateIcon={<UnCheckedIcon />}
														icon={<BorderCheckboxIcon />}
														onChange={(e) => {
															parentSelected(myOkrData, e);
														}}
														checked={okrKrSelectionData[myOkrData.goalObjectiveId] !== undefined ? true : false}
														indeterminate={
															okrKrSelectionData &&
															okrKrSelectionData[myOkrData.goalObjectiveId] &&
															okrKrSelectionData[myOkrData.goalObjectiveId].krList?.length !== 0 &&
															Object.keys(okrKrSelectionData[myOkrData.goalObjectiveId].krList).length !==
																myOkrData.importKrResponses.length
																? true
																: false
														}
													/>
													<Typography variant='h4'>{myOkrData.objectiveName}</Typography>
												</Box>
												<Box className='import-okr-actions'>
													<OKRButton
														className={`btn-blue-chip ${
															expandedKrList.indexOf(myOkrData.goalObjectiveId) !== -1 ? 'expand' : 'collapse'
														}`}
														icon={<RightArrowIcon />}
														text={`${myOkrData.importKrResponses.length} Key Results`}
														handleClick={(e) => handleExpandKeyResult(e, myOkrData)}
													/>
													{myOkrData.teamName && (
														<Box className='teams-info-chip'>
															<Tooltip title={myOkrData.teamName} arrow>
																<Chip
																	className='team-avatar-smaller'
																	style={{
																		backgroundColor: getRandomBackgroundColor(myOkrData?.backGroundColorCode),
																		color: getRandomColor(myOkrData?.colorCode),
																	}}
																	label={myOkrData.teamName}
																/>
															</Tooltip>
														</Box>
													)}
												</Box>
											</Box>
											<Box className='import-obj-progress-col'>
												<Box className='import-progress '>
													<OkrProgressBar
														{...props}
														parentOkr={[]}
														okr={myOkrData}
														type={'okr'}
														t={t}
														showArchiveList={false}
														updateProgress={() => {}}
														showEditLoader={false}
														currentUser={{}}
														okrMasterData={props.okrMasterData}
														isScoreLocked={true}
														enqueueSnackbar={() => {}}
													/>
												</Box>
											</Box>
										</Box>

										<Collapse
											className='department-kr-collapsible-content'
											in={expandedKrList.indexOf(myOkrData.goalObjectiveId) !== -1}
											timeout='auto'
											unmountOnExit
										>
											{myOkrData.importKrResponses.map((myKrData: any) => (
												<Box className='import-kr-list'>
													<Checkbox
														checkedIcon={<CheckedIcon />}
														aria-label='KR Checkbox'
														icon={<BorderCheckboxIcon />}
														onChange={(e) => {
															childSelected(myKrData, myOkrData, e);
														}}
														checked={
															okrKrSelectionData[myOkrData.goalObjectiveId] &&
															okrKrSelectionData[myOkrData.goalObjectiveId].krList &&
															okrKrSelectionData[myOkrData.goalObjectiveId].krList[myKrData.goalkeyId] !== undefined
																? true
																: false
														}
													/>
													<Box className='import-kr-content'>
														<Box className='import-kr-row'>
															<Box className='import-kr-col'>
																<Typography>{myKrData.keyDescription}</Typography>
																<Box className='import-kr-actions'>
																	<OKRButton
																		title={t('weightHover')}
																		className='btn-oval-shape'
																		text={`${myKrData.krWeight}x`}
																		buttonType={'disableButtonTooltip'}
																		wrapClassName='btn-weight'
																		disabled={true}
																	/>
																	{myKrData.teamName && (
																		<Box className='teams-info-chip'>
																			<Tooltip title={myKrData.teamName} arrow>
																				<Chip
																					className='team-avatar-smaller'
																					style={{
																						backgroundColor: getRandomBackgroundColor(myKrData?.backGroundColorCode),
																						color: getRandomColor(myKrData?.colorCode),
																					}}
																					label={myKrData.teamName}
																				/>
																			</Tooltip>
																		</Box>
																	)}
																</Box>
															</Box>
															<Box className='import-kr-progress-col'>
																<Box className='import-progress import-kr-progress'>
																	<OkrProgressBar
																		{...props}
																		parentOkr={myOkrData}
																		okr={myKrData}
																		type={'kr'}
																		t={t}
																		updateProgress={() => {}}
																		showEditLoader={false}
																		currentUser={{}}
																		okrMasterData={props.okrMasterData}
																		teamsOkr={false}
																		showArchiveList={false}
																		isScoreLocked={true}
																		enqueueSnackbar={() => {}}
																	/>
																</Box>
															</Box>
														</Box>
													</Box>
												</Box>
											))}
										</Collapse>
									</Box>
								))}
							</Box>
						))
					) : (
						<NoSearchRecord />
					)
				) : (
					<Box className='loading-center'>
						<Typography>{t('loading')}</Typography>
					</Box>
				)}
			</Box>
				</>
			) : (
				<Box className='search-no-record-global'>
					{/* First Load Screen*/}
					<Box className='no-record-message'>
						<Typography variant='h2' component='h2'>
							{t('peopleOkrHead')}
						</Typography>
						<Typography variant='h6' dangerouslySetInnerHTML={{ __html: t('peopleOkrDes') }}></Typography>
						<AnimatedIcon
							className=''
							width='230'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={NofoundImg}
						/>
					</Box>
				</Box>
			)}
		</Box>
	);
};
