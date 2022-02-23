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

import { IndividualIcon, KrsIcon, ObjIcon } from '../svg/CommonSvgIcon';

export default class ProgressChart extends SampleBase {
	constructor() {
		super(...arguments);
	}
	render() {
		return (
			<Box className='org-radial-report'>
				<Typography variant='h4'>{'Infopro Learning'}</Typography>
				<Box className='radial-chart'>
					<Box className='radial-chart-area'>
						<Box className='radial-chart-ct-image'></Box>
						<CircularGaugeComponent
							id='circular'
							height={'260px'}
							width={'260px'}
							tooltip={{
								//type: ['Pointer', 'Range', 'Annotation'],
								enable: true,
								showAtMousePosition: true,
								enableAnimation: false,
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
					</Box>
				</Box>
				<Box className='org-okr-count'>
					<List className='' disablePadding>
						<ListItem className='okr-count'>
							<Typography variant='body2'>
								<ObjIcon /> 5 {this.props.t('objectives')}
							</Typography>
						</ListItem>
						<ListItem className='kr-count'>
							<Typography variant='body2'>
								<KrsIcon /> 18 {this.props.t('keyResults')}
							</Typography>
						</ListItem>
						<ListItem className='member-count'>
							<Typography variant='body2'>
								<IndividualIcon /> 6
							</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		);
	}
}

// render(<AppleWatchGauge />, document.getElementById('sample'));
