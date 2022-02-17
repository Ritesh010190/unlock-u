import { render } from 'react-dom';
// import './index.css';
/**
 * Dynamic gauge
 */
//tslint:disable
import * as React from "react";
import { GaugeTooltip, CircularGaugeComponent, AxesDirective, AxisDirective, Inject, Annotations, AnnotationDirective, PointersDirective, PointerDirective, RangesDirective, RangeDirective, AnnotationsDirective } from '@syncfusion/ej2-react-circulargauge';
import { SampleBase } from './sample-base';
let sliderValue = 60;
// const SAMPLE_CSS = `
// .panel {
//     width: 105% !important;
//     height: 80px !important;
//     margin-left: 5% !important;
//     margin-top: 15% !important;
//     border-color: lightgray;
//     float: left;
//     background-color: transparent;
// }

// .content {
//     float: left !important;
//     margin-left: 62px !important;
//     margin-top: 6% !important;
//     text-align: left !important;
//     border: 0px solid #dddddd;
//     min-height: auto;
//     position: absolute;
// }

// @media screen and (max-width: 1160px) {
//     .panel {
//         width: 115% !important;
//     }

//     .firstcontent {
//         font-size: 13px !important;
//     }

//     .secondcontent {
//         font-size: 15px !important;
//     }
// }

// @media screen and (max-width: 990px) {
//     .panel {
//         width: 50% !important;
//         height: 80px !important;
//         margin-left: 27% !important;
//         margin-top: 0% !important;
//     }

//     .subgauge {
//         margin-left: 8% !important;
//         margin-top: 1% !important;
//     }

//     .content {
//         margin-left: 18% !important;
//         margin-top: 2% !important;
//     }

//     .firstcontent {
//         font-size: 16px !important;
//     }

//     .secondcontent {
//         font-size: 18px !important;
//     }
// }    

// @media screen and (max-width: 410px) {
//     #column1 {
//         margin-left: -9% !important;
//     }

//     .subgauge {
//         margin-left: 3% !important;
//     }

//     .panel {
//         width: 52% !important;
//     }

//     .content {
//         margin-top: 3% !important;
//     }
// }

// #gauge2_Axis_0_Annotation_0 .firstAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
// }

// .tailwind #gauge2_Axis_0_Annotation_0 .firstAnnotation, .tailwind-dark #gauge2_Axis_0_Annotation_0 .firstAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-bottom: 4px;
// }

// .material #gauge2_Axis_0_Annotation_0 .firstAnnotation, .material-dark #gauge2_Axis_0_Annotation_0 .firstAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-top: 1px;
// }

// .fabric #gauge2_Axis_0_Annotation_0 .firstAnnotation, .fabric-dark #gauge2_Axis_0_Annotation_0 .firstAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-bottom: 2px;
//     margin-top: -3px;
// }

// .bootstrap #gauge2_Axis_0_Annotation_0 .firstAnnotation, .bootstrap-dark #gauge2_Axis_0_Annotation_0 .firstAnnotation, .bootstrap4 #gauge2_Axis_0_Annotation_0 .firstAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-top: 2px;
// }

// #gauge3_Axis_0_Annotation_0 .secondAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 1px;
// }

// .tailwind #gauge3_Axis_0_Annotation_0 .secondAnnotation, .tailwind-dark #gauge3_Axis_0_Annotation_0 .secondAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-bottom: 4px;
// }

// .material #gauge3_Axis_0_Annotation_0 .secondAnnotation, .material-dark #gauge3_Axis_0_Annotation_0 .secondAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-top: 2px;
// }

// .fabric #gauge3_Axis_0_Annotation_0 .secondAnnotation, .fabric-dark #gauge3_Axis_0_Annotation_0 .secondAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 2px;
//     margin-bottom: 4px;
// }

// .bootstrap #gauge3_Axis_0_Annotation_0 .secondAnnotation, .bootstrap-dark #gauge3_Axis_0_Annotation_0 .secondAnnotation, .bootstrap4 #gauge3_Axis_0_Annotation_0 .secondAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 1px;
//     margin-top: 2px;
// }

// #gauge4_Axis_0_Annotation_0 .thirdAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-top: -2px;
//     margin-left: 0px;
// }

// .tailwind #gauge4_Axis_0_Annotation_0 .thirdAnnotation, .tailwind-dark #gauge4_Axis_0_Annotation_0 .thirdAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-top: -7px;
//     margin-left: 1px;
// }

// .fabric #gauge4_Axis_0_Annotation_0 .thirdAnnotation, .fabric-dark #gauge4_Axis_0_Annotation_0 .thirdAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 1px;
//     margin-top: -7px;
// }

// .bootstrap #gauge4_Axis_0_Annotation_0 .thirdAnnotation, .bootstrap-dark #gauge4_Axis_0_Annotation_0 .thirdAnnotation, .bootstrap4 #gauge4_Axis_0_Annotation_0 .thirdAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 0.5px;
//     margin-top: 0px;
// }

// .material #gauge4_Axis_0_Annotation_0 .thirdAnnotation, .material-dark #gauge4_Axis_0_Annotation_0 .thirdAnnotation {
//     height: 17px;
//     width: 17px;
//     margin-left: 0px;
//     margin-top: 0px;
// }
// `;
export class AppleWatchGauge extends SampleBase {
    load1(args) {
        let selectedTheme = window.location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Material';
        args.gauge.theme = ((selectedTheme.charAt(0).toUpperCase() +
            selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast'));
        if (selectedTheme === 'highcontrast') {
            args.gauge.axes[0].annotations[0].content = '<div id="annotation5"><img style="width:17px;height:17px;margin-left:1px" /></div>';
        }
    }
    load2(args) {
        let selectedTheme = window.location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Material';
        args.gauge.theme = ((selectedTheme.charAt(0).toUpperCase() +
            selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast'));
        if (selectedTheme === 'highcontrast') {
            args.gauge.axes[0].annotations[0].content = '<div id="annotation5"><img style="width:15px;height:15px;;margin-left:1px" /></div>';
        }
    }
    load3(args) {
        let selectedTheme = window.location.hash.split('/')[1];
        selectedTheme = selectedTheme ? selectedTheme : 'Material';
        args.gauge.theme = ((selectedTheme.charAt(0).toUpperCase() +
            selectedTheme.slice(1)).replace(/-dark/i, 'Dark').replace(/contrast/i, 'Contrast'));
        if (selectedTheme === 'highcontrast') {
            args.gauge.axes[0].annotations[0].content = '<div id="annotation5"><img style="width:17px;height:17px;;margin-top:-2px" /></div>';
        }
    }
    render() {
        return (<div className='control-pane'>
            {/* <style>
                {SAMPLE_CSS}
            </style> */}
            <div className='control-section' style={{ align: "center" }}>
                <div id="gauge" className="row">
                    <div className="cols-sample-area" style={{ align: "center" }}>
                        <div className="col-lg-9 col-md-9" style={{ marginLeft: '5%' }}>
                            <CircularGaugeComponent id='gauge1' height={"400px"} width={"400px"} tooltip={{
                                type: ['Pointer', 'Range', 'Annotation'],
                                enable: true,
                                enableAnimation: false,
                                annotationSettings: { template: '<div>CircularGauge</div>' },
                                rangeSettings: { fill: 'yellow' }
                            }}>
                                <Inject services={[Annotations, GaugeTooltip]} />
                                <AxesDirective>
                                    <AxisDirective startAngle={0} endAngle={360} minimum={0} maximum={100} lineStyle={{ width: 0 }} labelStyle={{
                                        font: {
                                            fontWeight: 'Roboto',
                                            fontStyle: 'Regular',
                                            size: '0px',
                                            color: 'white'
                                        },
                                        position: 'Inside',
                                        useRangeColor: true
                                    }} majorTicks={{ height: 0 }} minorTicks={{ height: 0 }} tooltip='sw' >
                                        <AnnotationsDirective>
                                            <AnnotationDirective content='<div id="annotation1"></div>' angle={8} radius='80%' zIndex='1' />
                                            <AnnotationDirective content='<div id="annotation2"></div>' angle={11} radius='58%' zIndex='1' />
                                            <AnnotationDirective content='<div id="annotation3"></div>' angle={16} radius='36%' zIndex='1' />
                                        </AnnotationsDirective>
                                        <RangesDirective>
                                            <RangeDirective start={0} end={100} radius='90%' startWidth={40} endWidth={40} color='#fa114f' opacity={0.2}>
                                            </RangeDirective>
                                            <RangeDirective start={0} end={100} radius='68%' startWidth={40} endWidth={40} color='#99ff01' opacity={0.2}>
                                            </RangeDirective>
                                            <RangeDirective start={0} end={100} radius='46%' startWidth={40} endWidth={40} color='#00d8fe' opacity={0.2}>
                                            </RangeDirective>
                                        </RangesDirective>
                                        <PointersDirective>
                                            <PointerDirective type="Marker"
                                             value={25} markerShape="Image"
                                              imageUrl="https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/2cae35e2-ba69-44bd-9d59-91875e3e3bd7.jpg" 
                                              radius='0' markerWidth={90} markerHeight={90} />
                                            <PointerDirective animation={{ enable: true }} value={65} radius='90%' color='#fa114f' pointerWidth={40} type='RangeBar' roundedCornerRadius={25} />
                                            <PointerDirective animation={{ enable: true }} value={43} radius='68%' color='#99ff01' pointerWidth={40} type='RangeBar' roundedCornerRadius={25} />
                                            <PointerDirective animation={{ enable: true }} value={58} radius='46%' color='#00d8fe' pointerWidth={40} type='RangeBar' roundedCornerRadius={25} />
                                        </PointersDirective>
                                    </AxisDirective>
                                </AxesDirective>
                            </CircularGaugeComponent>
                        </div>
                    </div>
                </div>
            </div>
        </div>);
    }
}

// render(<AppleWatchGauge />, document.getElementById('sample'));