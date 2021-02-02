import React, { Fragment, useEffect, useState } from 'react';
import { Box, Button, TextField } from '@material-ui/core';
import { DurationCycleDetailProps } from '../dataTypes';
import DatePicker from '../../../Common/DatePicker';
import { AddNotesIcon, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';
import { KrAttributes } from './KeyResultAttributes';

interface keyResultFormDataProps {
	index: Number;
	keyResultName: String;
	keyResultDueDate: Date;
}
interface CreateKeyResultProps {
	currentCycleEndDate?: String;
	durationCycleDetail: DurationCycleDetailProps;
	addNewKR: (item: Number, keyResultFormData: keyResultFormDataProps) => void;
	updateFormDetail: (item: Number, keyResultFormData: keyResultFormDataProps) => void;
	item: Number;
	deleteAddedKR: (event: any, item: Number) => void;
	defaultTypeChar: Number;
	t: (name: String) => string;
	isDeleted?: Boolean;
	formData?: keyResultFormDataProps;
	setIsDeleted?: any;
}

export const CreateKeyResult: React.FC<CreateKeyResultProps> = (props) => {
	const {
		currentCycleEndDate,
		durationCycleDetail,
		addNewKR,
		item,
		deleteAddedKR,
		defaultTypeChar,
		t,
		isDeleted,
		formData,
		updateFormDetail,
		setIsDeleted,
	} = props;

	const [krDate, setKRDate] = useState<Date | null>(new Date());
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krFormData, setKRFormData] = useState<keyResultFormDataProps>({
		index: item,
		keyResultName: '',
		keyResultDueDate: new Date(),
	});
	const [krName, setKRName] = useState<String>('');
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	useEffect(() => {
		Boolean(krName) && krName.length >= defaultTypeChar && !isDeleted && addNewKR(item, krFormData);
		if (isDeleted) {
			setKRDate(new Date());
			setKRName('');
			setIsDeleted(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [krName, item, isDeleted]);
	useEffect(() => {
		if (formData) {
			setKRDate(formData && formData.keyResultDueDate ? formData.keyResultDueDate : new Date());
			setKRName(formData && formData.keyResultName ? formData.keyResultName : '');
			setKRFormData({ ...formData });
		}
	}, [formData]);

	const handleKRDateChange = (date: Date, _name: String) => {
		setKRDate(date);
		setKRFormData({ ...krFormData, keyResultDueDate: date });
		krName.length >= defaultTypeChar && updateFormDetail(item, { ...krFormData, keyResultDueDate: date });
	};
	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setKRDate(new Date(details.endOfMonthDate));
		setOpenCalender(false);
		setKRFormData({ ...krFormData, keyResultDueDate: new Date(details.endOfMonthDate) });
		krName.length >= defaultTypeChar &&
			updateFormDetail(item, { ...krFormData, keyResultDueDate: new Date(details.endOfMonthDate) });
	};
	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};
	const handleKRNameChange = (event: any) => {
		const { value } = event.target;
		setKRName(value);
		setKRFormData({ ...krFormData, keyResultName: value });
		value.length >= defaultTypeChar && updateFormDetail(item, { ...krFormData, keyResultName: value });
	};
	const handleDrawerOpen = (event: any) => {
		setOpenDrawer(true);
	};
	const handleDrawerClose = (event: any) => {
		setOpenDrawer(false);
	};

	return (
		<Fragment>
			<Box className='create-kr'>
				<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
					<TextField
						className='add-kr'
						value={krName}
						onChange={handleKRNameChange}
						multiline
						rows={2}
						placeholder={t('TypeKeyResultName')}
						InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
					/>
					{Boolean(krName) && krName.length >= defaultTypeChar ? (
						<Box className='kr-field-right' display='flex' justifyContent='space-between'>
							<Box className='due-date'>
								<Box className='calender-date'>
									<DatePicker
										value={krDate}
										handleDateChange={handleKRDateChange}
										name={''}
										showLabel={false}
										minDate={new Date()}
										maxDate={currentCycleEndDate}
										error={''}
										helperText={''}
										format='MMM d'
										disableToolbar={false}
										open={openCalender}
										handleKeyboardButtonClick={handleKeyboardButtonClick}
										durationCycleDetail={durationCycleDetail}
										handleEndOfMonthDateSelection={handleKREndOfMonthDateSelection}
									/>
								</Box>
							</Box>
							<Button className='delete-btn' onClick={(event) => deleteAddedKR(event, item)}>
								<DeleteIcon />
							</Button>
						</Box>
					) : (
						<></>
					)}
				</Box>
				{Boolean(krName) && krName.length >= defaultTypeChar ? (
					<Box className='kr-field-actions'>
						<Button className='settings-btn' onClick={handleDrawerOpen}>
							<SettingsIcon />
						</Button>
						<Button className='add-notes-btn'>
							<AddNotesIcon />
						</Button>
					</Box>
				) : (
					<></>
				)}
			</Box>

			{openDrawer && <KrAttributes open={openDrawer} handleDrawerClose={handleDrawerClose} />}
		</Fragment>
	);
};
