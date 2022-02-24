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
			<>
				<Box className='radial-chart'>
					<Box className='radial-chart-area'>
						<Box className='radial-chart-ct-image'>41%</Box>
						<CircularGaugeComponent
							id='circular'
							height={'158px'}
							width={'158px'}
							tooltip={{
								//type: ['Pointer', 'Range', 'Annotation'],
								enable: true,
								showAtMousePosition: true,
								enableAnimation: false,
							}}
							background='transparent'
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
											radius='100%'
											startWidth={18}
											endWidth={18}
											color='#F4F1F8'
											opacity={0.5}
										></RangeDirective>
									</RangesDirective>
									<PointersDirective>
										<PointerDirective
											animation={{ enable: true }}
											value={33}
											radius='100%'
											color='#E3E0AF'
											pointerWidth={18}
											type='RangeBar'
											roundedCornerRadius={10}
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
							<ObjIcon />
							<Box className='okr-info'>
								<Typography variant='body2'>5000 {this.props.t('objectives')} </Typography>
							</Box>
						</ListItem>
						<ListItem className='kr-count'>
							<KrsIcon />
							<Box className='okr-info'>
								<Typography variant='body2'>1800 {this.props.t('keyResults')}</Typography>
							</Box>
						</ListItem>
						<ListItem className='member-count'>
							<IndividualIcon />
							<Box className='okr-info'>
								<Typography variant='body2'>18</Typography>
							</Box>
						</ListItem>
					</List>
				</Box>
			</>
		);
	}
}

// render(<AppleWatchGauge />, document.getElementById('sample'));
