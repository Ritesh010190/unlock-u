import React, { useState } from 'react';
import { Box, Button, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { DurationCycleDetailProps } from '../dataTypes';
import DatePicker from '../../../Common/DatePicker';
import { AddNotesIcon, SettingsIcon } from '../../../../config/svg/MyGoalSvg';
import { DeleteIcon } from '../../../../config/svg/CommonSvg';

export const KeyResultCreation: React.FC<any> = (props) => {
	const { currentCycleEndDate, durationCycleDetail } = props;
	const { t } = useTranslation();

	const [krDate, setKRDate] = useState<Date | null>(new Date());
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const handleKRDateChange = (date: any, _name: any) => {
		setKRDate(date);
	};
	const handleKREndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setKRDate(new Date(details.endOfMonthDate));
		setOpenCalender(false);
	};
	const handleKeyboardButtonClick = (_event: any) => {
		setOpenCalender(true);
	};
	return (
		<Box className='create-kr'>
			<Box className='kr-field' display='flex' alignItems='center' justifyContent='space-between'>
				<TextField
					className='add-kr'
					multiline
					rows={2}
					placeholder={t('TypeKeyResultName')}
					InputProps={{ 'aria-label': 'Add Key Result', disableUnderline: true }}
				/>
				<Box className='kr-field-right' display='flex' justifyContent='space-between'>
					{/* <Box className='due-date'> */}
					{/* <Typography>Jan 15</Typography> */}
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
					{/* </Box> */}
					<Button className='delete-btn'>
						<DeleteIcon />
					</Button>
				</Box>
			</Box>
			<Box className='kr-field-actions'>
				<Button className='settings-btn'>
					<SettingsIcon />
				</Button>
				<Button className='add-notes-btn'>
					<AddNotesIcon />
				</Button>
			</Box>
		</Box>
	);
};
