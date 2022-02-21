import * as React from 'react';
import * as ReactDOM from 'react-dom';
import {
	ChartComponent,
	SeriesCollectionDirective,
	SeriesDirective,
	Inject,
	Legend,
	Category,
	Tooltip,
	DataLabel,
	LineSeries,
	StackingColumnSeries,
} from '@syncfusion/ej2-react-charts';
export class CombinationChart extends React.Component {
	constructor() {
		super(...arguments);
		this.series = [
			{
				type: 'StackingColumn',
				dataSource: [
					{ x: '2014', y: 111.1 },
					{ x: '2015', y: 127.3 },
					{ x: '2016', y: 143.4 },
					{ x: '2017', y: 159.9 },
				],
				xName: 'x',
				width: 2,
				fill: '#FF0000',
				yName: 'y',
				stackingGroup: 'UK',
			},
			{
				type: 'StackingColumn',
				dataSource: [
					{ x: '2014', y: 66.1 },
					{ x: '2015', y: 79.3 },
					{ x: '2016', y: 91.3 },
					{ x: '2017', y: 102.4 },
				],
				xName: 'x',
				width: 2,
				yName: 'y',
				stackingGroup: 'UK',
				fill: '#FF9401',
			},
			{
				type: 'StackingColumn',
				dataSource: [
					{ x: '2014', y: 66.1 },
					{ x: '2015', y: 79.3 },
					{ x: '2016', y: 91.3 },
					{ x: '2017', y: 102.4 },
				],
				xName: 'x',
				width: 2,
				yName: 'y',
				stackingGroup: 'UK',
				fill: '#07A363',
			},
			{
				type: 'StackingColumn',
				dataSource: [
					{ x: '2014', y: 76.9 },
					{ x: '2015', y: 99.5 },
					{ x: '2016', y: 121.7 },
					{ x: '2017', y: 142.5 },
				],
				xName: 'x',
				width: 2,
				yName: 'y',
				stackingGroup: 'Germany',
				fill: '#FF0000',
			},
			{
				type: 'StackingColumn',
				dataSource: [
					{ x: '2014', y: 66.1 },
					{ x: '2015', y: 79.3 },
					{ x: '2016', y: 91.3 },
					{ x: '2017', y: 102.4 },
				],
				xName: 'x',
				width: 2,
				yName: 'y',
				stackingGroup: 'Germany',
				fill: '#FF9401',
			},
			{
				type: 'StackingColumn',
				dataSource: [
					{ x: '2014', y: 76.9 },
					{ x: '2015', y: 99.5 },
					{ x: '2016', y: 121.7 },
					{ x: '2017', y: 142.5 },
				],
				xName: 'x',
				width: 2,
				yName: 'y',
				stackingGroup: 'Germany',
				fill: '#07A363',
			},
		];
		this.primaryxAxis = {
			majorGridLines: { width: 0 },
			minorGridLines: { width: 0 },
			majorTickLines: { width: 0 },
			minorTickLines: { width: 0 },
			interval: 1,
			lineStyle: { width: 0 },
			valueType: 'Category',
			title: 'Team members',
		};
		this.primaryyAxis = {
			lineStyle: { width: 0 },
			majorTickLines: { width: 0 },
			majorGridLines: { width: 1 },
			minorGridLines: { width: 1 },
			minorTickLines: { width: 0 },
			labelFormat: '{value}B',
			title: 'OKRs Count',
		};
		this.marker = { visible: false, width: 10, opacity: 0.6, height: 10 };
	}
	render() {
		return (
			<ChartComponent
				id='charts'
                tooltip={{enable: true}}
				primaryXAxis={this.primaryxAxis}
				series={this.series}
				primaryYAxis={this.primaryyAxis}
				title='Annual Growth GDP in France'
			>
				<Inject services={[StackingColumnSeries, LineSeries, Legend, Tooltip, DataLabel, Category]} />
			</ChartComponent>
		);
	}
}
