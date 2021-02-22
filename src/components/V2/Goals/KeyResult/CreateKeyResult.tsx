import React, { Fragment, useEffect, useState } from 'react';
import { Box, TextField } from '@material-ui/core';
import moment from 'moment';
import { DurationCycleDetailProps } from '../dataTypes';
import DatePicker from '../../../Common/DatePicker';
import { SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';
import { KeyResultAttributes } from './KeyResultAttributes';
import { formatDate, getDifferenceBetweenDates } from '../../../../config/utils';
import { OKRButton } from '../../../Common/OKRButton';
import AlertDialog from '../../../Common/Dialog';
import { CommonMessages } from '../CommonMessages';

interface keyResultFormDataProps {
	index: Number;
	keyResultName: String;
	keyResultDueDate: Date;
}

interface CreateKeyResultProps {
	currentCycleEndDate?: String;
	durationCycleDetail: DurationCycleDetailProps;
	keyData: any;
	defaultTypeChar: Number;
	isDeleted?: Boolean;
	formData?: keyResultFormDataProps;
	setIsDeleted?: any;
	addNewKR: (item: any) => void;
	updateFormDetail: (item: any, key: any, value: any, isKeyData: Boolean, keyAttribute: any) => void;
	deleteAddedKR: (event: any, item: any) => void;
	t: (name: String) => string;
	objectiveEndDate?: string;
	objectiveStartDate?: string;
	resetKeyAttributeById: (item: any) => void;
	objectiveDetail?: any;
	goalDetail?: any;
	updateKrAttributes: (item: any) => any;
	setGoalDetail?: any;
}

export const CreateKeyResult: React.FC<CreateKeyResultProps> = (props) => {
	const {
		durationCycleDetail,
		keyData,
		defaultTypeChar,
		t,
		updateFormDetail,
		deleteAddedKR,
		addNewKR,
		objectiveEndDate,
		objectiveStartDate,
		objectiveDetail,
		goalDetail,
		setGoalDetail,
	} = props;
	const defaultKRDateError = { error: '', helperText: '' };

	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	// eslint-disable-next-line @typescript-eslint/no-unused-vars
	const [isUpdated, setIsUpdated] = useState<Boolean>(false);
	const [modalProps, setModalProps] = useState({ open: false, type: '', message: '', module: '' });
	const [krAttrDateError, setKRAttrDateError] = useState<any>(defaultKRDateError);
	const [keyAttribute, setKeyAttribute] = useState<any>({});
	const [krLoader, setKrLoader] = useState<Boolean>(false);
	const [snackbarProps, setSnackbarProps] = useState<any>({});

	/** ======================================== */
	useEffect(() => {
		const { showAttributeDrawer, actionType, kr, okr } = goalDetail || {};
		if (showAttributeDrawer && actionType === 'editKR') {
			setKeyAttribute({
				...kr,
				goalStatusId: okr.goalStatusId || 2,
			});
			setOpenDrawer(true);
		} else {
			setOpenDrawer(false);
		}
	}, [goalDetail]);

	const handleKRDateChange = (date: Date, _name: String) => {
		setOpenCalender(false);
		updateFormDetail(keyData, 'dueDate', formatDate(new Date(date)), false, {});
	};

	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
		updateFormDetail(keyData, 'dueDate', formatDate(new Date(details.endOfMonthDate)), false, {});
	};

	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};

	const handleKRNameChange = (event: any) => {
		const { value } = event.target;
		updateFormDetail(keyData, 'keyDescription', value, false, {});
		if (value.length >= defaultTypeChar) {
			addNewKR(keyData);
		}
	};

	const handleDrawerOpen = (event: any) => {
		setOpenDrawer(true);
	};

	const isKRAttributeUpdated = () => {
		return (keyAttribute.startDate && !getDifferenceBetweenDates(keyData.startDate, keyAttribute.startDate)) ||
			(keyAttribute.dueDate && !getDifferenceBetweenDates(keyAttribute.dueDate, keyData.dueDate)) ||
			(keyAttribute.metricId && keyAttribute.metricId !== keyData.metricId) ||
			(keyAttribute.currencyId && keyAttribute.currencyId !== keyData.currencyId) ||
			(keyAttribute.currentValue && keyAttribute.currentValue !== keyData.currentValue) ||
			(keyAttribute.targetValue && keyAttribute.targetValue !== keyData.targetValue) ||
			(keyAttribute.contributors && keyAttribute.contributors.length !== keyData.contributors.length)
			? false
			: true;
	};

	const handleDrawerClose = async (_event: any, type: String) => {
		setKRAttrDateError(defaultKRDateError);
		setIsUpdated(false);
		if (type === 'save') {
			setSnackbarProps({});
			const datesDifferenceInDays = moment(
				new Date(keyAttribute.startDate ? keyAttribute.startDate : keyData.startDate || new Date())
			).isAfter(new Date(keyAttribute.dueDate ? keyAttribute.dueDate : keyData.dueDate || new Date()), 'days');
			if (Boolean(datesDifferenceInDays)) {
				setIsUpdated(true);
				setKRAttrDateError({
					error: t('startDateDueDateError'),
					helperText: t('startDateEndDateError'),
				});
			} else {
				const { showAttributeDrawer, actionType } = goalDetail || {};
				if (showAttributeDrawer && actionType === 'editKR') {
					setKrLoader(true);
					const data = { ...keyAttribute };
					const response = await props.updateKrAttributes(data);
					if (response && response.data && response.data.status === 200) {
						setSnackbarProps({ show: true, message: response?.data?.messageList?.Result, variant: 'success' });
						setKrLoader(false);
						setGoalDetail({});
					}
				} else {
					updateFormDetail(keyData, '', '', true, keyAttribute);
				}
				setKRAttrDateError(defaultKRDateError);
				setOpenDrawer(false);
				setKeyAttribute({});
			}
		} else if (type === 'close') {
			!isKRAttributeUpdated()
				? setModalProps({ open: true, type: 'KRAttr', message: t('unSavedItemAlert'), module: 'user' })
				: setOpenDrawer(false);
		}
	};

	const handleCloseModal = (event: any, type: Number) => {
		event.preventDefault();
		if (type === 1) {
			if (modalProps.type === 'KRAttr') {
				setOpenDrawer(false);
				//resetKeyAttributeById(keyData);
				setIsUpdated(false);
				setKeyAttribute({});
			}
		}
		setModalProps({ open: false, type: '', message: '', module: '' });
	};

	return (
		<Fragment>
			{snackbarProps.show && <CommonMessages snackbarProps={snackbarProps} setSnackbarProps={setSnackbarProps} />}

			<Box className='create-kr'>
				<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
					<TextField
						className='add-kr'
						value={keyData.keyDescription}
						onChange={handleKRNameChange}
						multiline
						rows={2}
						placeholder={t('TypeKeyResultName')}
						InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
						disabled={
							!objectiveDetail?.objectiveName &&
							objectiveDetail?.objectiveName?.length === 0 &&
							!objectiveDetail.myGoalsDetails.find((krData: any) => krData.keyDescription !== '')
						}
					/>
					{Boolean(keyData.keyDescription) && keyData.keyDescription.length >= defaultTypeChar ? (
						<Box className='kr-field-right' display='flex' justifyContent='space-between'>
							<Box className='date-settings'>
								<Box className='calender-date'>
									<DatePicker
										value={keyData.dueDate}
										handleDateChange={handleKRDateChange}
										name={''}
										showLabel={false}
										minDate={new Date(objectiveStartDate || new Date())}
										maxDate={new Date(objectiveEndDate || new Date())}
										error={''}
										helperText={''}
										format='MMM d'
										disableToolbar={false}
										open={openCalender}
										handleKeyboardButtonClick={handleKeyboardButtonClick}
										durationCycleDetail={durationCycleDetail}
										handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
										module='add-key'
									/>
								</Box>
							</Box>
							<OKRButton
								title={'deleteKeyResult'}
								className='delete-btn'
								handleClick={(event) => deleteAddedKR(event, keyData)}
								icon={<DeleteIcon />}
							/>
						</Box>
					) : (
						<></>
					)}
				</Box>
				{Boolean(keyData.keyDescription) && keyData.keyDescription.length >= defaultTypeChar ? (
					<Box className='okr-field-actions'>
						<OKRButton
							title={t('KrAttributeText')}
							className='settings-btn'
							handleClick={handleDrawerOpen}
							icon={<SettingsIcon />}
						/>
						{/* <OKRButton className='add-notes-btn' icon={<AddNotesIcon />} /> */}
					</Box>
				) : (
					<></>
				)}
			</Box>
			{openDrawer && (
				<KeyResultAttributes
					open={openDrawer}
					handleDrawerClose={handleDrawerClose}
					isKRAttributeUpdated={isKRAttributeUpdated}
					setIsUpdated={setIsUpdated}
					krAttrDateError={krAttrDateError}
					setKeyAttribute={setKeyAttribute}
					keyAttribute={keyAttribute}
					setKRAttrDateError={setKRAttrDateError}
					loader={krLoader}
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
