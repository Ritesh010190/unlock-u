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
import { SampleBase } from './sample-base';

/**
 * Area sample
 */
export class Line extends SampleBase {
	constructor(props) {
		super(props);
		super(...arguments);
	}

	render() {
		return (
			<Box className='spline-chart'>
				{this.props.dataLoaded ? (
					<Box>
						<Box className='spline-chart-area'>
							<ChartComponent
								// id='charts'
								primaryXAxis={{
									title: 'WEEKS',
									valueType: 'DateTime',
									labelFormat: 'MMM-dd',
									initRenderCalled: false,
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
									labelFormat: `${this.props.isEngagement ? '{value}' : '{value}%'}`,
									lineStyle: { width: 0 },
									minimum: 0,
									maximum: this.props.isEngagement
										? this.props.maxValueRecord.progress < 50
											? this.props.maxValueRecord.progress + 50
											: this.props.maxValueRecord.progress + 100
										: this.props.maxValueRecord.progress + 30,
									majorTickLines: { width: 0 },
									minorTickLines: { width: 0 },
									interval: (Math.ceil(this.props.maxValueRecord.progress / 100) * 100) / 5,
									desiredIntervals: 5,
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
									fill: '#292929',
									textStyle: { fontFamily: 'Lato' },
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
											fill: this.props.teamReportEngagement ? this.props.color2 : this.props.color3,
											border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
										}}
										fill={this.props.teamReportEngagement ? this.props.color2 : this.props.color3}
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
											fill: this.props.teamReportEngagement ? this.props.color2 : this.props.color3,
											border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
										}}
										fill={this.props.teamReportEngagement ? this.props.color2 : this.props.color3}
										border={{ color: '#FA989D' }}
									></SeriesDirective>

									{!this.props.isTeamReport ? (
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
												fill:
													this.props.checkedTeam && this.props.checkedTeam.length > 0
														? this.props.checkedTeam[0].backGroundColorCode
															? this.props.checkedTeam[0].backGroundColorCode
															: this.props.color2
														: this.props.teamReportEngagement
															? this.props.color3
															: this.props.color2,
												border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
											}}
											fill={
												this.props.checkedTeam && this.props.checkedTeam.length > 0
													? this.props.checkedTeam[0].backGroundColorCode
														? this.props.checkedTeam[0].backGroundColorCode
														: this.props.color2
													: this.props.teamReportEngagement
														? this.props.color3
														: this.props.color2
											}
										></SeriesDirective>
									) : (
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
									)}

									{!this.props.isTeamReport ? (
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
												fill:
													this.props.checkedTeam && this.props.checkedTeam.length > 0
														? this.props.checkedTeam[0].backGroundColorCode
															? this.props.checkedTeam[0].backGroundColorCode
															: this.props.color2
														: this.props.teamReportEngagement
															? this.props.color3
															: this.props.color2,
												border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
											}}
											fill={
												this.props.checkedTeam && this.props.checkedTeam.length > 0
													? this.props.checkedTeam[0].backGroundColorCode
														? this.props.checkedTeam[0].backGroundColorCode
														: this.props.color2
													: this.props.teamReportEngagement
														? this.props.color3
														: this.props.color2
											}
										></SeriesDirective>
									) : (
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
									)}

									{!this.props.isTeamReport ? (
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
									) : (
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
												fill:
													this.props.checkedTeam && this.props.checkedTeam.length > 0
														? this.props.checkedTeam[0].backGroundColorCode
															? this.props.checkedTeam[0].backGroundColorCode
															: this.props.color1
														: this.props.color1,
												border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
											}}
											fill={
												this.props.checkedTeam && this.props.checkedTeam.length > 0
													? this.props.checkedTeam[0].backGroundColorCode
														? this.props.checkedTeam[0].backGroundColorCode
														: this.props.color1
													: this.props.color1
											}
										></SeriesDirective>
									)}

									{!this.props.isTeamReport ? (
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
									) : (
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
												fill:
													this.props.checkedTeam && this.props.checkedTeam.length > 0
														? this.props.checkedTeam[0].backGroundColorCode
															? this.props.checkedTeam[0].backGroundColorCode
															: this.props.color1
														: this.props.color1,
												border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
											}}
											fill={
												this.props.checkedTeam && this.props.checkedTeam.length > 0
													? this.props.checkedTeam[0].backGroundColorCode
														? this.props.checkedTeam[0].backGroundColorCode
														: this.props.color1
													: this.props.color1
											}
										></SeriesDirective>
									)}
								</SeriesCollectionDirective>
							</ChartComponent>
						</Box>
						{this.props.showLegend && (
							<Box className='chart-legend-default'>
								<List component='ul' disablePadding>
									{!this.props.isTeamReport ? (
										<ListItem>
											<Typography className='legend-cirlce' style={{ background: this.props.color1 }}></Typography>
											<Typography variant='body2'>{this.props.labels[0]}</Typography>
										</ListItem>
									) : (
										<ListItem>
											<Typography
												className='legend-cirlce'
												style={{
													background:
														this.props.checkedTeam && this.props.checkedTeam.length > 0
															? this.props.checkedTeam[0].backGroundColorCode
																? this.props.checkedTeam[0].backGroundColorCode
																: this.props.color1
															: this.props.teamReportEngagement
																? this.props.color1
																: this.props.color1,
												}}
											></Typography>
											<Typography variant='body2'>{this.props.labels[0]}</Typography>
										</ListItem>
									)}
									{!this.props.isTeamReport ? (
										<ListItem>
											<Typography
												className='legend-cirlce'
												style={{
													background:
														this.props.checkedTeam && this.props.checkedTeam.length > 0
															? this.props.checkedTeam[0].backGroundColorCode
																? this.props.checkedTeam[0].backGroundColorCode
																: this.props.color2
															: this.props.teamReportEngagement
																? this.props.color3
																: this.props.color2,
												}}
											></Typography>
											<Typography variant='body2'>{this.props.labels[1]}</Typography>
										</ListItem>
									) : (
										<ListItem>
											<Typography className='legend-cirlce' style={{ background: this.props.color2 }}></Typography>
											<Typography variant='body2'>{this.props.labels[1]}</Typography>
										</ListItem>
									)}
									<ListItem>
										<Typography className='legend-cirlce' style={{ background: this.props.color3 }}></Typography>
										<Typography variant='body2'>{this.props.labels[2]}</Typography>
									</ListItem>
								</List>
							</Box>
						)}
					</Box>
				) : (
					<Box className='org-loading'>
						<Box textAlign='center'>
							<Typography>{this.props.t('loading')}</Typography>
						</Box>
					</Box>
				)}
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
