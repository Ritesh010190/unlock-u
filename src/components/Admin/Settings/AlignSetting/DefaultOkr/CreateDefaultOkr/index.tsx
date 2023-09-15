import React, { useEffect, useState } from 'react';
import { Box, FormLabel, Link, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { BackArrow } from '../../../../../../config/svg/GlobalSvg';
import '../../../../../../styles/pages/admin/settings/default-okr/createDefaultOkr.scss';
import { CalendarIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { Enums } from '../../../../../../config/enums';
import ReactDateRangePicker from '../../../../../Common/ReactDateRangePicker';
import { AssignChip } from '../AssignChip';
import { getLocalStorageItem } from '../../../../../../services/StorageService';
import { getCycleDefaultSelection } from '../../../../../../config/utils';
import * as Moment from 'moment';
import { extendMoment } from 'moment-range';
import { MainDrawer } from '../../../../CommonComponent/MainDrawer';
import { AssignDefaultObjDrawer } from './AssignDefaultObjDrawer';
import { CreateDefaultOkrDetails } from './CreateDefaultOkrDetails';
import { DefaultKeyResultAttributes } from './DefaultKeyResultAttributes';
import AlertDialog from '../../../../../Common/Dialog';
import { DialogComponent } from '../../../../CommonComponent/DialogComponent';

export const CreateDefaultOkr: React.FC<any> = (props: any) => {
	const {
		setDefaultOkrOpen,
		setTabSelected,
		allCycleDetails,
		cycleId,
		defaultGoalKeyObject,
		defaultOkrFormDetails,
		setDefaultOkrFormDetails,
		defaultOkrDesignationDetails,
		defaultOkPerformanceRoleDetails,
		selectedCycleDetailsInTab,
	} = props;
	const moment = extendMoment(Moment);
	const { t } = useTranslation();
	// const allCycleDetails = getLocalStorageItem('cycleDetail') && JSON.parse(getLocalStorageItem('cycleDetail') || '');
	// const cycleId = getLocalStorageItem('cycleId') ? parseInt(getLocalStorageItem('cycleId') || '0') : 0;
	// const currentCycleYear = getLocalStorageItem('year') || null;

	const [selectedCycleDetails, setSelectedCycleDetails] = useState<any>(null);
	const [isCurrentCycle, setIsCurrentCycle] = useState<any>(null);
	// const [currentCycleId, setCurrentCycleId] = useState(cycleId);
	const [selectedDateRange, setSelectedDateRange] = useState<any>(null);
	// const [selectedKrCycleDetails, setSelectedKrCycleDetails] = useState<any>(null);
	const [selectedKrDateRange, setSelectedKrDateRange] = useState<any>(null);
	const [selectedDesignationOptions, setSelectedDesignationOptions] = useState<any>([]);
	const [selectedPerformanceRoleOptions, setSelectedPerformanceRoleOptions] = useState<any>([]);
	const [selectedUsersOptions, setSelectedUsersOptions] = useState<any>([]);
	const [defaultOkrFormEdited, setDefaultOkrFormEdited] = useState<any>(false);
	const [selectedRoleTab, setSelectedRoleTab] = useState<any>(0);

	const [openDefaultObjDrawer, setOpenDefaultObjDrawer] = useState<boolean>(false);
	const [openDefaultKrDrawer, setOpenDefaultKrDrawer] = useState<boolean>(false);
	const [selectedAssignTab, setSelectedAssignTab] = useState<any>(0);
	const [selectedDefaultKrTab, setSelectedDefaultKrTab] = useState<any>(0);
	const [allEmployeeChecked, setAllEmployeeChecked] = useState<boolean>(false);
	const [modalPerformanceProps, setModalPerformanceProps] = useState<any>({ open: false, message: '', details: '' });
	const [showErrorMessageModal, setShowErrorMessageModal] = useState<any>({ open: false, message: '', details: '' });
	const [modalProps, setModalProps] = useState<any>({ open: false, message: '', details: '' });

	useEffect(() => {
		if (allCycleDetails && allCycleDetails.cycleDetails && allCycleDetails.cycleDetails.length) {
			let currentQuarterDetails: any = getCycleDefaultSelection(allCycleDetails.cycleDetails, cycleId);
			if (currentQuarterDetails) {
				setSelectedCycleDetails(selectedCycleDetailsInTab ? selectedCycleDetailsInTab : { ...currentQuarterDetails });
				// setSelectedKrCycleDetails({ ...currentQuarterDetails });
				setIsCurrentCycle({ ...currentQuarterDetails });
				// setCurrentSelectedCycleYear(currentQuarterDetails?.year || currentCycleYear);
				// setCurrentCycleId(currentQuarterDetails?.organisationCycleId || currentCycleId);
				const { startDate, endDate } = currentQuarterDetails;
				setSelectedDateRange(moment().range(new Date(startDate), new Date(endDate)));
			}
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []);
	const handleBackButtonOnClick = () => {
		setDefaultOkrOpen(false);
		setTabSelected(1);
	};

	const handleDrawerOpen = () => {
		setOpenDefaultObjDrawer(true);
	};
	const handleKrDrawerOpen = () => {
		setOpenDefaultKrDrawer(true);
	};
	const handleKrDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		try {
			if (type === 'save') {
				setOpenDefaultKrDrawer(false);
			} else if (type === 'close' || type === 'cancel') {
				if (defaultOkrFormEdited) {
					// Need to show unSave popup
					setOpenDefaultKrDrawer(false);
					// setModalPerformanceProps({ open: true, message: t('taskUnsavedChanges'), details: '' });
				} else {
					setOpenDefaultKrDrawer(false);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleDrawerClose = (event: React.ChangeEvent<HTMLInputElement>, type: string) => {
		try {
			if (type === 'save') {
				// debugger;
				// console.log(selectedRoleTab); // 0 == Designation, 1 == Job Level, 2 == Users
				if (allEmployeeChecked) {
					handleUpdateAssignIds([{ defaultGoalObjectiveAssignMappingId: Enums.ZERO, assignId: Enums.ZERO }], 4);
					setDefaultOkrFormEdited(false);
					setOpenDefaultObjDrawer(false);
				} else {
					const message = 'Please select some designation/job levels/users or all employee';
					if (selectedRoleTab === 0) {
						if (selectedDesignationOptions && selectedDesignationOptions?.length) {
							handleUpdateAssignIds(selectedDesignationOptions, 1);
							setDefaultOkrFormEdited(false);
							setOpenDefaultObjDrawer(false);
						} else {
							setShowErrorMessageModal({
								open: true,
								message,
								details: '',
							});
						}
					} else if (selectedRoleTab === 1) {
						if (selectedPerformanceRoleOptions && selectedPerformanceRoleOptions?.length) {
							handleUpdateAssignIds(selectedPerformanceRoleOptions, 2);
							setDefaultOkrFormEdited(false);
							setOpenDefaultObjDrawer(false);
						} else {
							setShowErrorMessageModal({
								open: true,
								message,
								details: '',
							});
						}
					} else if (selectedRoleTab === 2) {
						if (selectedUsersOptions && selectedUsersOptions?.length) {
							handleUpdateAssignIds(selectedUsersOptions, 3);
							setDefaultOkrFormEdited(false);
							setOpenDefaultObjDrawer(false);
						} else {
							setShowErrorMessageModal({
								open: true,
								message,
								details: '',
							});
						}
					}
				}
			} else if (type === 'close' || type === 'cancel') {
				if (defaultOkrFormEdited) {
					// Need to show unSave popup
					setModalPerformanceProps({ open: true, message: t('taskUnsavedChanges'), details: '' });
				} else {
					setOpenDefaultObjDrawer(false);
					setDefaultOkrFormEdited(false);
				}
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handlePerformanceCloseModal = async (e: any, type: any) => {
		e.preventDefault();
		if (type === 1) {
			setOpenDefaultObjDrawer(false);
			setSelectedDesignationOptions([]);
			setSelectedPerformanceRoleOptions([]);
			setSelectedUsersOptions([]);
			setAllEmployeeChecked(false);
			setDefaultOkrFormEdited(false);

			setModalPerformanceProps({ open: false, message: '', details: '' });
		} else {
			setModalPerformanceProps({ open: false, message: '', details: '' });
		}
	};
	const handleTabChange = (event: React.ChangeEvent<HTMLInputElement>, newValue: Number) => {
		event.preventDefault();
		// setSelectedAssignTab(newValue);
		setSelectedDefaultKrTab(newValue);
	};
	/**
	 *
	 */
	const handleObjectiveNameChange = (event: any) => {
		try {
			const { name, value } = event?.target || {};
			if (name) {
				setDefaultOkrFormDetails({ ...defaultOkrFormDetails, [name]: value });
			}
		} catch (error) {
			console.error(error);
		}
	};
	const handleKrNameChange = (event: any, krItem: any, krIndex: number) => {
		try {
			const { value } = event?.target || {};
			// console.log(value, krItem, krIndex);
			let krListDetails =
				defaultOkrFormDetails?.defaultGoalKeys && defaultOkrFormDetails?.defaultGoalKeys.length
					? defaultOkrFormDetails?.defaultGoalKeys
					: [];
			if (krListDetails && krListDetails.length) {
				krListDetails[krIndex].name = value;
				if (value && value?.trim() !== '' && noBlankKrAvailable(krListDetails)) {
					insertNewKrRow(krListDetails);
				} else {
					setDefaultOkrFormDetails({ ...defaultOkrFormDetails, defaultGoalKeys: [...krListDetails] });
				}
			} else {
				insertNewKrRow([]);
			}
		} catch (error) {
			console.error(error);
		}
	};
	const noBlankKrAvailable = (krListDetails: any) => {
		const krItem = krListDetails?.find((item: any) => item?.name === '' || (item.name && item.name.trim() === ''));

		return krItem ? false : true;
	};
	const insertNewKrRow = (krListDetails: any) => {
		setDefaultOkrFormDetails({ ...defaultOkrFormDetails, defaultGoalKeys: [...krListDetails, defaultGoalKeyObject] });
	};
	const handleUpdateAssignIds = (assignIdsDetails: any, assignType: number) => {
		try {
			// console.log('handleUpdateAssignIds ===>', assignIdsDetails, assignType);
			// const { assignIds } = defaultOkrFormDetails || {};
			const updatedAssignIds =
				assignType === Enums.FOUR
					? assignIdsDetails
					: assignIdsDetails && assignIdsDetails?.length
					? assignIdsDetails.map((item: any) => {
							const rec = { ...item };
							let extraParamForUser = {};
							if (assignType === Enums.THREE) {
								extraParamForUser = {
									firstName: item?.firstName || '',
									lastName: item?.lastName || '',
									employeeId: item?.employeeId || '',
									imagePath: item?.imagePath || '',
									isActive: item?.isActive,
								};
							}
							return {
								...extraParamForUser,
								defaultGoalObjectiveAssignMappingId: Enums.ZERO,
								assignId: rec?.value || Enums.ZERO,
								name: rec?.label || '',
								userCount: rec?.userCount || Enums.ZERO,
							};
					  })
					: [];
			setDefaultOkrFormDetails({
				...defaultOkrFormDetails,
				assignType,
				assignIds: updatedAssignIds,
				selectedListDetails: assignIdsDetails && assignIdsDetails?.length ? assignIdsDetails : [],
			});
			setSelectedDesignationOptions([]);
			setSelectedPerformanceRoleOptions([]);
			setSelectedUsersOptions([]);
			setAllEmployeeChecked(false);
		} catch (error) {
			console.error(error);
		}
	};
	const handleAllEmployeeSelection = (event: any) => {
		try {
			const { checked } = event?.target || {};
			setAllEmployeeChecked(checked);
			setSelectedDesignationOptions([]);
			setSelectedPerformanceRoleOptions([]);
			setSelectedUsersOptions([]);
		} catch (error) {}
	};
	const handleSelectedRoleDeletion = (
		event: any, // button event
		item: any, // array for single or bulk
		indexVal: number, // item index for single item
		deleteType: string, // single bulk
		assignType: number // 1 2 3
	) => {
		setModalProps({
			open: true,
			message: '',
			details: {
				headingText: t('deletePerformanceCycle'),
				subHeading: t('deletePerformanceCycleSubHead'),
				matchString: Enums.DELETE_TEXT,
				item,
				indexVal,
				deleteType,
				assignType,
			},
		});
	};

	const handleConfirmationCloseModal = async (e: any, type: any) => {
		try {
			// e.preventDefault();
			if (type === 1) {
				const { item, indexVal, deleteType, assignType } = modalProps?.details || {};
				console.log(item, indexVal, deleteType, assignType);
				if (assignType === Enums.ONE) {
					// if (deleteType === 'single') {
					// } else if (deleteType === 'bulk') {
					// }
					let updatedList = [...selectedDesignationOptions];
					updatedList = updatedList.filter((rec: any) => !item?.find((role: any) => role?.value === rec.value));
					setSelectedDesignationOptions(updatedList);
				} else if (assignType === Enums.TWO) {
					let updatedList = [...selectedPerformanceRoleOptions];
					updatedList = updatedList.filter((rec: any) => !item?.find((role: any) => role?.value === rec.value));
					setSelectedPerformanceRoleOptions(updatedList);
				} else if (assignType === Enums.THREE) {
					let updatedList = [...selectedUsersOptions];
					updatedList = updatedList.filter((rec: any) => !item?.find((role: any) => role?.value === rec.value));
					setSelectedUsersOptions(updatedList);
				} else {
				}
				setModalProps({ open: false, message: '', details: '' });
			} else {
				setModalProps({ open: false, message: '', details: '' });
			}
		} catch (error) {
			console.error(error);
		}
	};

	console.log('defaultOkrFormDetails ===> ', defaultOkrFormDetails);

	return (
		<>
			<Box className='create-default-okr'>
				<Box className='admin-tabpanel-inner'>
					<Box className='admin-tabpanel-head'>
						<Box className='back-to-main' onClick={handleBackButtonOnClick}>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Typography variant='h2'>{t('Default OKR')}</Typography>
					</Box>
				</Box>
				<Box className='full-rectangular-card default-okr-card'>
					<Box className={`helperText-bottom drawer-date-field`}>
						<FormLabel id='set-a-duration' component='legend' className='custom-form-label'>
							<CalendarIcon />
							{t('setATimeframe')}
						</FormLabel>
						<ReactDateRangePicker
							type={'KRAttribute'}
							selectedCycleDetails={selectedCycleDetails}
							setSelectedCycleDetails={setSelectedCycleDetails}
							startDateValue={selectedCycleDetails?.startDate ? selectedCycleDetails?.startDate : new Date()}
							endDateValue={selectedCycleDetails?.endDate ? selectedCycleDetails?.endDate : new Date()}
							minimumDate={selectedCycleDetails?.startDate ? new Date(selectedCycleDetails?.startDate) : new Date()}
							maximumDate={selectedCycleDetails?.endDate ? new Date(selectedCycleDetails?.endDate) : new Date()}
							handleDateSelection={(
								range: any,
								start: any,
								end: any,
								selectionType: any,
								isCycleChanged: any,
								selCycleData: any
							) => {
								// range && handleDateOverlapCheck(range, start, end);
								// console.log(range, start, end, selectionType, isCycleChanged, selCycleData);
								if (range) {
									setSelectedDateRange(range);
									setSelectedKrDateRange(range);
								}
							}}
							isDateRangeTextFieldVisible={true}
							isOnlyDueDateVisible={false}
							allCycleDetails={allCycleDetails}
							isCurrentCycle={isCurrentCycle}
							isCycleVisible={true}
							isEndOfMonthVisible={false}
							numberOfCalendars={Enums.TWO}
							selectionType={'range'}
							selectedDateRange={selectedDateRange}
							setSelectedDateRange={setSelectedDateRange}
							placeholderText={t('selectedDateRange')}
							editModee={false}
						/>
						{selectedCycleDetails ? (
							<Box className={`cycle-days`}>
								<Typography variant='h6'>{`Cycle ${selectedCycleDetails?.symbol}, ${selectedCycleDetails?.year}`}</Typography>
							</Box>
						) : (
							<></>
						)}
					</Box>
					<AssignChip handleDrawerOpen={handleDrawerOpen} defaultOkrFormDetails={defaultOkrFormDetails} />
				</Box>
				<CreateDefaultOkrDetails
					handleKrDrawerOpen={handleKrDrawerOpen}
					defaultOkrFormDetails={defaultOkrFormDetails}
					handleObjectiveNameChange={handleObjectiveNameChange}
					handleKrNameChange={handleKrNameChange}
				/>
				{openDefaultObjDrawer ? (
					<MainDrawer
						open={openDefaultObjDrawer}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={t('defaultObjective')}
						//loader={loader}
						children={
							<Box className='drawer-inner-content'>
								<AssignDefaultObjDrawer
									selectedAssignTab={selectedAssignTab}
									handleTabChange={handleTabChange}
									selectedRoleTab={selectedRoleTab}
									setSelectedRoleTab={setSelectedRoleTab}
									defaultOkrDesignationDetails={defaultOkrDesignationDetails}
									defaultOkPerformanceRoleDetails={defaultOkPerformanceRoleDetails}
									setDefaultOkrFormEdited={setDefaultOkrFormEdited}
									selectedDesignationOptions={selectedDesignationOptions}
									setSelectedDesignationOptions={setSelectedDesignationOptions}
									selectedPerformanceRoleOptions={selectedPerformanceRoleOptions}
									setSelectedPerformanceRoleOptions={setSelectedPerformanceRoleOptions}
									selectedUsersOptions={selectedUsersOptions}
									setSelectedUsersOptions={setSelectedUsersOptions}
									handleUpdateAssignIds={handleUpdateAssignIds}
									defaultOkrFormDetails={defaultOkrFormDetails}
									allEmployeeChecked={allEmployeeChecked}
									handleAllEmployeeSelection={handleAllEmployeeSelection}
									setAllEmployeeChecked={setAllEmployeeChecked}
									handleSelectedRoleDeletion={handleSelectedRoleDeletion}
								/>
							</Box>
						}
						saveButtonText={t('saveBtn')}
						handleDrawerClose={(event: any) => handleDrawerClose(event, 'close')}
						handleSaveClick={(event: any) => handleDrawerClose(event, 'save')}
						handleCancelClick={(event: any) => handleDrawerClose(event, 'cancel')}
					/>
				) : (
					<></>
				)}
				{openDefaultKrDrawer ? (
					<MainDrawer
						open={openDefaultKrDrawer}
						drawerClassName={'main-drawer-panel default-kr-attribute-panel'}
						transitionDuration={{ enter: 500, exit: 1000 }}
						headerTitle={t('keyResult')}
						//loader={loader}
						children={
							<Box className='drawer-inner-content'>
								<DefaultKeyResultAttributes
									{...props}
									selectedDefaultKrTab={selectedDefaultKrTab}
									handleTabChange={handleTabChange}
									allCycleDetails={allCycleDetails}
									selectedKrDateRange={selectedKrDateRange}
									setSelectedKrDateRange={setSelectedKrDateRange}
									isCurrentCycle={isCurrentCycle}
									selectedKrCycleDetails={selectedCycleDetails}
									setSelectedKrCycleDetails={setSelectedCycleDetails}
								/>
							</Box>
						}
						saveButtonText={t('saveBtn')}
						handleDrawerClose={(event: any) => handleKrDrawerClose(event, 'close')}
						handleSaveClick={(event: any) => handleKrDrawerClose(event, 'save')}
						handleCancelClick={(event: any) => handleKrDrawerClose(event, 'cancel')}
					/>
				) : (
					<></>
				)}
			</Box>
			{modalPerformanceProps && modalPerformanceProps.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={false}
					message={modalPerformanceProps?.message || ''}
					handleCloseModal={handlePerformanceCloseModal}
					modalOpen={modalPerformanceProps.open}
				/>
			)}
			{showErrorMessageModal && showErrorMessageModal.open && (
				<AlertDialog
					module='PerformanceReviewList'
					isCancel={true}
					message={showErrorMessageModal?.message || ''}
					handleCloseModal={() => {
						setShowErrorMessageModal(false);
					}}
					modalOpen={showErrorMessageModal.open}
				/>
			)}
			{modalProps && modalProps.open && (
				<DialogComponent
					module='confirmation'
					modalOpen={modalProps.open}
					handleCloseModal={(e: any) => handleConfirmationCloseModal(e, 2)}
					matchString={modalProps?.details?.matchString || Enums.DELETE_TEXT}
					handleConfirmClick={(e: any) => handleConfirmationCloseModal(e, 1)}
					headingText={modalProps?.details?.headingText || t('deletePerformanceCycle')}
					subHeading={modalProps?.details?.subHeading || t('deletePerformanceCycleSubHead')}
				/>
			)}
		</>
	);
};
