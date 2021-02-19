import React, { Fragment, useEffect, useState } from 'react';
import { DurationCycleDetailProps } from './dataTypes';
import { GoalAttributes } from './GoalAttributes';
import { Enums } from '../../../config/enums';
import {
	getCurrentQuarterAndYear,
	formatDate,
	createUUID,
	getUserDetails,
	getDifferenceBetweenDates,
} from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import { CreateObjectiveDetail } from './CreateObjectiveDetail';
import { setLocalStorageItem } from '../../../services/StorageService';
import { useSnackbar } from 'notistack';
import moment from 'moment';
import { CreateKeyResult } from './KeyResult/CreateKeyResult';
import { CommonMessages } from './CommonMessages';

interface CurrentQuarterAndYearProps {
	year?: String | Number | null;
	quarterSymbol?: String | any;
}

export const CreateObjective: React.FC<any> = (props) => {
	const {
		showAddGoal,
		showAddGoalForm,
		durationCycleDetail,
		currentCycleEndDate,
		currentCycleId,
		addUpdateObjective,
		okrMasterData,
		t,
		fetchOkr,
		listOkrResult,
		goalDetail,
		setGoalDetail,
	} = props;

	const { year, quarterSymbol }: CurrentQuarterAndYearProps = getCurrentQuarterAndYear();
	const { employeeId }: any = getUserDetails();
	const keyDetailObject = {
		id: createUUID(),
		goalKeyId: 0,
		keyDescription: '',
		score: 0,
		startDate: formatDate(new Date()),
		dueDate: formatDate(currentCycleEndDate),
		importedType: 0,
		importedId: 0,
		progress: 0,
		source: 0,
		contributors: [],
		metricId: 0,
		currencyId: 0,
		currentValue: 0,
		targetValue: 0,
		assignmentTypeId: 0,
	};
	const goalDetailObject = {
		goalObjectiveId: 0,
		employeeId,
		year,
		isPrivate: false,
		objectiveName: '',
		objectiveDescription: '',
		objectiveCycleId: currentCycleId,
		startDate: formatDate(new Date()),
		endDate: formatDate(currentCycleEndDate),
		progress: 0,
		source: 0,
		sequence: 0,
		goalStatusId: 0,
		goalTypeId: 0,
		myGoalsDetails: [],
		showCurrentTarget: false,
		metricName: '',
	};
	const defaultGaolDateError = { error: '', helperText: '' };

	/** ========= state hooks start ============*/
	const { enqueueSnackbar } = useSnackbar();
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '', details: { id: '' } });
	const [objectiveDetail, setObjectiveDetail] = useState<any>({
		...goalDetailObject,
		myGoalsDetails: [{ ...keyDetailObject }],
	});
	const [formSubmit, setFormSubmit] = useState<Boolean>(false);
	const [isGoalCreated, setIsGoalCreated] = useState<Boolean>(false);
	const [goalAttrDateError, setGaolAttrDateError] = useState<any>(defaultGaolDateError);

	const [isSaveDisabled, setIsSaveDisabled] = useState<Boolean>(true);
	const [goalsAttribute, setGoalsAttribute] = useState<any>({});
	const [showKr, setShowKr] = useState<Boolean>(false);
	const [snackbarProps, setSnackbarProps] = useState<any>({});
	const [loader, setLoader] = useState<Boolean>(false);

	/** ======================================== */
	useEffect(() => {
		setShowKr(false);
		const { showAttributeDrawer, actionType, okr } = goalDetail || {};
		if (showAttributeDrawer && actionType === 'editGoal') {
			setGoalsAttribute(okr);
			setOpenDrawer(true);
		} else if (showAttributeDrawer && actionType === 'editKr') {
			setObjectiveDetail(okr);
			setShowKr(true);
		}
	}, [goalDetail]);
	/**======= component logical functions =============*/
	/**
	 *
	 * @param date
	 * @param _name
	 */
	const handleDateChange = (date: any, _name: any) => {
		setOpenCalender(false);
		const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
			const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
				new Date(formatDate(date) || new Date()),
				'days'
			);
			return {
				...item,
				dueDate: datesDifferenceInDays ? formatDate(date) : item.dueDate,
			};
		});
		setObjectiveDetail({ ...objectiveDetail, endDate: formatDate(date), myGoalsDetails: [...updatedData] });
	};

	/**
	 *
	 * @param details
	 */
	const handleEndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
		const updatedData = objectiveDetail.myGoalsDetails.map((item: any) => {
			const datesDifferenceInDays = moment(new Date(item.dueDate || new Date())).isAfter(
				new Date(formatDate(details.endOfMonthDate) || new Date()),
				'days'
			);
			return {
				...item,
				dueDate: datesDifferenceInDays ? formatDate(details.endOfMonthDate) : item.dueDate,
			};
		});
		setObjectiveDetail({
			...objectiveDetail,
			endDate: formatDate(details.endOfMonthDate),
			myGoalsDetails: [...updatedData],
		});
	};

	/**
	 *
	 * @param open
	 */
	const handleKeyboardButtonClick = (open: Boolean) => {
		setOpenCalender(open);
	};

	/**
	 *
	 * @param event
	 */
	const handleObjectiveNameChange = (event: any) => {
		const { value } = event.target;
		setObjectiveDetail({ ...objectiveDetail, objectiveName: value });
	};

	/**
	 *
	 * @param krIndex
	 * @param formData
	 */
	const addNewKR = (formData: any) => {
		const length = objectiveDetail.myGoalsDetails.length;
		const index = objectiveDetail.myGoalsDetails.findIndex((data: any) => data.id === formData.id);

		if (index + Enums.ONE === length) {
			const updatedGoalDetail = [
				...objectiveDetail.myGoalsDetails,
				{
					...keyDetailObject,
					id: createUUID(),
					dueDate: objectiveDetail.endDate,
					startDate: objectiveDetail.startDate,
				},
			];
			setObjectiveDetail({
				...objectiveDetail,
				myGoalsDetails: [...updatedGoalDetail],
			});
		}
	};

	const resetKeyAttributeById = (item: any) => {
		const { myGoalsDetails, startDate, endDate } = objectiveDetail;
		const updatedDetail = myGoalsDetails.map((element: any) => {
			if (element.id === item.id) {
				element.startDate = startDate;
				element.dueDate = endDate;
				element.currentValue = 0;
				element.targetValue = 0;
				element.metricId = 0;
				element.currencyId = 0;
			}
			return element;
		});

		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedDetail });
	};

	const updateFormDetail = (item: any, key: any, value: any, isKeyData: Boolean, keyAttribute: any) => {
		const { myGoalsDetails } = objectiveDetail;
		let updatedDetail = [];
		if (isKeyData) {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					element.startDate = keyAttribute.startDate ? keyAttribute.startDate : element.startDate;
					element.dueDate = keyAttribute.dueDate ? keyAttribute.dueDate : element.dueDate;
					element.currentValue = keyAttribute.currentValue ? keyAttribute.currentValue : element.currentValue;
					element.targetValue = keyAttribute.targetValue ? keyAttribute.targetValue : element.targetValue;
					element.metricId = keyAttribute.metricId ? keyAttribute.metricId : element.metricId;
					element.currencyId = keyAttribute.currencyId ? keyAttribute.currencyId : element.currencyId;
					element.showCurrentTarget = keyAttribute.showCurrentTarget
						? keyAttribute.showCurrentTarget
						: element.showCurrentTarget;
					element.metricName = keyAttribute.metricName ? keyAttribute.metricName : element.metricName;
					element.contributors = keyAttribute.contributors ? keyAttribute.contributors : element.contributors;
				}
				return element;
			});
		} else {
			updatedDetail = myGoalsDetails.map((element: any) => {
				if (element.id === item.id) {
					element[key] = value;
				}
				return element;
			});
		}

		setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedDetail });
	};

	const handleDrawerOpen = (_event: any) => {
		setOpenDrawer(true);
	};

	const isGoalAttributeUpdated = () => {
		return objectiveDetail &&
			!isSaveDisabled &&
			((goalsAttribute.objectiveDescription &&
				objectiveDetail.objectiveDescription !== goalsAttribute.objectiveDescription) ||
				(goalsAttribute.isPrivate && objectiveDetail.isPrivate !== goalsAttribute.isPrivate) ||
				(goalsAttribute.startDate && !getDifferenceBetweenDates(objectiveDetail.startDate, goalsAttribute.startDate)) ||
				(goalsAttribute.endDate && !getDifferenceBetweenDates(goalsAttribute.endDate, objectiveDetail.endDate)))
			? false
			: isSaveDisabled
			? true
			: true;
	};

	/** handle close objective drawer */
	const handleDrawerClose = async (event: any, type: String) => {
		setGaolAttrDateError(defaultGaolDateError);
		if (type === 'save') {
			setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate || new Date())
			).isAfter(
				new Date(goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate || new Date()),
				'days'
			);
			if (Boolean(datesDifferenceInDays)) {
				setGaolAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateDueDateError'),
				});
			} else {
				if (goalDetail && goalDetail.showAttributeDrawer && goalDetail.actionType === 'editGoal') {
					setLoader(true);
					const data = { ...goalsAttribute };
					const response = await props.updateGoalAttributes(data);
					if (response && response.data && response.data.status === 200) {
						setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
						setLoader(false);
						setIsSaveDisabled(true);
						setGaolAttrDateError(defaultGaolDateError);
						setOpenDrawer(false);
						setGoalsAttribute({});
						setGoalDetail({});
					}
				} else {
					setObjectiveDetail({
						...objectiveDetail,
						isPrivate: goalsAttribute.isPrivate ? goalsAttribute.isPrivate : objectiveDetail.isPrivate,
						objectiveDescription: goalsAttribute.objectiveDescription
							? goalsAttribute.objectiveDescription
							: objectiveDetail.objectiveDescription,
						startDate: goalsAttribute.startDate ? goalsAttribute.startDate : objectiveDetail.startDate,
						endDate: goalsAttribute.endDate ? goalsAttribute.endDate : objectiveDetail.endDate,
						myGoalsDetails: goalsAttribute.myGoalsDetails
							? goalsAttribute.myGoalsDetails
							: objectiveDetail.myGoalsDetails,
					});
					setIsSaveDisabled(true);
					setGaolAttrDateError(defaultGaolDateError);
					setOpenDrawer(false);
					setGoalsAttribute({});
				}
			}
		} else if (type === 'close') {
			setGoalDetail({});
			if (!isGoalAttributeUpdated()) {
				setModalProps({
					open: true,
					type: 'GoalAttr',
					message: t('unSavedItemAlert'),
					module: 'user',
					details: { id: '' },
				});
			} else {
				setGoalsAttribute({});
				setOpenDrawer(false);
			}
		}
	};

	/** handle close create goal drawer */
	const handleCloseCreateGoal = (_event: any) => {
		if (goalDetailObject.objectiveName !== objectiveDetail.objectiveName) {
			setModalProps({
				open: true,
				type: 'Goal',
				message: t('unSavedItemAlert'),
				module: 'createMyGoal',
				details: { id: '' },
			});
		} else {
			showAddGoalForm(false);
			Boolean(isGoalCreated) && fetchOkr(true);
			setIsGoalCreated(false);
		}
	};

	/** handle close drawer by confirmation popup */
	const handleCloseModal = (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'GoalAttr') {
				setIsSaveDisabled(true);
				setOpenDrawer(false);
				setGoalsAttribute({});
			} else if (modalProps.type === 'Goal') {
				/*setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
				showAddGoalForm(false);
				Boolean(isGoalCreated) && fetchDashboardList();
				setIsGoalCreated(false);*/
				handleSaveObjective(event, 3); // Save as Draft
			} else if (modalProps.type === 'DeleteKR') {
				const { myGoalsDetails } = objectiveDetail;
				const updatedKeyResultDetails = myGoalsDetails.filter((ele: any) => ele.id !== modalProps.details.id);
				setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedKeyResultDetails });
			}
		} else if (type === 2) {
			if (modalProps.type === 'Goal') {
				setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
				showAddGoalForm(false);
				Boolean(isGoalCreated) && fetchOkr(true);
				setIsGoalCreated(false);
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '', details: { id: '' } });
	};

	/** delete Key Result */
	const deleteAddedKR = (_event: any, item: any) => {
		if (item?.keyDescription) {
			setModalProps({
				open: true,
				type: 'DeleteKR',
				message: t('unSavedItemAlert'),
				module: 'user',
				details: item,
			});
		} else {
			const { myGoalsDetails } = objectiveDetail;
			const updatedKeyResultDetails = myGoalsDetails.filter((ele: any) => ele.id !== item.id);
			setObjectiveDetail({ ...objectiveDetail, myGoalsDetails: updatedKeyResultDetails });
		}
	};

	const setDefaultData = (data: any, masterData: any, type: Number) => {
		const { goalTypes, goalStatus } = okrMasterData;
		setGoalsAttribute({});
		if (data.goalTypeId === Enums.ZERO) {
			const { goalTypeId } = goalTypes.find((item: any) => item.isDefault);
			data.goalTypeId = goalTypeId;
		}
		if (data.goalStatusId === Enums.ZERO) {
			const { goalStatusId } = goalStatus.find((item: any) => item.isDefault);
			data.goalStatusId = goalStatusId;
		}
		if (type === Enums.THREE) {
			const { goalStatusId } = goalStatus.find((item: any) => item.name === 'Draft');
			data.goalStatusId = goalStatusId;
		}
	};

	const updatedContributorsDetail = (contributors: any, standAlone: any) => {
		const updatedData =
			contributors && contributors.length
				? contributors.map((contributor: any) => {
						if (contributor.assignmentTypeId === 0) {
							contributor.assignmentTypeId =
								standAlone && standAlone?.assignmentTypeId ? standAlone.assignmentTypeId : 0;
						}
						return contributor;
				  })
				: [];
		return updatedData;
	};

	/**
	 * it is to handle save objective
	 * @param type <Number> will be 1 for save and exit and 2 for save and add another
	 */
	const handleSaveObjective = async (event: any, type: Number) => {
		/** type = 1 === save and Add Another
		 *  type = 2 === Save & Exit
		 *  type = 3 === Save as Draft
		 */
		/** ---- Set Max Id -----*/
		let maxGoalObjectiveId = 0;
		if (listOkrResult.myGoalOkrResponses) {
			maxGoalObjectiveId = Math.max(...listOkrResult.myGoalOkrResponses.map((o: any) => o.goalObjectiveId), 0);
		}

		setLocalStorageItem('maxGoalObjectiveId', maxGoalObjectiveId);
		/**---Max Id ------------ */
		setFormSubmit(true);
		const { metricMasters, assignmentTypes } = okrMasterData || [];
		const noUnit = metricMasters?.find((item: any) => item.isDefault);
		const standAlone = assignmentTypes && assignmentTypes.length && assignmentTypes.find((item: any) => item.isDefault);
		const updatedGoalDetail = objectiveDetail.myGoalsDetails.map((item: any) => {
			if (item.metricId === 0) {
				item.metricId = noUnit?.metricId;
			}
			item.contributors = updatedContributorsDetail(item.contributors, standAlone);
			return item;
		});
		const filterData = updatedGoalDetail.filter((elem: any) => elem.keyDescription !== '');

		const data = { ...objectiveDetail, myGoalsDetails: filterData };
		/** set default data to save goals */
		setDefaultData(data, okrMasterData, type);

		try {
			const response = await addUpdateObjective(data, true);
			if (response && response.data.status === Enums.STATUS_SUCCESS) {
				setFormSubmit(false);
				if (type === Enums.ONE) {
					fetchOkr(true);
					showAddGoalForm(true);
				} else if (type === Enums.TWO || type === Enums.THREE) {
					fetchOkr(true);
					showAddGoalForm(false);
				}
				enqueueSnackbar(response?.data?.messageList?.Result, {
					variant: 'success',
					autoHideDuration: 5000,
				});
				setIsGoalCreated(true);
				setObjectiveDetail({
					...goalDetailObject,
					myGoalsDetails: [{ ...keyDetailObject }],
				});
			} else if (response && response.data.status === Enums.STATUS_BAD_REQUEST) {
				const errorMessages = Object.values(response?.data?.messageList);
				if (errorMessages && errorMessages.length > 0) {
					errorMessages.forEach((item: any) =>
						enqueueSnackbar(item, {
							variant: 'error',
							autoHideDuration: 5000,
						})
					);
				}
			} else if (response && response.data.status === Enums.STATUS_SERVER_ERROR) {
				enqueueSnackbar(t('goalAddedFail'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		} catch (e) {
			console.error(e);
		}
	};

	/** render component elements */
	return (
		<Fragment>
			{snackbarProps.show && <CommonMessages snackbarProps={snackbarProps} setSnackbarProps={setSnackbarProps} />}
			<CreateObjectiveDetail
				t={t}
				addNewKR={addNewKR}
				deleteAddedKR={deleteAddedKR}
				updateFormDetail={updateFormDetail}
				resetKeyAttributeById={resetKeyAttributeById}
				openCalender={openCalender}
				handleSaveObjective={handleSaveObjective}
				showAddGoal={showAddGoal}
				durationCycleDetail={durationCycleDetail}
				handleKeyboardButtonClick={handleKeyboardButtonClick}
				quarterSymbol={quarterSymbol}
				handleDrawerOpen={handleDrawerOpen}
				handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
				handleCloseCreateGoal={handleCloseCreateGoal}
				objectiveDetail={objectiveDetail}
				handleObjectiveNameChange={handleObjectiveNameChange}
				handleDateChange={handleDateChange}
				currentCycleEndDate={currentCycleEndDate}
				formSubmit={formSubmit}
				year={year}
				{...props}
			/>
			{openDrawer && (
				<GoalAttributes
					durationCycleDetail={durationCycleDetail}
					currentCycleEndDate={currentCycleEndDate}
					open={openDrawer}
					handleDrawerClose={handleDrawerClose}
					objectiveDetail={objectiveDetail}
					t={t}
					{...props}
					isGoalAttributeUpdated={isGoalAttributeUpdated}
					goalAttrDateError={goalAttrDateError}
					setIsSaveDisabled={setIsSaveDisabled}
					setGoalsAttribute={setGoalsAttribute}
					goalsAttribute={goalsAttribute}
					setGaolAttrDateError={setGaolAttrDateError}
					loader={loader}
				/>
			)}
			{showKr && (
				<CreateKeyResult
					currentCycleEndDate={currentCycleEndDate}
					objectiveEndDate={objectiveDetail.endDate || new Date()}
					objectiveStartDate={objectiveDetail.startDate || new Date()}
					objectiveDetail={objectiveDetail}
					durationCycleDetail={durationCycleDetail}
					defaultTypeChar={Enums.DEFAULT_TYPE_CHAR}
					t={t}
					addNewKR={addNewKR}
					updateFormDetail={updateFormDetail}
					resetKeyAttributeById={resetKeyAttributeById}
					keyData={goalDetail.kr}
					deleteAddedKR={deleteAddedKR}
					goalDetail={goalDetail}
					setSnackbarProps={setSnackbarProps}
					setGoalDetail={setGoalDetail}
					{...props}
				/>
			)}
			{modalProps.open && (
				<AlertDialog
					module={modalProps.module ? modalProps.module : 'user'}
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
};
