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
					}}
					primaryYAxis={{
						title: 'ENGAGEMENT COUNT',
						maximum: this.props.progress < 90 ? this.props.progress + 10 : 100,
						interval: 5,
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
					height={'275'}
				>
					<Inject services={[ColumnSeries, Legend, Tooltip, DataLabel, LineSeries, Category]} />
					<SeriesCollectionDirective>
						<SeriesDirective
							dataSource={
								this.props.engagementData.myEngagementProgressOverall
									? this.props.engagementData.myEngagementProgressOverall
									: []
							}
							xName='month'
							yName='sales'
							type='Column'
							cornerRadius={{ bottomLeft: 0, bottomRight: 0, topLeft: 6, topRight: 6 }}
							columnWidth='0.4'
							pointColorMapping='color'
						/>
					</SeriesCollectionDirective>
				</ChartComponent>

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
			</Box>
		);
	}
}
