/**
 * Sample for Area series
 */
import * as React from 'react';
import { Box } from '@material-ui/core';
import {
	ChartComponent,
	SeriesCollectionDirective,
	SeriesDirective,
	Inject,
	DateTime,
	Legend,
	LineSeries,
} from '@syncfusion/ej2-react-charts';
import { Browser } from '@syncfusion/ej2-base';
import { SampleBase } from './sample-base';
export let data1 = [
	{ x: new Date(2002, 0, 1), y: 10 },
	{ x: new Date(2003, 0, 1), y: 29 },
	{ x: new Date(2004, 0, 1), y: 33 },
	{ x: new Date(2005, 0, 1), y: 40 },
];
export let data2 = [
	{ x: new Date(2002, 0, 1), y: 15 },
	{ x: new Date(2003, 0, 1), y: 27 },
	{ x: new Date(2004, 0, 1), y: 38 },
	{ x: new Date(2005, 0, 1), y: 20 },
];
export let data3 = [
	{ x: new Date(2002, 0, 1), y: 4 },
	{ x: new Date(2003, 0, 1), y: 35 },
	{ x: new Date(2004, 0, 1), y: 21 },
	{ x: new Date(2005, 0, 1), y: 46 },
];
const SAMPLE_CSS = `
     .control-fluid {
         padding: 0px !important;
     }`;
/**
 * Area sample
 */
export class Line extends SampleBase {
	render() {
		return (
			<Box className='control-pane'>
				<style>{SAMPLE_CSS}</style>
				<Box className='control-section'>
					<ChartComponent
						id='charts'
						primaryXAxis={{
							title: 'WEEKS',
							valueType: 'DateTime',
							labelFormat: 'y',
							majorGridLines: { width: 0 },
							intervalType: 'Years',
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
							labelFormat: '{value}%',
							lineStyle: { width: 0 },
							maximum: 50,
							interval: 10,
							majorTickLines: { width: 0 },
							minorTickLines: { width: 0 },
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
						height={'300px'}
						chartArea={{ border: { width: 0 } }}
						loaded={this.onChartLoad.bind(this)}
					>
						<Inject services={[LineSeries, DateTime, Legend]} />
						<SeriesCollectionDirective>
							<SeriesDirective
								dataSource={data1}
								xName='x'
								yName='y'
								type='Line'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: '#FA989D',
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill='#FA989D'
							></SeriesDirective>
							<SeriesDirective
								dataSource={data2}
								xName='x'
								yName='y'
								type='Line'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: '#8FC3F6',
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill='#8FC3F6'
							></SeriesDirective>
							<SeriesDirective
								dataSource={data3}
								xName='x'
								yName='y'
								type='Line'
								width={2}
								marker={{
									visible: true,
									width: 10,
									height: 10,
									fill: '#6C5BFA',
									border: { width: 2, color: 'rgba(255, 255, 255, 0.6)' },
								}}
								fill='#6C5BFA'
							></SeriesDirective>
						</SeriesCollectionDirective>
					</ChartComponent>
				</Box>
			</Box>
		);
	}
	onChartLoad(args) {
		let chart = document.getElementById('charts');
		chart.setAttribute('title', '');
	}
	load(args) {
		let selectedTheme = window.location.hash.split('/')[1];
		selectedTheme = selectedTheme ? selectedTheme : 'Material';
		args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, 'Dark');
	}
}
