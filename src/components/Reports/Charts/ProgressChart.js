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
	constructor(props) {
		super(props);
		super(...arguments);
	}
	render() {
		return (
			<>
				<Box className='radial-chart'>
					<Box className='radial-chart-area'>
						<Box className='radial-chart-ct-image'>{this.props.progress}%</Box>
						<CircularGaugeComponent
							//id='circular'
							height={'158px'}
							width={'158px'}
							tooltip={{
								//type: ['Pointer', 'Range', 'Annotation'],
								enable: true,
								showAtMousePosition: false,
								enableAnimation: false,
								template:
									'<div className="tooltip-template" style="background:rgba(78, 78, 87, 0.9);color:#fff;padding:1px 8px;border-radius:2px;font-size:12px;border:1px solid rgba(255,255,255,0.3);box-shadow :0px 0px 10px rgba(0,0,0,0.5)">${value}%</div>',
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
								>
									<RangesDirective>
										<RangeDirective
											start={0}
											end={100}
											radius='100%'
											startWidth={18}
											endWidth={18}
											color='#F4F1F8'
											opacity={this.props.opacity}
										></RangeDirective>
									</RangesDirective>
									<PointersDirective>
										<PointerDirective
											animation={{ enable: true }}
											value={this.props.progress}
											radius='100%'
											color={this.props.progressColor}
											pointerWidth={18}
											type='RangeBar'
											roundedCornerRadius={this.props.progress !== 100 ? 10 : 0}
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
								<Typography variant='body2'>
									{this.props.okrCount} {this.props.t('objectives')}
								</Typography>
							</Box>
						</ListItem>
						<ListItem className='kr-count'>
							<KrsIcon />
							<Box className='okr-info'>
								<Typography variant='body2'>
									{this.props.krCount} {this.props.t('keyResults')}
								</Typography>
							</Box>
						</ListItem>
						<ListItem className='member-count'>
							<IndividualIcon />
							<Box className='okr-info'>
								<Typography variant='body2'>{this.props.memberCount}</Typography>
							</Box>
						</ListItem>
					</List>
				</Box>
			</>
		);
	}
}

// render(<AppleWatchGauge />, document.getElementById('sample'));
