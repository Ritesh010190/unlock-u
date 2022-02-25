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
		console.log(this.props.overAllProgress);
		return (
			<Box className='radial-chart'>
				<Box className='radial-chart-area'>
					<Box className='radial-chart-ct-image'>
						<Avatar
							className={''}
							src={this.props.loginUser.imagePath || ''}
						>
							{getUserName({
								firstName: '',
								lastName: '',
								fullName: `${this.props.loginUser.firstName} ${this.props.loginUser.lastName}`,
							})}
						</Avatar>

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
							showAtMousePosition: true,
							//annotationSettings: { template: '<div style="color:#FA989D">CircularGauge</div>', fill: 'black' },
							// fill: 'red',
							// template: '<div style="color:#fff; background: rgb(250, 152, 157);">{value}</div>',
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
										value={this.props.overAllProgress.myProgress}
										radius='120%'
										color='#FA989D'
										pointerWidth={20}
										type='RangeBar'
										roundedCornerRadius={15}
									/>
									<PointerDirective
										animation={{ enable: true }}
										value={this.props.overAllProgress.myTeamMemberProgress}
										radius='95%'
										color='#8FC3F6'
										pointerWidth={20}
										type='RangeBar'
										roundedCornerRadius={15}
									/>
									<PointerDirective
										animation={{ enable: true }}
										value={this.props.overAllProgress.myOrgMemberProgress}
										radius='70%'
										color='#6C5BFA'
										pointerWidth={20}
										type='RangeBar'
										roundedCornerRadius={15}
									/>
								</PointersDirective>
							</AxisDirective>
						</AxesDirective>
					</CircularGaugeComponent>
				</Box>
				<Box className={`radial-legend ${this.props.teamOkrProgress ? 'radial-legend-team' : ''}`}>
					<List component='ul' disablePadding>
						<ListItem>
							<Typography className='legend-color' style={{ background: '#6C5BFA' }}></Typography>
							<Typography>{this.props.overAllProgress.myProgress} %</Typography>
							<Typography variant='body2'>{this.props.t('meLabel')}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-color' style={{ background: '#8FC3F6' }}></Typography>
							<Typography>{this.props.overAllProgress.myTeamMemberProgress} %</Typography>
							<Typography variant='body2'>{this.props.t('myTeamsMemberLabel')}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-color' style={{ background: '#FA989D' }}></Typography>
							<Typography>{this.props.overAllProgress.myOrgMemberProgress}%</Typography>
							<Typography variant='body2'>{this.props.t('orgMembersLabel')}</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		);
	}
}