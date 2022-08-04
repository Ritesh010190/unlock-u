import React, { Fragment, useEffect, useState } from 'react';
// import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRDrawer } from './OKRDrawer';
import WeeklyTrend from './WeeklyTrend';
import { OKRButton } from './OKRButton';
import ReactDateRangePicker from './ReactDateRangePicker';
import chartStaticDetails from './WeeklyTrendStaticData.json';
import moment from 'moment';
import { getDueDays } from '../../config/utils';
import { Enums } from '../../config/enums';
import { KrTrendContributors } from './KrTrendContributors';
import { getLocalStorageItem } from '../../services/StorageService';

export const WeeklyTrendDetails = (props) => {
	// console.log('WeeklyTrendDetails props ===> ', props, props?.getWeeklyTrendDetails);
	const { t, openWeeklyTrendDrawer, setOpenWeeklyTrendDrawer, userSelectedCycle, getWeeklyTrendDetails } = props;
	// console.log('userSelectedCycle ===> ', userSelectedCycle);
	// console.log('openWeeklyTrendDrawer ===> ', openWeeklyTrendDrawer);
	const { okr, type, confidenceValue } = openWeeklyTrendDrawer?.data || {};
	const cycleId = getLocalStorageItem('cycleId') || 0;
	// console.log('openWeeklyTrendDrawer Details ===> ', okr, type, confidenceValue);
	// const { t } = useTranslation();
	const staticChartColors = ['#2BEDE1', '#9F9CF5', '#FF9BE9', '#EA9246'];
	const [zoomTypeValue, setZoomTypeValue] = useState('1M');
	const [chartData, setChartData] = useState([]);
	const [categories, setCategories] = useState([]);
	const [chartColors, setChartColors] = useState([]);
	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [dueDaysDiff, setDueDaysDiff] = useState(0);

	useEffect(() => {
		const { auditReportDetails, weeklyTrendContributors } = chartStaticDetails?.APIResp?.entity || {};
		convertAPIRespForChart(auditReportDetails);
		convertAPIRespForContributor(weeklyTrendContributors);
		/*
		const requestPayload = {
			goalKeyId: okr?.goalKeyId || 0,
			cycle: cycleId || 0,
		};
		///okr/api/Report/AuditWeeklyTrend?goalKeyId=22243&cycle=822
		getWeeklyTrendDetails(requestPayload)
			.then((resp) => {
				console.log('getWeeklyTrendDetails ===>', resp);
				if (resp && resp?.status && resp?.status === 200) {
					// const { entity } = resp;
					// const { auditReportDetails, weeklyTrendContributors } = entity || {};
					// convertAPIRespForChart(auditReportDetails);
					// convertAPIRespForContributor(weeklyTrendContributors);
				}
			})
			.catch((error) => {
				console.log(error);
			});
		*/
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [chartStaticDetails]);

	useEffect(() => {
		if (zoomTypeValue === '1W') {
			setChartData(generateSeriesData(zoomTypeValue));
			setCategories(generateCategories(zoomTypeValue));
			setChartColors(staticChartColors);
		} else if (zoomTypeValue === '1M') {
			setChartData(generateSeriesData(zoomTypeValue));
			setCategories(generateCategories(zoomTypeValue));
			setChartColors(staticChartColors);
		} else if (zoomTypeValue === '3M') {
			setChartData(generateSeriesData(zoomTypeValue));
			setCategories(generateCategories(zoomTypeValue));
			setChartColors(staticChartColors);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [zoomTypeValue]);

	const generateCategories = (zoomValue) => {
		if (zoomValue === '1W') {
			return chartStaticDetails[zoomValue]?.categoriesData;
		} else if (zoomValue === '1M') {
			return chartStaticDetails[zoomValue]?.categoriesData;
		} else if (zoomValue === '3M') {
			return chartStaticDetails[zoomValue]?.categoriesData;
		}
	};
	const generateSeriesData = (zoomValue) => {
		// console.log('generateSeriesData ===>', zoomValue);
		if (zoomValue === '1W') {
			return chartStaticDetails[zoomValue]?.chartData;
		} else if (zoomValue === '1M') {
			return chartStaticDetails[zoomValue]?.chartData;
		} else if (zoomValue === '3M') {
			return chartStaticDetails[zoomValue]?.chartData;
		}
	};

	const handleDrawerClose = (event) => {
		event.preventDefault();
		event.stopPropagation();
		setOpenWeeklyTrendDrawer({ open: false, data: '' });
	};

	const handleZoomClick = (event, zoomType) => {
		event.preventDefault();
		event.stopPropagation();
		setZoomTypeValue(zoomType || '1W');
	};

	const convertAPIRespForChart = (auditReportDetails) => {
		console.log(auditReportDetails);
		// setChartData();
		// setCategories();
		// setChartColors(staticChartColors);
	};
	const convertAPIRespForContributor = (weeklyTrendContributors) => {
		console.log(weeklyTrendContributors);
	};

	return (
		<Fragment>
			<OKRDrawer
				open={openWeeklyTrendDrawer?.open || true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				drawerClassName={'main-drawer-panel main-drawer-titlepanel drawer-no-footer'}
				headerTitle={'Key Result Weekly Trend'}
				children={
					<Box className='drawer-inner-content'>
						<Box className='drawer-content-panel okr-drawer-form-area kr-weekly-trends-area'>
							<KrTrendContributors {...props} />
							<Box className='wt-chart-info'>
								<Typography variant='subtitle1'>{t('wtZoomInfoText')}</Typography>
								<Typography variant='subtitle2'>{t('wtUpdatedOn')}</Typography>
							</Box>
							<Box className='weekly-trends-chart-area'>
								<Box className='weekly-trends-chart-top' style={{ display: 'none' }}>
									<Box className='weekly-trends-zoom-filter'>
										<Typography variant='subtitle2'>{t('zoomLabel')}:</Typography>
										<Box>
											<OKRButton
												className={zoomTypeValue === '1W' ? 'active' : ''}
												text={'1W'}
												title={'1 Week'}
												handleClick={(event) => handleZoomClick(event, '1W')}
											/>
											<OKRButton
												className={zoomTypeValue === '1M' ? 'active' : ''}
												text={'1M'}
												title={'1 Month'}
												handleClick={(event) => handleZoomClick(event, '1M')}
											/>
											<OKRButton
												className={zoomTypeValue === '3M' ? 'active' : ''}
												text={'3M'}
												title={'3 Months'}
												handleClick={(event) => handleZoomClick(event, '3M')}
											/>
										</Box>
									</Box>

									<Box className='weekly-trends-date-filter'>
										<ReactDateRangePicker
											type={'WeeklyTrend'}
											currentCycleEndDate={new Date(okr?.dueDate || new Date())}
											startDateValue={okr.startDate}
											endDateValue={okr.dueDate}
											minimumDate={new Date(okr?.startDate || new Date())}
											maximumDate={new Date(okr?.dueDate || new Date())}
											handleDateSelection={(range, start, end, selectionType, isCycleChanged) => {
												if (selectionType === 'range') {
													const startDt = moment(start);
													const endDt = moment(end);
													const daysDiff = getDueDays(startDt, endDt);
													setDueDaysDiff(daysDiff);
												}
												setSelectedDateRange(range);
												// dateChangeHandler(range, start, end, selectionType);
												console.log(range, start, end, selectionType);
											}}
											bottomChildComponent={
												userSelectedCycle?.cycleStatus === Enums.FUTURE_CYCLE_ID ? (
													<>{`${dueDaysDiff} ${dueDaysDiff > 1 ? 'days' : 'day'} term`}</>
												) : (
													<>{`Due in ${dueDaysDiff} ${dueDaysDiff > 1 ? 'days' : 'day'}`}</>
												)
											}
											allCycleDetails={[]}
											dueDaysDiff={dueDaysDiff}
											setDueDaysDiff={setDueDaysDiff}
											isCurrentCycle={userSelectedCycle}
											selectedDateRange={selectedDateRange}
											setSelectedDateRange={setSelectedDateRange}
											numberOfCalendars={Enums.TWO}
											isDateRangeTextFieldVisible={false}
											isOnlyDueDateVisible={false}
											isCycleVisible={false}
											isEndOfMonthVisible={false}
										/>
									</Box>
								</Box>

								{chartData && chartData.length && (
									<WeeklyTrend categories={categories} chartData={chartData} chartColors={chartColors} />
								)}
							</Box>
						</Box>
					</Box>
				}
				moreButton={false}
				handleDrawerClose={(event) => handleDrawerClose(event)}
				handleSaveClick={(event) => handleDrawerClose(event)}
				handleCancelClick={(event) => handleDrawerClose(event)}
				hideDefaultButton={true}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
		</Fragment>
	);
};
