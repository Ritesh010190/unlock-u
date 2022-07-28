import React, { Fragment, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, Typography } from '@material-ui/core';
import { OKRDrawer } from './OKRDrawer';
import WeeklyTrend from './WeeklyTrend';
import { OKRButton } from './OKRButton';

export const WeeklyTrendDetails: React.FC<any> = (props) => {
	const { openWeeklyTrendDrawer, setOpenWeeklyTrendDrawer } = props;
	const { t } = useTranslation();
	const staticChartColors = ['#6CF', '#39F', '#06C', '#036'];
	const staticCategories = [
		'Week 1<br/>May 2 2022',
		'Week 2<br/>May 9 2022',
		'Week 3<br/>May 16 2022',
		'Week 4<br/>May 22 2022',
		'Week 5<br/>May 30 2022',
		'',
	];
	const chartStaticData = [
		{
			name: 'My Confidence',
			lineWidth: 1,
			color: '#6CF',
			marker: {
				enabled: true,
				symbol: 'circle',
			},
			tooltip: {
				headerFormat: '<b>{series.name}</b><br>',
				pointFormat: '{point.xLabel} - {point.type} - {point.y}%',
			},
			yAxis: 1,
			data: [
				{
					y: 0,
					xLabel: 'May 2 2022',
					type: 'Not Set',
				},
				{
					y: 20,
					xLabel: 'May 9 2022',
					type: 'Low',
				},
				{
					y: 40,
					xLabel: 'May 16 2022',
					type: 'Low',
				},
				{
					y: 89,
					xLabel: 'May 22 2022',
					type: 'High',
				},
				{
					y: 90,
					xLabel: 'May 30 2022',
					type: 'High',
				},
			],
		},
		{
			name: 'My Progress',
			lineWidth: 1,
			color: '#39F',
			marker: {
				enabled: true,
				symbol: 'circle',
			},
			tooltip: {
				headerFormat: '<b>{series.name}</b><br>',
				pointFormat: '{point.y:.2f} %',
			},
			data: [0, 45, 75, 85, 88],
		},
		{
			name: 'Avg. Team Confidence',
			lineWidth: 1,
			color: '#06C',
			marker: {
				enabled: true,
				symbol: 'circle',
			},
			tooltip: {
				headerFormat: '<b>{series.name}</b><br>',
				pointFormat: '{point.xLabel} - {point.type} - {point.y}%',
			},
			yAxis: 1,
			data: [
				{
					y: 0,
					xLabel: 'May 2 2022',
					type: 'Not Set',
				},
				{
					y: 35,
					xLabel: 'May 9 2022',
					type: 'Medium',
				},
				{
					y: 80,
					xLabel: 'May 16 2022',
					type: 'High',
				},
				{
					y: 90,
					xLabel: 'May 22 2022',
					type: 'High',
				},
				{
					y: 92,
					xLabel: 'May 30 2022',
					type: 'High',
				},
			],
			// data: [0, 35, 80, 90, 92],
		},
		{
			name: 'Avg. Team Progress',
			lineWidth: 1,
			color: '#036',
			marker: {
				enabled: true,
				symbol: 'circle',
			},
			tooltip: {
				headerFormat: '<b>{series.name}</b><br>',
				pointFormat: '{point.y:.2f} %',
			},
			data: [0, 30, 90, 95, 98],
		},
	];
	const [zoomTypeValue, setZoomTypeValue] = useState<String>('1M');
	const [chartData, setChartData] = useState<any>([]);
	const [categories, setCategories] = useState<any>([]);
	const [chartColors, setChartColors] = useState<any>([]);

	useEffect(() => {
		// console.log('useEffect ===>', zoomTypeValue);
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

	const generateCategories = (zoomValue: String) => {
		// console.log('generateCategories ===>', zoomValue);
		if (zoomValue === '1W') {
			return ['May 2 2022', 'May 3 2022', 'May 4 2022', 'May 5 2022', 'May 6 2022'];
		} else if (zoomValue === '1M') {
			return staticCategories;
		} else if (zoomValue === '3M') {
			return staticCategories;
		}
	};
	const generateSeriesData = (zoomValue: String) => {
		// console.log('generateSeriesData ===>', zoomValue);
		if (zoomValue === '1W') {
			return chartStaticData;
		} else if (zoomValue === '1M') {
			return chartStaticData;
		} else if (zoomValue === '3M') {
			return chartStaticData;
		}
	};

	const handleDrawerClose = (event: any) => {
		event.preventDefault();
		event.stopPropagation();
		setOpenWeeklyTrendDrawer({ open: false, data: '' });
	};

	const handleZoomClick = (event: any, zoomType: String) => {
		event.preventDefault();
		event.stopPropagation();
		setZoomTypeValue(zoomType || '1W');
	};

	return (
		<Fragment>
			<OKRDrawer
				open={openWeeklyTrendDrawer?.open || true}
				transitionDuration={{ enter: 500, exit: 1000 }}
				drawerClassName={'main-drawer-panel main-drawer-titlepanel drawer-no-footer'}
				headerTitle={'Key Result Weekly Trend'}
				children={
					<Fragment>
						<Box padding={5}>
							<Box className='my-chart-class'>
								<Box>
									<Typography>Zoom: </Typography>
									<OKRButton text={'1W'} title={'1 Week'} handleClick={(event: any) => handleZoomClick(event, '1W')} />
									<OKRButton text={'1M'} title={'1 Month'} handleClick={(event: any) => handleZoomClick(event, '1M')} />
									<OKRButton
										text={'3M'}
										title={'3 Months'}
										handleClick={(event: any) => handleZoomClick(event, '3M')}
									/>
								</Box>
								<Box>Date FIlter</Box>
							</Box>
							{chartData && chartData.length && (
								<WeeklyTrend categories={categories} chartData={chartData} chartColors={chartColors} />
							)}
						</Box>
					</Fragment>
				}
				moreButton={false}
				handleDrawerClose={(event: any) => handleDrawerClose(event)}
				handleSaveClick={(event: any) => handleDrawerClose(event)}
				handleCancelClick={(event: any) => handleDrawerClose(event)}
				hideDefaultButton={true}
				isAnyDrawerOpened={props.isAnyDrawerOpened}
				appDrawerInfo={props.appDrawerInfo}
			/>
		</Fragment>
	);
};
