import * as React from 'react';
import * as ReactDOM from 'react-dom';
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
		this.data = [
			{ month: 'Jan', sales: 14, color: '#6C5BFA' },
			{ month: 'Feb', sales: 10, color: '#8FC3F6' },
			{ month: 'Mar', sales: 18, color: '#FA989D' },
		];
	}
	render() {
		return (
			<ChartComponent
				id='charts'
				primaryXAxis={{
					valueType: 'Category',
					visible: false,
				}}
				primaryYAxis={{
					title: 'ENGAGEMENT COUNT',
					maximum: 25,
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
						dataSource={this.data}
						xName='month'
						yName='sales'
						type='Column'
						cornerRadius={{ bottomLeft: 0, bottomRight: 0, topLeft: 6, topRight: 6 }}
						columnWidth='0.4'
						pointColorMapping='color'
					/>
				</SeriesCollectionDirective>
			</ChartComponent>
		);
	}
}
