/**
 * Sample for Area series
 */
 import * as React from "react";
 import { ChartComponent, SeriesCollectionDirective, SeriesDirective, Inject, DateTime, SplineAreaSeries, Legend } from '@syncfusion/ej2-react-charts';
 import { Browser } from '@syncfusion/ej2-base';
 import { SampleBase } from './sample-base';
 export let data1 = [
     { x: new Date(2002, 0, 1), y: 2.2 }, { x: new Date(2003, 0, 1), y: 3.4 },
     { x: new Date(2004, 0, 1), y: 2.8 }, { x: new Date(2005, 0, 1), y: 1.6 },
     { x: new Date(2006, 0, 1), y: 2.3 }, { x: new Date(2007, 0, 1), y: 2.5 },
     { x: new Date(2008, 0, 1), y: 2.9 }, { x: new Date(2009, 0, 1), y: 3.8 },
     { x: new Date(2010, 0, 1), y: 1.4 }, { x: new Date(2011, 0, 1), y: 3.1 }
 ];
 export let data2 = [
     { x: new Date(2002, 0, 1), y: 2 }, { x: new Date(2003, 0, 1), y: 1.7 },
     { x: new Date(2004, 0, 1), y: 1.8 }, { x: new Date(2005, 0, 1), y: 2.1 },
     { x: new Date(2006, 0, 1), y: 2.3 }, { x: new Date(2007, 0, 1), y: 1.7 },
     { x: new Date(2008, 0, 1), y: 1.5 }, { x: new Date(2009, 0, 1), y: 2.8 },
     { x: new Date(2010, 0, 1), y: 1.5 }, { x: new Date(2011, 0, 1), y: 2.3 }
 ];
 export let data3 = [
     { x: new Date(2002, 0, 1), y: 0.8 }, { x: new Date(2003, 0, 1), y: 1.3 },
     { x: new Date(2004, 0, 1), y: 1.1 }, { x: new Date(2005, 0, 1), y: 1.6 },
     { x: new Date(2006, 0, 1), y: 2 }, { x: new Date(2007, 0, 1), y: 1.7 },
     { x: new Date(2008, 0, 1), y: 2.3 }, { x: new Date(2009, 0, 1), y: 2.7 },
     { x: new Date(2010, 0, 1), y: 1.1 }, { x: new Date(2011, 0, 1), y: 2.3 }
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
         return (<div className='control-pane'>
                 <style>
                     {SAMPLE_CSS}
                 </style>
                 <div className='control-section'>
                     <ChartComponent id='charts' style={{ textAlign: "center" }} primaryXAxis={{
             valueType: 'DateTime',
             labelFormat: 'y',
             majorGridLines: { width: 0 },
             intervalType: 'Years',
             edgeLabelPlacement: 'Shift'
         }} primaryYAxis={{
             labelFormat: '{value}%',
             lineStyle: { width: 0 },
             maximum: 4, interval: 1,
             majorTickLines: { width: 0 },
             minorTickLines: { width: 0 }
         }} load={this.load.bind(this)} width={Browser.isDevice ? '100%' : '60%'} chartArea={{ border: { width: 0 } }} title="Inflation Rate in Percentage" loaded={this.onChartLoad.bind(this)}>
                         <Inject services={[SplineAreaSeries, DateTime, Legend]}/>
                         <SeriesCollectionDirective>
                             <SeriesDirective dataSource={data1} xName='x' yName='y' name='US' opacity={0.5} type='SplineArea' width={2}>
                             </SeriesDirective>
                             <SeriesDirective dataSource={data2} xName='x' yName='y' name='France' opacity={0.5} type='SplineArea' width={2}>
                             </SeriesDirective>
                             <SeriesDirective dataSource={data3} xName='x' yName='y' name='Germany' opacity={0.5} type='SplineArea' width={2}>
                             </SeriesDirective>
                         </SeriesCollectionDirective>
                     </ChartComponent>
                 </div>
             </div>);
     }
     onChartLoad(args) {
         let chart = document.getElementById('charts');
         chart.setAttribute('title', '');
     }
     ;
     load(args) {
         let selectedTheme = window.location.hash.split('/')[1];
         selectedTheme = selectedTheme ? selectedTheme : 'Material';
         args.chart.theme = (selectedTheme.charAt(0).toUpperCase() + selectedTheme.slice(1)).replace(/-dark/i, "Dark");
     }
     ;
 }