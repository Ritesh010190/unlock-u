import * as React from 'react';
import Chart from 'react-apexcharts'

const ProgressChart: React.FC<any> = (props: any) => {
    const option = {
        chart: {
            height: 350,
            type: 'radialBar',
        },
        plotOptions: {
            radialBar: {
                hollow: {
                    size: '70%',
                }
            },
        },
        
        labels: ['Cricket']
    };
    const series = [70];
    return (
        <Chart options={option} series={series} type="radialBar" width={500} height={320} />
    );
}

export default ProgressChart;