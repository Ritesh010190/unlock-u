import React, { Fragment, useEffect, useState } from 'react';
import { Box, Typography, Button, Tooltip, Link } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { SoListing } from './SOListing';
import { AddIconSvg, DeleteIcon, EditIcon } from '../../config/svg/CommonSvg';
import { MainDrawer } from '../Admin/CommonComponent/MainDrawer';
import '../../styles/pages/strategic-objective/strategic-objective.scss';
import { SoCreate } from './SOCreate';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { MissionIcon, VisionIcon } from '../../config/svg/MyGoalSvg';
import AlertDialog from '../Common/Dialog';
import {
	getAllPerspective,
	getAllSoOkrList,
	searchObjectiveForSO,
	landingMissionVision,
	getAllSoTimeFrame,
} from '../../action/strategicObjective';
import { useDispatch, useSelector } from 'react-redux';
import { Enums } from '../../config/enums';
import { formatFeedbackDate, getMonthDateYear, getUserDetails } from '../../config/utils';
import { getLocalStorageItem } from '../../services/StorageService';
import { TimeFrameDropdown } from './TimeFrameDropdown';
import LinearLoader from '../Common/Loader';

export const StrategicObjectives: React.FC<any> = (props: any) => {
	const { handleBackButtonOnClick } = props;
	const { t } = useTranslation();
	const dispatch = useDispatch();
	const { okrMasterData } = useSelector((state: any) => state?.okrReducer);

	const startDateValue = new Date();
	const userDetail: any = getUserDetails();
	const cycleId = getLocalStorageItem('cycleId') && parseInt(getLocalStorageItem('cycleId') || '0');
	const cycleDetail = getLocalStorageItem('cycleDetail') && JSON.parse(getLocalStorageItem('cycleDetail') || '');
	const currentCycleYear = getLocalStorageItem('year') || null;
	const cycleDuration = getLocalStorageItem('cycleDuration') || null;
	const [loader, setLoader] = useState<any>(false);

	startDateValue.setMonth(startDateValue.getMonth() - 60);
	const maxDateValue = new Date();
	maxDateValue.setMonth(maxDateValue.getMonth() + 240);
	const staticFormDetails = {
		timeFrameStartDate: '',
		timeFrameEndDate: '',
		strategicObjectiveName: '',
	};

	const [perspectiveList, setPerspectiveList] = useState<any>(null);
	const [showDrawerLoader, setShowDrawerLoader] = useState<boolean>(false);
	const [soDetailsDrawer, setSODetailsDrawer] = useState<any>({ open: false, type: '' });
	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [soAttributeDetails, setSOAttributeDetails] = useState<any>({ ...staticFormDetails });
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });
	const [objectiveListMyTab, setObjectiveListMyTab] = useState<any>(null);
	const [objectiveListPeopleTab, setObjectiveListPeopleTab] = useState<any>(null);

	const [soObjCreateTabSelected, setSoObjCreateTabSelected] = useState<Number>(0);
	const [searchSoTabSelected, setSearchSoTabSelected] = React.useState<Number>(0);
	const [missionVisionDetails, setMissionVisionDetails] = useState<any>(null);
	const [soOkrTimeframeList, setSoOkrTimeFrameList] = useState<any>(null);
	const [selectedTimeFrame, setSelectedTimeFrame] = useState<any>(null);
	const [soList, setSoList] = useState<any>(null);

	useEffect(() => {
		getSoTimeFrameList();
		getLandingMissionVisionList();
	}, []);
	useEffect(() => {
		if (selectedTimeFrame) {
			getSoOkrList();
		}
	}, [selectedTimeFrame]);
	useEffect(() => {
		if (soObjCreateTabSelected === 1) {
			setShowDrawerLoader(true);
			const requestPayload = {
				employeeId: userDetail?.employeeId || 0,
				soStartDate: soAttributeDetails.timeFrameStartDate
					? formatFeedbackDate(soAttributeDetails.timeFrameStartDate)
					: '',
				soEndDate: soAttributeDetails.timeFrameEndDate ? formatFeedbackDate(soAttributeDetails.timeFrameEndDate) : '',
				cycleId: cycleId || 0,
			};
			getObjectiveList(requestPayload, 'MyTab');
		}
	}, [soObjCreateTabSelected]);
	const checkAttributesValidation = (type?: string | null) => {
		if (
			soAttributeDetails.timeFrameStartDate &&
			soAttributeDetails.timeFrameEndDate &&
			soAttributeDetails.strategicObjectiveName &&
			soAttributeDetails.strategicObjectiveName.trim()
		) {
			if (
				perspectiveList &&
				perspectiveList.length &&
				perspectiveList.find((item: any) => item?.perspectiveNameValue)
			) {
				return false;
			} else {
				return true;
			}
		} else {
			return true;
		}
	};
	const getLandingMissionVisionList = async () => {
		try {
			const response: any = await dispatch(landingMissionVision());
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response.data || {};
				setMissionVisionDetails(entity);
			} else {
				setMissionVisionDetails([]);
			}
		} catch (error) {
			console.error(error);
		}
	};
	const getAllPerspectiveList = async () => {
		try {
			const response: any = await dispatch(getAllPerspective());
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entity } = response.data;
				const { records } = entity || {};
				const list = records && records.length ? [...records] : [];
				setPerspectiveList(list);
			} else {
				setPerspectiveList([]);
			}
			setShowDrawerLoader(false);
		} catch (error) {
			console.error(error);
		}
	};
	const getObjectiveList = async (requestPayload: any, selectedTabName: string) => {
		try {
			const response: any = await dispatch(searchObjectiveForSO(requestPayload));
			if (response && response?.data && response?.status === Enums.STATUS_SUCCESS) {
				const { entityList } = response.data;
				const updatedEntityList =
					entityList && entityList.length
						? entityList.map((item: any) => ({
								...item,
								customDetails: { cycleId: requestPayload?.cycleId || 0, employeeId: requestPayload?.employeeId || 0 },
						  }))
						: [];
				if (selectedTabName === 'MyTab') {
					if (objectiveListMyTab && objectiveListMyTab.length) {
						const updatedObjList = removeDuplicateObjective(objectiveListMyTab, updatedEntityList);
						setObjectiveListMyTab([...updatedObjList]);
					} else {
						updatedEntityList && updatedEntityList.length
							? setObjectiveListMyTab([...updatedEntityList])
							: setObjectiveListMyTab([]);
					}
				} else {
					if (objectiveListPeopleTab && objectiveListPeopleTab.length) {
						const updatedObjList = removeDuplicateObjective(objectiveListPeopleTab, updatedEntityList);
						setObjectiveListPeopleTab([...updatedObjList]);
					} else {
						updatedEntityList && updatedEntityList.length
							? setObjectiveListPeopleTab([...updatedEntityList])
							: setObjectiveListPeopleTab([]);
					}
				}
			} else {
				//
			}
			setShowDrawerLoader(false);
		} catch (error) {
			console.error(error);
		}
	};
	const removeDuplicateObjective = (currentList: any, newList: any) => {
		const key = 'goalObjectiveId';
		const combineList = [...newList, ...currentList];
		let arrayUniqueByKey: any = new Map(combineList.map((item: any) => [item[key], item])).values();
		arrayUniqueByKey = [...arrayUniqueByKey];

		return [...arrayUniqueByKey];
	};
	const getObjectiveListForPeopleSearch = (selectedCycleDetail: any, tabName: string, selectedEmployeeId: any) => {
		try {
			setShowDrawerLoader(true);
			const requestPayload = {
				employeeId: selectedEmployeeId || 0,
				soStartDate: soAttributeDetails.timeFrameStartDate
					? formatFeedbackDate(soAttributeDetails.timeFrameStartDate)
					: '',
				soEndDate: soAttributeDetails.timeFrameEndDate ? formatFeedbackDate(soAttributeDetails.timeFrameEndDate) : '',
				cycleId: selectedCycleDetail?.organisationCycleId || cycleId || 0,
			};
			getObjectiveList(requestPayload, tabName);
		} catch (error) {
			console.error(error);
		}
	};
	const getObjectiveListBasedOnCycleChange = (selectedCycleDetail: any, tabName: string) => {
		try {
			console.log('getObjectiveListBasedOnCycleChange ===> ', tabName);
			setShowDrawerLoader(true);
			const requestPayload = {
				employeeId: userDetail?.employeeId || 0,
				soStartDate: soAttributeDetails.timeFrameStartDate
					? formatFeedbackDate(soAttributeDetails.timeFrameStartDate)
					: '',
				soEndDate: soAttributeDetails.timeFrameEndDate ? formatFeedbackDate(soAttributeDetails.timeFrameEndDate) : '',
				cycleId: selectedCycleDetail?.organisationCycleId || cycleId || 0,
			};
			// if (objectiveListMyTab && objectiveListMyTab.length && tabName === 'MyTab') {
			// Already have list
			// } else {
			getObjectiveList(requestPayload, tabName);
			// }
		} catch (error) {
			console.error(error);
		}
	};
	const handleDrawerOpen = (event: any) => {
		setShowDrawerLoader(true);
		getAllPerspectiveList();
		setSODetailsDrawer({ open: true, type: 'Add' });
	};
	const handleDrawerClose = (event: any, actionType: string) => {
		console.log('handleDrawerClose ===> ', actionType);
		event.preventDefault();
		event.stopPropagation();
		if (actionType === 'save') {
			handleSaveClick();
		} else if (actionType === 'draft') {
			handleDraftClick();
		} else if (actionType === 'close' || actionType === 'cancel') {
			handleCancelClick();
		}
	};
	const handleSaveClick = () => {
		if (soDetailsDrawer.type === 'Add') {
			const nextTabValue = soObjCreateTabSelected === 0 ? 1 : soObjCreateTabSelected === 1 ? 2 : soObjCreateTabSelected;
			nextTabValue === 1 && setShowDrawerLoader(true);
			setSoObjCreateTabSelected(nextTabValue);
			setSearchSoTabSelected(0);
		} else {
			//
		}
		// setSODetailsDrawer({ open: false, type: '' });
	};
	const handleDraftClick = () => {
		// setShowDrawerLoader(true);
		setSoObjCreateTabSelected(0);
		setSearchSoTabSelected(0);
		setSODetailsDrawer({ open: false, type: '' });
	};
	const handleCancelClick = () => {
		setModalProps({ open: true, message: t('taskUnsavedChanges'), details: '' });
		// setSODetailsDrawer({ open: false, type: '' });
	};
	const handlePerformanceCloseModal = async (e: any, type: any) => {
		try {
			e.preventDefault();
			if (type === 1) {
				setSoObjCreateTabSelected(0);
				setSearchSoTabSelected(0);
				setSelectedDateRange(null);
				setSOAttributeDetails(staticFormDetails);
				setSODetailsDrawer({ open: false, type: '' });
				setObjectiveListMyTab(null);
				setObjectiveListPeopleTab(null);
				setModalProps({ open: false, message: '', details: '' });
			} else {
				setModalProps({ open: false, message: '', details: '' });
			}
		} catch (error) {
			console.error(error);
			setModalProps({ open: false, message: '', details: '' });
		}
	};
	const handleTimeFrameSelection = (range: any, start: any, end: any) => {
		// console.log('handleTimeFrameSelection ===> ', range, start, end);
		range && setSelectedDateRange(range);
		if (start && end) {
			setSOAttributeDetails({ ...soAttributeDetails, timeFrameStartDate: start, timeFrameEndDate: end });
		}
	};
	const handleSONameChange = (event: any) => {
		try {
			const { name, value } = event.target;
			setSOAttributeDetails({ ...soAttributeDetails, [name]: value });
		} catch (error) {
			console.error(error);
		}
	};
	const handlePerspectiveOfSOChange = (event: any, rec: any) => {
		try {
			const { checked } = event.target;
			let updatedPerspectiveList = [...perspectiveList];
			updatedPerspectiveList = [...updatedPerspectiveList].map((item: any) => {
				if (item.perspectiveTagId === rec.perspectiveTagId) {
					item.perspectiveNameValue = checked;
				}
				return item;
			});
			setPerspectiveList(updatedPerspectiveList);
		} catch (error) {
			console.error(error);
		}
	};
	const getSoOkrList = async () => {
		try {
			setLoader(true);
			const queryParams = `timeFrameId=${selectedTimeFrame ? selectedTimeFrame?.soTimeframeId : 0}&pageIndex=${
				Enums.ONE
			}&pageSize=${Enums.MAX_USER_SIZE}`;
			const response: any = await dispatch(getAllSoOkrList(queryParams));
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entityList } = response.data || {};
				setSoList(entityList && entityList.length ? entityList : []);
			} else {
				setSoList([]);
			}
			setLoader(false);
		} catch (error) {
			console.error(error);
			setLoader(false);
		}
	};
	const getSoTimeFrameList = async () => {
		try {
			const response: any = await dispatch(getAllSoTimeFrame());
			if (response && response?.data && response?.data?.status === Enums.STATUS_SUCCESS) {
				const { entityList } = response?.data || {};
				if (entityList) {
					setSoOkrTimeFrameList(entityList);
					const currentTimeFrame =
						entityList && entityList.length > 0 ? entityList.find((item: any) => item.isCurrentFrame) : {};
					setSelectedTimeFrame(currentTimeFrame);
				} else {
					setSoOkrTimeFrameList([]);
					setSelectedTimeFrame({});
				}
			} else {
				setSoOkrTimeFrameList([]);
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleTimeFrameChange = (timeFrame: any) => {
		setSelectedTimeFrame(timeFrame);
	};
	//console.log('ss', selectedTimeFrame && selectedTimeFrame.soTimeframeId);
	// console.log('soAttributeDetails ===>', soAttributeDetails, checkAttributesValidation('save'));
	// console.log('StrategicObjectives ===> ', objectiveListMyTab);

	return (
		<>
			{loader && (
				<Box className='loader-wrap'>
					<LinearLoader data={true} />
				</Box>
			)}
			<Box className='strategic-obj-wrap'>
				<Box className='back-to-main pad-container'>
					<Typography variant='body2'>
						<Link id='back-btn' onClick={handleBackButtonOnClick}>
							<BackArrow /> {t('back')}
						</Link>
						{t('watchingOrgStrategicObj')}
					</Typography>
				</Box>
				<Box className='so-mv-area pad-container'>
					{missionVisionDetails && (
						<>
							<Box className='so-mv-tile'>
								<Box className='so-mv-tile-head'>
									<Box className='so-mv-icon'>
										<MissionIcon />
									</Box>
									<Typography>{t('missionLabel')}</Typography>
								</Box>
								<Box className='so-mv-tile-content'>
									<Typography>{missionVisionDetails?.missionDescription}</Typography>
								</Box>
							</Box>
							<Box className='so-mv-tile'>
								<Box className='so-mv-tile-head'>
									<Box className='so-mv-icon'>
										<VisionIcon />
									</Box>
									<Typography>{t('visionLabel')}</Typography>
								</Box>
								<Box className='so-mv-tile-content'>
									<Typography>{missionVisionDetails?.visionDescription}</Typography>
								</Box>
							</Box>
						</>
					)}
				</Box>
				<Box className='so-obj-list-head okr-listing-head pad-container'>
					<Box className='okr-listing-head-left'>
						<Typography className='sort-obj-title' variant='h2'>
							{t('strategicObjLabel')}{' '}
							{selectedTimeFrame && (
								<>
									({getMonthDateYear(selectedTimeFrame?.startDate)} - {getMonthDateYear(selectedTimeFrame?.endDate)})
								</>
							)}
						</Typography>
						{soOkrTimeframeList && soOkrTimeframeList.length > 0 ? (
							<TimeFrameDropdown
								{...props}
								subPanel={true}
								soOkrTimeframeList={soOkrTimeframeList}
								setSelectedTimeFrame={setSelectedTimeFrame}
								handleTimeFrameChange={handleTimeFrameChange}
							/>
						) : (
							<></>
						)}
					</Box>
					<Box className='okr-listing-head-right'>
						<Tooltip title={`${t('createStrategicObjLabel')}`} arrow>
							<Button className={'add-btn'} id='so-create-okr-btn' onClick={handleDrawerOpen}>
								<AddIconSvg />
							</Button>
						</Tooltip>
					</Box>
				</Box>
				<Box className='so-obj-listing pad-container'>
					{soList && soList.length ? (
						<SoListing />
					) : soList && soList.length === 0 ? (
						<>
							<SoListing />
						</>
					) : (
						<>Loading</>
					)}
				</Box>
				{soDetailsDrawer && soDetailsDrawer.open ? (
					<MainDrawer
						open={soDetailsDrawer?.open || false}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={t('strategicObjLabel')}
						loader={showDrawerLoader}
						children={
							<Box className='drawer-inner-content'>
								<SoCreate
									soDetailsDrawer={soDetailsDrawer}
									startDateValue={startDateValue}
									maxDateValue={maxDateValue}
									selectedDateRange={selectedDateRange}
									setSelectedDateRange={setSelectedDateRange}
									soAttributeDetails={soAttributeDetails}
									handleTimeFrameSelection={handleTimeFrameSelection}
									handleSONameChange={handleSONameChange}
									handlePerspectiveOfSOChange={handlePerspectiveOfSOChange}
									perspectiveList={perspectiveList}
									checkAttributesValidation={checkAttributesValidation}
									soObjCreateTabSelected={soObjCreateTabSelected}
									setSoObjCreateTabSelected={setSoObjCreateTabSelected}
									searchSoTabSelected={searchSoTabSelected}
									setSearchSoTabSelected={setSearchSoTabSelected}
									cycleId={cycleId}
									cycleDetail={cycleDetail}
									currentCycleYear={currentCycleYear}
									cycleDuration={cycleDuration}
									getObjectiveListBasedOnCycleChange={getObjectiveListBasedOnCycleChange}
									objectiveListMyTab={objectiveListMyTab}
									setObjectiveListMyTab={setObjectiveListMyTab}
									objectiveListPeopleTab={objectiveListPeopleTab}
									setObjectiveListPeopleTab={setObjectiveListPeopleTab}
									okrMasterData={okrMasterData}
									getObjectiveListForPeopleSearch={getObjectiveListForPeopleSearch}
								/>
							</Box>
						}
						rightCloseBtn={false}
						isSaveButtonVisible={true}
						isSaveButtonDisabled={checkAttributesValidation('save')}
						saveButtonText={soObjCreateTabSelected !== 2 && soDetailsDrawer?.type === 'Add' ? 'Next' : 'Submit SO'}
						isSaveDraft={soDetailsDrawer?.type === 'Add'}
						isDraftButtonDisabled={checkAttributesValidation('draft')}
						draftButtonText={'Save as Draft'}
						isShowSeparator={true}
						separatorContent={'or'}
						handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
						handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
						handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
						handleDraftButtonClick={(event: any) => handleDrawerClose(event, 'draft')}
					/>
				) : (
					<></>
				)}
				{modalProps && modalProps.open && (
					<AlertDialog
						module='PerformanceReviewList'
						isCancel={false}
						message={modalProps?.message || ''}
						handleCloseModal={handlePerformanceCloseModal}
						modalOpen={modalProps.open}
					/>
				)}
			</Box>
		</>
	);
};
