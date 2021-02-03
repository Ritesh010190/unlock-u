import React, { useState } from 'react';
import { Box, Button, FormLabel } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import DatePicker from '../../../Common/DatePicker';
import { DurationCycleDetailProps } from '../dataTypes';
import { BolleanIcon, CurrencyIcon, NoUnitsIcon, NumbersIcon, PercentageIcon } from '../../../../config/svg/MyGoalSvg';
import { KebabIconH } from '../../../../config/svg/CommonSvg';

export const KrAttributes: React.FC<any> = (props) => {
	const { open, durationCycleDetail, currentCycleEndDate, handleDrawerClose } = props;
	const [date, setDate] = useState<Date | null>(new Date());
	const [openCalender, setOpenCalender] = useState<Boolean>(false);
	const { t } = useTranslation();
	const handleDateChange = (date: any, _name: any) => {
		setDate(date);
	};
	const handleEndOfMonthDateSelection = (details: DurationCycleDetailProps) => {
		setDate(new Date(details.endOfMonthDate));
		setOpenCalender(false);
	};
	const handleKeyboardButtonClick = (_event: any) => {
		setOpenCalender(true);
	};
	return (
		<OKRDrawer
			headerTitle={'Key Result Attributes'}
			open={open}
			transitionDuration={{ enter: 500, exit: 1000 }}
			moreButton={<></>}
			handleDrawerClose={handleDrawerClose}
			handleSaveClick={() => {}}
			handleCancelClick={() => {}}
			hideDefaultButton={false}
		>
			<Box className='okr-drawer-content'>
				<Box className='okr-drawer-content-inner'>
					<form className='okr-attributes-form' noValidate autoComplete='off'>
						<Box className='date-settings'>
							<DatePicker
								id={'kr-start-date'}
								value={date}
								handleDateChange={handleDateChange}
								name={''}
								showLabel={false}
								minDate={new Date()}
								maxDate={currentCycleEndDate}
								error={''}
								helperText={''}
								format='MMM d'
								open={openCalender}
								handleKeyboardButtonClick={handleKeyboardButtonClick}
								disableToolbar={false}
								durationCycleDetail={durationCycleDetail}
								handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
							/>
							<DatePicker
								id={'kr-due-date'}
								value={date}
								handleDateChange={handleDateChange}
								name={''}
								showLabel={true}
								minDate={new Date()}
								maxDate={currentCycleEndDate}
								error={''}
								helperText={''}
								format='MMM d'
								open={openCalender}
								handleKeyboardButtonClick={handleKeyboardButtonClick}
								disableToolbar={false}
								durationCycleDetail={durationCycleDetail}
								handleEndOfMonthDateSelection={handleEndOfMonthDateSelection}
							/>
						</Box>
						<Box className='kr-measure-unit'>
							<FormLabel component='legend'>How would you like to measure the progress?</FormLabel>
							<Box display='flex'>
								<Button className='measure-btn'>
									<PercentageIcon /> Percentage
								</Button>
								<Button className='measure-btn'>
									<CurrencyIcon />
									Currency
									<KebabIconH />
								</Button>
								<Button className='measure-btn'>
									<NumbersIcon />
									Numbers
								</Button>
								<Button className='measure-btn'>
									<BolleanIcon />
									Yes/No
								</Button>
								<Button className='measure-btn active'>
									<NoUnitsIcon />
									No Units
								</Button>
							</Box>
						</Box>
					</form>
				</Box>
			</Box>
		</OKRDrawer>
	);
};
