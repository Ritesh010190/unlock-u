import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Collapse, FormControlLabel, Switch, Tab, Tabs, Tooltip, Typography } from '@material-ui/core';
import { NoSearchRecord } from '../../../CommonComponent/NoSearchRecord';
import { SearchField } from '../../../../Common/SearchField';
import { CycleDropdown } from '../../../../Common/CycleDropdown';
import { getLocalStorageItem } from '../../../../../services/StorageService';
import { OKRButton } from '../../../../Common/OKRButton';
import { RightArrowIcon } from '../../../../../config/svg/ArrowSvg';
import { useDispatch, useSelector } from 'react-redux';
import { getCycleDefaultSelection } from '../../../../../config/utils';
import { getCopyDefaultOkrList } from '../../../../../action/adminDefaultOkr';

export const CopyAdminOkr: React.FC<any> = (props) => {
	const { t } = useTranslation();
	const { setModalProps, modalProps, mainTabSelected, handleMainTabChange } = props;
	const allCycleDetails = getLocalStorageItem('cycleDetail') && JSON.parse(getLocalStorageItem('cycleDetail') || '');
	const cycleId = getLocalStorageItem('cycleId') ? parseInt(getLocalStorageItem('cycleId') || '0') : 0;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const currentCycleYear = getLocalStorageItem('year') || null;
	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	// const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [currentCycleId, setCurrentCycleId] = useState(cycleId);

	const [expandedKr, setExpandedKr] = useState<any[]>([]);
	const [okrToggle, setOkrToggle] = useState<any[]>([]);
	const [krToggle, setKrToggle] = useState<any[]>([]);

	const {
		cycleDetailsForDefaultOkr
	} = useSelector((state: any) => state.adminDefaultOkrReducer);
	useEffect(() => {
		if (
			cycleDetailsForDefaultOkr &&
			cycleDetailsForDefaultOkr.cycleDetails &&
			cycleDetailsForDefaultOkr.cycleDetails.length
		) {
			let currentQuarterDetails: any = getCycleDefaultSelection(cycleDetailsForDefaultOkr.cycleDetails, cycleId);
			if (currentQuarterDetails) {
				setSelectedCycleDetails({ ...currentQuarterDetails });
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [cycleDetailsForDefaultOkr]);
	
	const [objectiveData, setObjectiveData] = useState<any>([]);

	const dispatch = useDispatch();
	const [currentCycleSelection, setCurrentCycleSelection] = useState<any[]>([]);

	const [currentSelectedCycleYear, setCurrentSelectedCycleYear] = useState(currentCycleYear);
	const [listLoader, setListLoader] = useState<boolean>(false);

	useEffect(() => {
		if (selectedCycleDetails) {
			getPerformanceReviewList({
				cycleId: [selectedCycleDetails?.organisationCycleId],
				search: "",
				pageSize: 1,
				pageIndex: 10

			});
		}
		
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [selectedCycleDetails]);
	const getPerformanceReviewList = async (requestPayload: any) => {
		setListLoader(true);
		const response: any = await dispatch(getCopyDefaultOkrList(requestPayload));
		if (response.status === 200) {
			setListLoader(false);
			setObjectiveData(response.data.entity.records[0].defaultCopyGoalObjectiveResponses);
			
		} else {
			setListLoader(false);
		}
	};
	const handleCycleChange = (id: any, quarterData: any, year: any) => {
		setSelectedCycleDetails({
			...quarterData,
			year: year || currentSelectedCycleYear,
		});
	};
	const [searchText, setSearchText] = useState('');

	const handleExpandKr = (e: any, item: any) => {
		let list = Object.assign([], expandedKr);
		const elementIndex = list.indexOf(item.defaultGoalObjectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			list.push(item.defaultGoalObjectiveId);
		}
		setExpandedKr(list);
	};

	const handleOkrToggle = (e: any, item: any, noApi = false) => {
		let list = Object.assign([], okrToggle);
		const elementIndex = list.indexOf(item.defaultGoalObjectiveId);
		if (elementIndex !== -1) {
			if (!noApi) {
				//removeObjective(item);
				list.splice(elementIndex, 1);
			}
		} else {
			if (!noApi) {
				//addObjective(item);
			}
			list.push(item.objectiveId);
			if (expandedKr.indexOf(item.defaultGoalObjectiveId) === -1) {
				handleExpandKr(e, item);
			}
		}
		setOkrToggle(list);
	};

	const handleKrToggle = (e: any, item: any, objective: any) => {
		let list = Object.assign([], krToggle);
		const elementIndex = list.indexOf(item.defaultGoalObjectiveId);
		if (elementIndex !== -1) {
			list.splice(elementIndex, 1);
		} else {
			handleOkrToggle(e, objective, true);
			list.push(item.defaultGoalObjectiveId);
		}
		setKrToggle(list);
	};
	function a11yMainProps(index: number) {
		return {
			id: `gen-okr-tabpanel-${index}`,
			'aria-controls': `gen-okr-tabpanel-${index}`,
		};
	}
	const performSearch = (searchString: string, currentCycleS: any, clearSearch: boolean) => {
		if (!searchText || !searchString) {
			//setListPending(true);
		}
		getPerformanceReviewList({
			cycleId: [],
			search: searchString,
			pageSize: 1,
			pageIndex: 10

		});
		//setShowLoadMore(!clearSearch);
	};
	return (
		<>
			<Box className='drawer-input-field'>
				<Tabs
					className='okr-tabs drawer-tabs copy-okr-tab'
					value={mainTabSelected}
					onChange={handleMainTabChange}
					aria-label='Copy Tabs'
				>
					<Tab label={t('copyOKRs')} value={0} {...a11yMainProps(0)} />
				</Tabs>
			</Box>
			<Box className='drawer-tabs-panel default-copy-obj-drawer'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-form-fields'>
						<Box className='drawer-input-field'>
							<Box className='src-okr-head'>
								<SearchField
									{...props}
									checkSelection={()=>{}}
									clearSelection={()=>{}}
									currentCycleSelection={currentCycleSelection}
									performSearch={performSearch}
									searchText={searchText}
									setSearchText={setSearchText}
									placeholderText={t('srcObj')}
								/>

								<CycleDropdown
									allCycleDetails={allCycleDetails}
									currentCycleId={currentCycleId}
									currentSelectedCycleYear={currentSelectedCycleYear}
									cycleDuration={cycleDuration}
									handleCycleChange={handleCycleChange}
									selectedCycleDetails={selectedCycleDetails}
									currentCycleYear={currentCycleYear}
									isCurrentCycle={isCurrentCycle}
									isCycleDisable={false}
									editModee={false}
									setEditModee={() => { }}
									resToUseInCalendar={() => { }}
								/>
							</Box>
						</Box>
						<Box className='drawer-blue-bg-full'>
							{objectiveData?.map((item: any) => (
								<Box
									className={`import-okr-list import-myokr-list ${expandedKr.indexOf(item.defaultGoalObjectiveId) !== -1 ? 'expanded-okr' : ''
										}`}
								>
									<Box className='import-obj-row'>
										<Box className='import-obj-col'>
											<Box className='obj-title-section'>
												<Box className='import-obj-title'>
													<Typography variant='h4'>{item.name}</Typography>
												</Box>
												<Box className='import-okr-actions'>
													<OKRButton
														className={`btn-blue-chip ${expandedKr.indexOf(item.defaultGoalObjectiveId) !== -1 ? 'expand' : 'collapse'
															}`}
														icon={<RightArrowIcon />}
														text={`${item.defaultCopyGoalKeyResponses.length} ${t('keyResultTab')}`}
														handleClick={(e) => handleExpandKr(e, item)}
													/>
												</Box>
											</Box>
										</Box>
										<Box className='import-obj-progress-col'>
											<Box className='user-count'>
												<Typography variant='h6'># of Designations: 25</Typography>
											</Box>
											<Box className='link-toggle'>
												<Tooltip arrow title={okrToggle.indexOf(item.defaultGoalObjectiveId) !== -1 ? 'Remove' : 'Add'}>
													<FormControlLabel
														control={
															<Switch
															checked={okrToggle.indexOf(item.defaultGoalObjectiveId) !== -1}
															onChange={(e) => handleOkrToggle(e, item)}
															// disabled={toggleDisabled}
															/>
														}
														label={''}
													/>
												</Tooltip>
											</Box>
										</Box>
									</Box>

									<Collapse
										className='department-kr-collapsible-content'
										in={expandedKr.indexOf(item.defaultGoalObjectiveId) !== -1}
										timeout='auto'
										unmountOnExit
									>
										{item.defaultCopyGoalKeyResponses.map((kr: any, index: any) => (
											<Box className='import-kr-list'>
												<Box className='import-kr-content'>
													<Box className='import-kr-row'>
														<Box className='import-kr-col'>
															<Box className='kr-title-section'>
																<Typography>{kr?.name}</Typography>
															</Box>
														</Box>
														<Box className='import-kr-progress-col'>
															<Box className='link-toggle'>
																<Tooltip arrow title={krToggle.indexOf(kr.defaultGoalObjectiveId) !== -1 ? 'Remove' : 'Add'}>
																	<FormControlLabel
																		control={
																			<Switch
																				checked={krToggle.indexOf(kr.defaultGoalObjectiveId) !== -1}
																				onChange={(e) => handleKrToggle(e, kr, item)}
																			// disabled={toggleDisabled}
																			/>
																		}
																		label={''}
																	/>
																</Tooltip>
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
					</Box>
				</form>
			</Box>
		</>
	);
};
