import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { Box, List, ListItem, Typography } from '@material-ui/core';
import {
	Category,
	ChartComponent,
	ColumnSeries,
	DataLabel,
	Inject,
	Legend,
	LineSeries,
	SeriesCollectionDirective,
	SeriesDirective,
	Tooltip,
} from '@syncfusion/ej2-react-charts';
export class CombinationChart extends React.Component {
	constructor() {
		super(...arguments);
	}
	render() {
		return (
			<Box className='column-chart'>
				<ChartComponent
					id='charts'
					primaryXAxis={{
						valueType: 'Category',
						visible: false,
						columnIndex: 1,
					}}
					tooltip={{
						enable: true,
						enableAnimation: false,
						showAtMousePosition: true,
						fill: '#292929',
						textStyle: { fontFamily: 'Lato' },
					}}
					primaryYAxis={{
						title: 'ENGAGEMENT COUNT',
						interval: Math.round(this.props.progress / 3),
						enableScrollbarOnZooming: true,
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
					height={'245'}
					opacity={1}
				>
					<Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category]} />
					<SeriesCollectionDirective>
						<SeriesDirective
							dataSource={this.props.engagementDataOverall ? this.props.engagementDataOverall : []}
							xName='month'
							yName='sales'
							type='Column'
							cornerRadius={{ bottomLeft: 0, bottomRight: 0, topLeft: 6, topRight: 6 }}
							columnWidth='0.4'
							pointColorMapping='color'
							marker={{
								dataLabel: {
									visible: true,
									position: 'Outer',
									font: { fontWeight: '600', color: '#000' },
								},
							}}
						/>
					</SeriesCollectionDirective>
				</ChartComponent>

				<Box className='chart-legend-default'>
					<List component='ul' disablePadding>
						<ListItem>
							<Typography className='legend-cirlce' style={{ background: this.props.color1 }}></Typography>
							<Typography variant='body2'>{this.props.labels[0]}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-cirlce' style={{ background: this.props.color2 }}></Typography>
							<Typography variant='body2'>{this.props.labels[1]}</Typography>
						</ListItem>
						<ListItem>
							<Typography className='legend-cirlce' style={{ background: this.props.color3 }}></Typography>
							<Typography variant='body2'>{this.props.labels[2]}</Typography>
						</ListItem>
					</List>
				</Box>
			</Box>
		);
	}
}
