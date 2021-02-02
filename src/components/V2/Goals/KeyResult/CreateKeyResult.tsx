import React, { Fragment, useEffect, useState } from 'react';
import { Box, Button, TextField } from '@material-ui/core';
import { DurationCycleDetailProps } from '../dataTypes';
import DatePicker from '../../../Common/DatePicker';
import { AddNotesIcon, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';
import { KrAttributes } from './KeyResultAttributes';
import { formatDate } from '../../../../config/utils';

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
	updateFormDetail: (item: any, key: any, value: any) => void;
	deleteAddedKR: (event: any, item: any) => void;
	t: (name: String) => string;
}

export const CreateKeyResult: React.FC<CreateKeyResultProps> = (props) => {
	const {
		currentCycleEndDate,
		durationCycleDetail,
		keyData,
		defaultTypeChar,
		t,
		updateFormDetail,
		deleteAddedKR,
		addNewKR,
	} = props;

	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krFormData, setKRFormData] = useState<keyResultFormDataProps>({
		index: keyData,
		keyResultName: '',
		keyResultDueDate: new Date(),
	});
	const [krName, setKRName] = useState<String>('');
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	useEffect(() => {
		console.log(keyData);
		///Boolean(keyData.keyDescription) && keyData.keyDescription.length >= defaultTypeChar && addNewKR(keyData);
	}, [keyData]);

	const handleKRDateChange = (date: Date, _name: String) => {
		updateFormDetail(keyData, 'dueDate', formatDate(new Date(date)));
	};

	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setOpenCalender(false);
		updateFormDetail(keyData, 'dueDate', formatDate(new Date(details.endOfMonthDate)));
	};

	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};

	const handleKRNameChange = (event: any) => {
		const { value } = event.target;
		if (value.length === defaultTypeChar) {
			addNewKR(keyData);
		}
		updateFormDetail(keyData, 'keyDescription', value);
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
						value={keyData.keyDescription}
						onChange={handleKRNameChange}
						multiline
						rows={2}
						placeholder={t('TypeKeyResultName')}
						InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
					/>
					{Boolean(keyData.keyDescription) && keyData.keyDescription.length >= defaultTypeChar ? (
						<Box className='kr-field-right' display='flex' justifyContent='space-between'>
							<Box className='due-date'>
								<Box className='calender-date'>
									<DatePicker
										value={keyData.dueDate}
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
								<Button className='delete-btn' onClick={(event) => deleteAddedKR(event, keyData)}>
									<DeleteIcon />
								</Button>
							</Box>
							<Button className='delete-btn' onClick={(event) => deleteAddedKR(event, keyData)}>
								<DeleteIcon />
							</Button>
						</Box>
					) : (
						<></>
					)}
				</Box>
				{Boolean(keyData.keyDescription) && keyData.keyDescription.length >= defaultTypeChar ? (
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
