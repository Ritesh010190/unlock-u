import { render } from 'react-dom';
import * as React from 'react';
import { Box, List, ListItem, Typography, Avatar } from '@material-ui/core';
import {
	GaugeTooltip,
	CircularGaugeComponent,
	AxesDirective,
	AxisDirective,
	Inject,
	Annotations,
	PointersDirective,
	PointerDirective,
	RangesDirective,
	RangeDirective,
} from '@syncfusion/ej2-react-circulargauge';
import { SampleBase } from './sample-base';
import { OrgIcon } from '../svg/CommonSvgIcon';
import { getUserName } from '../../../config/utils';

export default class RadialChart extends SampleBase {
	constructor(props) {
		super(props);
		super(...arguments);
	}

	render() {
		console.log(this.props.checkedTeam);
		return (
			<Box className='radial-chart'>
				<Box className='radial-chart-area'>
					<Box className='radial-chart-ct-image'>
						{!this.props.teamOkrProgress ? (
							<Avatar className={''} src={this.props.loginUser.imagePath || ''}>
								{getUserName({
									firstName: '',
									lastName: '',
									fullName: `${this.props.loginUser.firstName} ${this.props.loginUser.lastName}`,
								})}
							</Avatar>
						) : this.props.checkedTeam.length && this.props.checkedTeam[0].teamId && this.props.checkedTeam[0].teamLogo ? (
							<Avatar className={''} src={this.props.checkedTeam[0].teamLogo}></Avatar>
						) : (
							<OrgIcon />
						)}

						{/* for team report */}
						{/* <OrgIcon /> */}
					</Box>
					<CircularGaugeComponent
						id='circular'
						height={'260px'}
						width={'260px'}
						tooltip={{
							//type: ['Pointer', 'Range', 'Annotation'],
							enable: true,
							enableAnimation: false,
							showAtMousePosition: false,
							//annotationSettings: { template: '<div style="color:#FA989D">CircularGauge</div>', fill: 'black' },
							// fill: 'red',
							// external css is not working
							template:
								'<div className="tooltip-template" style="background:rgba(78, 78, 87, 0.9);color:#fff;padding:1px 8px;border-radius:2px;font-size:12px;border:1px solid rgba(255,255,255,0.3);box-shadow :0px 0px 10px rgba(0,0,0,0.5)">${value}%</div>',
						}}
					>
						<Inject services={[Annotations, GaugeTooltip]} />
						<AxesDirective>
							<AxisDirective
								startAngle={0}
								endAngle={360}
								minimum={0}
								maximum={100}
								lineStyle={{ width: 0 }}
								labelStyle={{
									font: {
										size: '0px',
										color: 'white',
									},
									position: 'Inside',
									useRangeColor: true,
								}}
								majorTicks={{ height: 0 }}
								minorTicks={{ height: 0 }}
								//tooltip='sw'
							>
								<RangesDirective>
									<RangeDirective
										start={0}
										end={100}
										radius='120%'
										startWidth={20}
										endWidth={20}
										color='#F4F1F8'
										opacity={0.5}
									></RangeDirective>
									<RangeDirective
										start={0}
										end={100}
										radius='95%'
										startWidth={20}
										endWidth={20}
										color='#F4F1F8'
										opacity={0.5}
									></RangeDirective>
									<RangeDirective
										start={0}
										end={100}
										radius='70%'
										startWidth={20}
										endWidth={20}
										color='#F4F1F8'
										opacity={0.5}
									></RangeDirective>
								</RangesDirective>
								<PointersDirective>
									<PointerDirective
										animation={{ enable: true }}
										value={this.props.overAllProgress.myOrgMemberProgress}
										radius='120%'
										color={this.props.color3}
										pointerWidth={20}
										type='RangeBar'
										roundedCornerRadius={this.props.overAllProgress.myOrgMemberProgress !== 100 ? 15 : 0}
									/>
									<PointerDirective
										animation={{ enable: true }}
										value={this.props.overAllProgress.myTeamMemberProgress}
										radius='95%'
										color={
											this.props.checkedTeam && this.props.checkedTeam.length > 0
												? this.props.checkedTeam[0].backGroundColorCode
													? this.props.checkedTeam[0].backGroundColorCode
													: this.props.color2
												: this.props.color2
										}
										pointerWidth={20}
										type='RangeBar'
										roundedCornerRadius={this.props.overAllProgress.myTeamMemberProgress !== 100 ? 15 : 0}
									/>
									<PointerDirective
										animation={{ enable: true }}
										value={this.props.overAllProgress.myProgress}
										radius='70%'
										color={this.props.color1}
										pointerWidth={20}
										type='RangeBar'
										roundedCornerRadius={this.props.overAllProgress.myProgress !== 100 ? 15 : 0}
									/>
								</PointersDirective>
							</AxisDirective>
						</AxesDirective>
					</CircularGaugeComponent>
				</Box>
				<Box className={`radial-legend ${this.props.teamOkrProgress ? 'radial-legend-team' : ''}`}>
					<List component='ul' disablePadding>
						<ListItem>
							<Typography className='legend-color' style={{ background: this.props.color1 }}></Typography>
							<Typography>{this.props.overAllProgress.myProgress}%</Typography>
							<Typography variant='body2'>{this.props.labels[0]}</Typography>
						</ListItem>
						<ListItem>
							<Typography
								className='legend-color'
								style={{
									background:
										this.props.checkedTeam && this.props.checkedTeam.length > 0
											? this.props.checkedTeam[0].backGroundColorCode
											: this.props.color2,
								}}
							></Typography>
							<Typography>{this.props.overAllProgress.myTeamMemberProgress}%</Typography>
							<Typography variant='body2'>{this.props.labels[1]}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-color' style={{ background: this.props.color3 }}></Typography>
							<Typography>{this.props.overAllProgress.myOrgMemberProgress}%</Typography>
							<Typography variant='body2'>{this.props.labels[2]}</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		);
	}
}
