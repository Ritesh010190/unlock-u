/**
 * Sample for Area series
 */
import * as React from 'react';
import { HeatMapComponent, Legend, Tooltip } from '@syncfusion/ej2-react-heatmap';
import { Inject } from '@syncfusion/ej2-react-heatmap';
import { Adaptor, ITooltipEventArgs } from '@syncfusion/ej2-react-heatmap';
import { SampleBase } from './sample-base';
const SAMPLE_CSS = `
     .control-fluid {
         padding: 0px !important;
     }`;
/**
 * Area sample
 */
export class HeatChart extends SampleBase {
	constructor() {
		super();
		this.defaultTableDataSource = [
			[73, 39, 26, 39, 94, 0],
			[93, 58, 53, 38, 26, 68],
			[99, 28, 22, 4, 66, 90],
			[14, 26, 97, 69, 69, 3],
			[7, 46, 47, 47, 88, 6],
			[41, 55, 73, 23, 3, 79],
			[56, 69, 21, 86, 3, 33],
			[45, 7, 53, 81, 95, 79],
			[60, 77, 74, 68, 88, 51],
			[25, 25, 10, 12, 78, 14],
			[25, 56, 55, 58, 12, 82],
			[74, 33, 88, 23, 86, 59],
		];
	}
	render() {
		return (
			<div className='control-pane'>
				<style>{SAMPLE_CSS}</style>
				<div className='control-section'>
					<HeatMapComponent
						titleSettings={{
							text: 'Sales Revenue per Employee (in 1000 US$)',
							textStyle: {
								size: '15px',
								fontWeight: '500',
								fontStyle: 'Normal',
								fontFamily: 'Segoe UI',
							},
						}}
						xAxis={{
							labels: [
								'Nancy',
								'Andrew',
								'Janet',
								'Margaret',
								'Steven',
								'Michael',
								'Robert',
								'Laura',
								'Anne',
								'Paul',
								'Karin',
								'Mario',
							],
						}}
						yAxis={{
							labels: ['Mon', 'Tues', 'Wed', 'Thurs', 'Fri', 'Sat'],
						}}
						paletteSettings={{
							palette: [
								{ value: 0, color: '#C06C84' },
								{ value: 50, color: '#6C5B7B' },
								{ value: 100, color: '#355C7D' },
							],
							type: 'Gradient',
						}}
						dataSource={this.defaultTableDataSource}
						cellSettings={{
							textStyle: {
								color: '#000000',
								fontFamily: 'SegoeUI',
								size: '14px',
								fontWeight: '600',
								textAlignment: 'Far',
								textOverflow: 'Wrap',
							},
							border: {
								radius: 0,
								width: 1,
								color: 'white',
							},
							showLabel: true,
						}}
						legendSettings={{
							padding: 15,
							visible: true,

							position: 'Bottom',
							alignment: 'Near',
							textStyle: {
								color: '#000000',
								fontFamily: 'SegoeUI',
							},
						}}
						tooltipSettings={{
							fill: '#ffffff',
							textStyle: {
								color: '#000000',
								fontFamily: 'SegoeUI',
							},
						}}
						load={this.load.bind(this)}
                        tooltipRender={this.tooltipTemplate}>
                        <Inject services={[Legend, Tooltip, Adaptor]} />
					</HeatMapComponent>
				</div>
			</div>
		);
	}

	load(args) {
		let selectedTheme = window.location.hash.split('/')[1];
		selectedTheme = selectedTheme ? selectedTheme : 'Material';
		args.heatmap.theme = selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1);
	}
	
    tooltipTemplate(args) {
        args.content = [args.yLabel + ' | ' + args.xLabel + ' : ' + args.value];
    };
}
