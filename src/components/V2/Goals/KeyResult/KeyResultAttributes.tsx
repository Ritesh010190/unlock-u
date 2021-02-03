/* eslint-disable react-hooks/exhaustive-deps */
import React, { useState, useEffect } from 'react';
import { Box, FormLabel } from '@material-ui/core';
import { OKRDrawer } from '../../../Common/OKRDrawer';
import DatePicker from '../../../Common/DatePicker';
import { formatDate } from '../../../../config/utils';
import { Enums } from '../../../../config/enums';
import { OKRButton } from '../../../Common/OKRButton';
import '../style.scss';

export const KrAttributes: React.FC<any> = (props) => {
	const {
		open,
		durationCycleDetail,
		currentCycleEndDate,
		handleDrawerClose,
		okrMasterData,
		keyData,
		updateFormDetail,
	} = props;

	const [metricData, setMetricData] = useState<any>([]);
	const [openCalender, setOpenCalender] = useState<Boolean>(false);

	useEffect(() => {
		setMasterData();
	}, [okrMasterData]);

	const setMasterData = async () => {
		try {
			const { metricMasters } = okrMasterData;
			const updatedData = metricMasters.map(async (item: any, index: number) => {
				let SvgIcon: any = `${item.name}Icon`;
				let Icon: any = await import(`../../../../config/svg/MyGoalSvg`);
				item.Component = Icon[SvgIcon];
				item.activeButton = '';
				if (item.isDefault && keyData.metricId === Enums.ZERO) {
					item.activeButton = Enums.ACTIVE;
				}
				return item;
			});
			setMetricData(await Promise.all(updatedData));
		} catch (e) {}
	};

	/**
	 *
	 * @param _event
	 * @param data
	 */
	const handleMetric = (_event: any, data: any) => {
		const { metricMasters } = okrMasterData;
		try {
			const updatedData = metricMasters.map((item: any, index: number) => {
				item.activeButton = '';
				if (item.metricId === data.metricId) {
					item.activeButton = 'active';
				}
				return item;
			});

			setMetricData(updatedData);
			updateFormDetail(keyData, 'metricId', data.metricId);
		} catch (e) {}
	};

	return (
		<OKRDrawer
			headerTitle={'Key Result Attributes'}
			open={open}
			transitionDuration={{ enter: 500, exit: 1000 }}
			moreButton={<></>}
			handleDrawerClose={handleDrawerClose}
			handleSaveClick={handleDrawerClose}
			handleCancelClick={handleDrawerClose}
			hideDefaultButton={false}
		>
			<Box className='okr-drawer-content'>
				<Box className='okr-drawer-content-inner'>
					<form className='okr-attributes-form' noValidate autoComplete='off'>
						<Box className='date-settings'>
							<DatePicker
								id={'kr-start-date'}
								value={keyData.startDate}
								handleDateChange={(date: any) => updateFormDetail(keyData, 'startDate', formatDate(new Date(date)))}
								name={''}
								showLabel={false}
								minDate={new Date()}
								maxDate={currentCycleEndDate}
								error={''}
								helperText={''}
								format='MMM d, yyyy'
								open={openCalender}
								disableToolbar={false}
								durationCycleDetail={durationCycleDetail}
								handleEndOfMonthDateSelection={(details: any) =>
									updateFormDetail(keyData, 'startDate', formatDate(new Date(details.endOfMonthDate)))
								}
							/>
							<DatePicker
								id={'kr-due-date'}
								value={keyData.dueDate}
								handleDateChange={(date: any) => updateFormDetail(keyData, 'dueDate', formatDate(new Date(date)))}
								name={''}
								showLabel={true}
								minDate={new Date()}
								maxDate={currentCycleEndDate}
								error={''}
								helperText={''}
								format='MMM d, yyyy'
								open={openCalender}
								disableToolbar={false}
								durationCycleDetail={durationCycleDetail}
								handleEndOfMonthDateSelection={(details: any) =>
									updateFormDetail(keyData, 'dueDate', formatDate(new Date(details.endOfMonthDate)))
								}
							/>
						</Box>
						<Box className='kr-measure-unit'>
							<FormLabel component='legend'>How would you like to measure the progress?</FormLabel>

							<Box display='flex'>
								{metricData.map((item: any) => {
									const { Component } = item;
									return (
										<OKRButton
											className={`measure-btn ${keyData.metricId === item.metricId ? 'active' : item.activeButton}`}
											handleClick={(event: any) => handleMetric(event, item)}
											icon={<Component />}
											text={item.name}
										/>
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
