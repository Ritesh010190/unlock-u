import React, { useEffect, useState } from 'react';
import { Box, Button, TextField } from '@material-ui/core';
import { DurationCycleDetailProps } from '../dataTypes';
import DatePicker from '../../../Common/DatePicker';
import { AddNotesIcon, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';

interface keyResultFormDataProps {
	index: Number;
	keyResultName: String;
	keyResultDueDate: Date;
}

interface CreateKeyResultProps {
	currentCycleEndDate?: String;
	durationCycleDetail: DurationCycleDetailProps;
	item: Number;
	defaultTypeChar: Number;
	isDeleted?: Boolean;
	formData?: keyResultFormDataProps;
	setIsDeleted?: any;
	keyDetail: any;
	setKeyDetail: (item: any) => void;
	addNewKR: (item: any) => void;
	updateFormDetail: (item: Number, keyResultFormData: keyResultFormDataProps) => void;
	deleteAddedKR: (event: any, item: Number) => void;
	t: (name: String) => string;
}

export const CreateKeyResult: React.FC<CreateKeyResultProps> = (props) => {
	const {
		currentCycleEndDate,
		durationCycleDetail,
		keyDetail,
		item,
		defaultTypeChar,
		t,
		updateFormDetail,
		setKeyDetail,
		deleteAddedKR,
		addNewKR,
	} = props;

	const [openCalender, setOpenCalender] = useState<Boolean>(false);

	// const [krName, setKRName] = useState<String>('');

	useEffect(() => {
		if (Boolean(keyDetail.keyDescription) && keyDetail.keyDescription.length >= defaultTypeChar) {
			addNewKR(keyDetail);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [keyDetail.id]);
	// useEffect(() => {
	// 	if (formData) {
	// 		setKRDate(formData && formData.keyResultDueDate ? formData.keyResultDueDate : new Date());
	// 		setKRName(formData && formData.keyResultName ? formData.keyResultName : '');
	// 		setKRFormData({ ...formData });
	// 	}
	// }, [formData]);

	const updateKeyDetail = (data: any, key: string) => {
		setKeyDetail({ ...keyDetail, [key]: data });
	};

	const handleKRDateChange = (date: Date, _name: String) => {
		updateKeyDetail(date, 'dueDate');
		keyDetail.keyDescription.length >= defaultTypeChar &&
			updateFormDetail(keyDetail.id, { ...keyDetail, dueDate: date });
	};

	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
		updateKeyDetail(new Date(details.endOfMonthDate), 'dueDate');
		keyDetail.keyDescription.length >= defaultTypeChar &&
			updateFormDetail(keyDetail.id, { ...keyDetail, dueDate: new Date(details.endOfMonthDate) });
	};

	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};

	const handleKRNameChange = (event: any) => {
		const { value } = event.target;
		updateKeyDetail(value, 'keyDescription');
		value.length >= defaultTypeChar && updateFormDetail(keyDetail.id, { ...keyDetail, keyDescription: value });
	};

	return (
		<Box className='create-kr'>
			<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
				<TextField
					className='add-kr'
					value={keyDetail.keyDescription}
					onChange={handleKRNameChange}
					multiline
					rows={2}
					placeholder={t('TypeKeyResultName')}
					InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
				/>
				{Boolean(keyDetail.keyDescription) && keyDetail.keyDescription.length >= defaultTypeChar ? (
					<Box className='kr-field-right' display='flex' justifyContent='space-between'>
						<Box className='due-date'>
							<Box className='calender-date'>
								<DatePicker
									value={keyDetail.dueDate}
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
			{Boolean(keyDetail.keyDescription) && keyDetail.keyDescription.length >= defaultTypeChar ? (
				<Box className='kr-field-actions'>
					<Button className='settings-btn'>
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
	);
};
