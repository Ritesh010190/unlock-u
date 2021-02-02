/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { Box, Button, FormLabel } from '@material-ui/core';
import '../style.scss';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import DatePicker from '../../../Common/DatePicker';
import { DurationCycleDetailProps } from '../dataTypes';

export const KrAttributes: React.FC<any> = (props) => {
	const { open, durationCycleDetail, currentCycleEndDate, handleDrawerClose, okrMasterData } = props;

	const [date, setDate] = useState<Date | null>(new Date());
	const [metricData, setMetricData] = useState<any>([]);
	const [openCalender, setOpenCalender] = useState<Boolean>(false);

	useEffect(() => {
		setMasterData();
	}, [okrMasterData]);

	const setMasterData = async () => {
		try {
			const { metricMasters } = okrMasterData;
			const updatedData = metricMasters.map(async (item: any) => {
				let SvgIcon: any = `${item.name}Icon`;
				let Icon: any = await import(`../../../../config/svg/MyGoalSvg`);
				item.Component = Icon[SvgIcon];
				return item;
			});
			setMetricData(await Promise.all(updatedData));
		} catch (e) {}
	};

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
								{metricData.map((item: any) => {
									const { Component } = item;
									return (
										<Button className='measure-btn'>
											<Component /> {item.name}
										</Button>
									);
								})}
							</Box>
						</Box>
					</form>
				</Box>
			</Box>
		</OKRDrawer>
	);
};
