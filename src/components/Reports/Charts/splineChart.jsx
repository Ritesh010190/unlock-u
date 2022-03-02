/**
 * Sample for Area series
 */
import * as React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import {
	ChartComponent,
	SeriesCollectionDirective,
	SeriesDirective,
	Inject,
	DateTime,
	Legend,
	SplineAreaSeries,
	SplineSeries,
	Tooltip,
} from '@syncfusion/ej2-react-charts';
// import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';

/**
 * Area sample
 */
export class Line extends SampleBase {
	constructor(props) {
		super(props);
		super(...arguments);
		this.state = {
			data1: [
				{ x: new Date(2022, 0, 1), y: 14, krCount: 0, okrCount: 0, progress: 0 },
				{ x: new Date(2022, 2, 1), y: 21, krCount: 0, okrCount: 0, progress: 0 },
				{ x: new Date(2022, 5, 1), y: 21, krCount: 0, okrCount: 0, progress: 0 },
				{ x: new Date(2022, 8, 1), y: 11, krCount: 0, okrCount: 0, progress: 0 },
			],
			data2: [
				{ x: new Date(2022, 0, 1), y: 33, krCount: 0, okrCount: 0, progress: 0 },
				{ x: new Date(2022, 2, 1), y: 27, krCount: 0, okrCount: 0, progress: 0 },
				{ x: new Date(2022, 5, 1), y: 38, krCount: 0, okrCount: 0, progress: 0 },
				{ x: new Date(2022, 8, 1), y: 20, krCount: 0, okrCount: 0, progress: 0 },
			],
			data3: [
				{ x: new Date(2022, 0, 1), y: 1 },
				{ x: new Date(2022, 2, 1), y: 11 },
				{ x: new Date(2022, 5, 1), y: 21 },
				{ x: new Date(2022, 8, 1), y: 1 },
			],
		};
	}

	componentDidMount() {
		if (this.props.reportsData && this.props.reportsData.data1) {
			let createData = this.props.reportsData.data1.map((item) => {
				return {
					...item,
					x: new Date(item.date),
					y: 10,
				};
			});
			this.setState({ data1: createData });
		}
	}

	render() {
		return (
			<Box className='spline-chart'>
				<Box className='spline-chart-area'>
					<ChartComponent
						// id='charts'
						primaryXAxis={{
							title: 'WEEKS',
							valueType: 'DateTime',
							labelFormat: 'y',
							initRenderCalled: true,
							majorGridLines: { width: 0 },
							intervalType: 'Weeks',
							edgeLabelPlacement: 'Shift',
							titleStyle: {
								size: '10px',
								fontWeight: '700',
								fontStyle: 'Normal',
								fontFamily: 'Lato',
								color: '#738FB5',
							},
							labelStyle: {
								size: '12px',
								fontWeight: '700',
								fontStyle: 'Normal',
								fontFamily: 'Lato',
								color: '#738FB5',
							},
						}}
						primaryYAxis={{
							title: 'PROGRESS',
							labelFormat: '{value}%',
							lineStyle: { width: 0 },
							maximum: 50,
							interval: 10,
							majorTickLines: { width: 0 },
							minorTickLines: { width: 0 },
							titleStyle: {
								size: '10px',
								fontWeight: '700',
								fontStyle: 'Normal',
								fontFamily: 'Lato',
								color: '#738FB5',
							},
							labelStyle: {
								size: '12px',
								fontWeight: '700',
								fontStyle: 'Normal',
								fontFamily: 'Lato',
								color: '#738FB5',
							},
						}}
						load={this.load.bind(this)}
						//width={Browser.isDevice ? '100%' : '60%'}
						width={'100%'}
						height={'288px'}
						chartArea={{ border: { width: 0 } }}
						loaded={this.onChartLoad.bind(this)}
						tooltip={{
							type: ['Pointer', 'Range', 'Annotation'],
							enable: true,
							enableAnimation: false,
							annotationSettings: { template: '<div style="color:#FA989D">CircularGauge</div>', fill: 'black' },
							// fill: 'red',
							// template: '<div style="color:#fff; background: rgb(250, 152, 157);">CircularGauge</div>',
						}}
					>
						<Inject services={[SplineAreaSeries, SplineSeries, DateTime, Tooltip, Legend]} />
						<SeriesCollectionDirective>
							<SeriesDirective
								dataSource={this.props.reportsData && this.props.reportsData.myOrgMemberProgressDetails}
								xName='x'
								yName='y'
								type='Spline'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: this.props.color3,
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill={this.props.color3}
							></SeriesDirective>
							<SeriesDirective
								dataSource={this.props.reportsData && this.props.reportsData.myOrgMemberProgressDetails}
								xName='x'
								yName='y'
								opacity={0.18}
								type='SplineArea'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: this.props.color3,
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill={this.props.color3}
								border={{ color: '#FA989D' }}
							></SeriesDirective>
							<SeriesDirective
								dataSource={this.props.reportsData && this.props.reportsData.myTeamMemberProgressDetails}
								xName='x'
								yName='y'
								type='Spline'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: this.props.color2,
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill={this.props.color2}
							></SeriesDirective>
							<SeriesDirective
								dataSource={this.props.reportsData && this.props.reportsData.myTeamMemberProgressDetails}
								xName='x'
								yName='y'
								opacity={0.18}
								type='SplineArea'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: this.props.color2,
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill={this.props.color2}
							></SeriesDirective>
							<SeriesDirective
								dataSource={this.props.reportsData && this.props.reportsData.myProgressDetails}
								xName='x'
								yName='y'
								type='Spline'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: this.props.color1,
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill={this.props.color1}
							></SeriesDirective>
							<SeriesDirective
								dataSource={this.props.reportsData && this.props.reportsData.myProgressDetails}
								xName='x'
								yName='y'
								opacity={0.18}
								type='SplineArea'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: this.props.color1,
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill={this.props.color1}
							></SeriesDirective>
						</SeriesCollectionDirective>
					</ChartComponent>
				</Box>
				<Box className='chart-legend-default'>
					<List component='ul' disablePadding>
						<ListItem>
							<Typography className='legend-cirlce' style={{ background: this.props.color1 }}></Typography>
							<Typography variant='body2'>
								{!this.props.teamOkrProgress ? this.props.t('meLabel') : this.props.t('myTeamsLabel')}
							</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-cirlce' style={{ background: this.props.color2 }}></Typography>
							<Typography variant='body2'>
								{!this.props.teamOkrProgress
									? this.props.t('myTeamsMemberLabel')
									: this.props.t('mostProgressedTeamLabel')}
							</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-cirlce' style={{ background: this.props.color3 }}></Typography>
							<Typography variant='body2'>
								{!this.props.teamOkrProgress ? this.props.t('orgMembersLabel') : this.props.t('orgLabel')}
							</Typography>
						</ListItem>
					</List>
				</Box>

				{/* <Box className='org-loading'>
					<Box textAlign='center'>
						<Typography>{t('loading')}</Typography>
					</Box>
				</Box> */}
			</Box>
		);
	}
	onChartLoad(args) {
		//let chart = document.getElementById('charts');
		//chart.setAttribute('title', '');
	}
	load(args) {
		let selectedTheme = window.location.hash.split('/')[1];
		selectedTheme = selectedTheme ? selectedTheme : 'Material';
		args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, 'Dark');
	}
}
