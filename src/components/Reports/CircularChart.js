import * as React from 'react';
import { Box, List, ListItem, Typography } from '@material-ui/core';
/**
 * Dynamic gauge
 */
//tslint:disable

import {
	GaugeTooltip,
	CircularGaugeComponent,
	AxesDirective,
	AxisDirective,
	Inject,
	Annotations,
	AnnotationDirective,
	PointersDirective,
	PointerDirective,
	RangesDirective,
	RangeDirective,
	Legend,
} from '@syncfusion/ej2-react-circulargauge';
import { SampleBase } from './sample-base';

export class CircularChart extends SampleBase {
	// load1(args) {
	// 	let selectedTheme = window.location.hash.split('/')[1];
	// 	selectedTheme = selectedTheme ? selectedTheme : 'Material';
	// 	args.gauge.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1))
	// 		.replace(/-dark/i, 'Dark')
	// 		.replace(/contrast/i, 'Contrast');
	// 	if (selectedTheme === 'highcontrast') {
	// 		args.gauge.axes[0].annotations[0].content =
	// 			'<div id="annotation5"><img style="width:17px;height:17px;margin-left:1px" /></div>';
	// 	}
	// }
	// load2(args) {
	// 	let selectedTheme = window.location.hash.split('/')[1];
	// 	selectedTheme = selectedTheme ? selectedTheme : 'Material';
	// 	args.gauge.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1))
	// 		.replace(/-dark/i, 'Dark')
	// 		.replace(/contrast/i, 'Contrast');
	// 	if (selectedTheme === 'highcontrast') {
	// 		args.gauge.axes[0].annotations[0].content =
	// 			'<div id="annotation5"><img style="width:15px;height:15px;;margin-left:1px" /></div>';
	// 	}
	// }
	// load3(args) {
	// 	let selectedTheme = window.location.hash.split('/')[1];
	// 	selectedTheme = selectedTheme ? selectedTheme : 'Material';
	// 	args.gauge.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1))
	// 		.replace(/-dark/i, 'Dark')
	// 		.replace(/contrast/i, 'Contrast');
	// 	if (selectedTheme === 'highcontrast') {
	// 		args.gauge.axes[0].annotations[0].content =
	// 			'<div id="annotation5"><img style="width:17px;height:17px;;margin-top:-2px" /></div>';
	// 	}
	// }

	render() {
		return (
			<Box className='circular-chart'>
				<CircularGaugeComponent
					id='circular'
					height={'260px'}
					width={'260px'}
					tooltip={{
						type: ['Pointer', 'Range', 'Annotation'],
						enable: true,
						enableAnimation: false,
						annotationSettings: { template: '<div>CircularGauge</div>' },
						rangeSettings: { fill: 'yellow' },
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
									fontWeight: 'Roboto',
									fontStyle: 'Regular',
									size: '0px',
									color: 'white',
								},
								position: 'Inside',
								useRangeColor: true,
							}}
							majorTicks={{ height: 0 }}
							minorTicks={{ height: 0 }}
							tooltip='sw'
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
									type='Marker'
									value={25}
									markerShape='Image'
									//radius='90%'
									imageUrl='https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/2cae35e2-ba69-44bd-9d59-91875e3e3bd7.jpg'
									radius='0'
									markerWidth={60}
									markerHeight={60}
									roundedCornerRadius={60}
								/>
								<PointerDirective
									animation={{ enable: true }}
									value={43}
									radius='120%'
									color='#FA989D'
									pointerWidth={20}
									type='RangeBar'
									roundedCornerRadius={15}
								/>
								<PointerDirective
									animation={{ enable: true }}
									value={33}
									radius='95%'
									color='#8FC3F6'
									pointerWidth={20}
									type='RangeBar'
									roundedCornerRadius={15}
								/>
								<PointerDirective
									animation={{ enable: true }}
									value={33}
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
				<Box className='circular-legend'>
					<List component='ul' disablePadding>
						<ListItem>
							<Typography className='legend-color' style={{ background: '#6C5BFA' }}></Typography>
							<Typography>38.50%</Typography>
							<Typography variant='body2'>{this.props.t('meLabel')}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-color' style={{ background: '#8FC3F6' }}></Typography>
							<Typography>33%</Typography>
							<Typography variant='body2'>{this.props.t('myTeamsMemberLabel')}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-color' style={{ background: '#FA989D' }}></Typography>
							<Typography>42%</Typography>
							<Typography variant='body2'>{this.props.t('orgMembersLabel')}</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		);
	}
}

// render(<AppleWatchGauge />, document.getElementById('sample'));
