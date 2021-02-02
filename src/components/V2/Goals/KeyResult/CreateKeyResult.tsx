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
	keyResultDueDate: Date | String | null;
}
interface CreateKeyResultProps {
	currentCycleEndDate?: String;
	durationCycleDetail: DurationCycleDetailProps;
	addNewKR: (item: Number, keyResultFormData: keyResultFormDataProps) => void;
	item: Number;
	deleteAddedKR: (event: any, item: Number) => void;
	defaultTypeChar: Number;
	t: (name: String) => string;
}

export const CreateKeyResult: React.FC<CreateKeyResultProps> = (props) => {
	const { currentCycleEndDate, durationCycleDetail, addNewKR, item, deleteAddedKR, defaultTypeChar, t } = props;
	const [openDrawer, setOpenDrawer] = useState<Boolean>(false);
	const [krDate, setKRDate] = useState<Date | null>(new Date());
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const [krFormData, setKRFormData] = useState<keyResultFormDataProps>({
		index: item,
		keyResultName: '',
		keyResultDueDate: new Date(),
	});
	const [krName, setKRName] = useState<String>('');

	useEffect(() => {
		Boolean(krName) && krName.length >= defaultTypeChar && addNewKR(item, krFormData);
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [krName, item]);

	const handleKRDateChange = (date: Date | null, _name: String) => {
		setKRDate(date);
		setKRFormData({ ...krFormData, keyResultDueDate: date });
		addNewKR(item, { ...krFormData, keyResultDueDate: date });
	};
	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setKRDate(new Date(details.endOfMonthDate));
		setOpenCalender(false);
		setKRFormData({ ...krFormData, keyResultDueDate: new Date(details.endOfMonthDate) });
		addNewKR(item, { ...krFormData, keyResultDueDate: new Date(details.endOfMonthDate) });
	};
	const handleKeyboardButtonClick = (_event: React.ButtonHTMLAttributes<HTMLBaseElement>) => {
		setOpenCalender(true);
	};
	const handleKRNameChange = (event: any) => {
		const { value } = event.target;
		setKRName(value);
		setKRFormData({ ...krFormData, keyResultName: value });
		addNewKR(item, { ...krFormData, keyResultName: value });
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
