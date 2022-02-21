import { render } from 'react-dom';
import * as React from 'react';
import {
    GaugeTooltip,
    CircularGaugeComponent,
    AxesDirective,
    AxisDirective,
    Inject,
    Annotations,
    AnnotationDirective,
    PointersDirective,
    PointerDirective,
    RangesDirective,
    RangeDirective,
    AnnotationsDirective,
} from '@syncfusion/ej2-react-circulargauge';
import { SampleBase } from './sample-base';
export class RadialChart extends SampleBase {
    render() {
        return (
            <div className='control-pane'>
                {/* <style>
                {SAMPLE_CSS}
            </style> */}
                <div className='control-section' style={{ align: 'center' }}>
                    <div id='gauge' className='row'>
                        <div className='cols-sample-area' style={{ align: 'center' }}>
                            <div className='col-lg-9 col-md-9' style={{ marginLeft: '5%' }}>
                                <CircularGaugeComponent
                                    id='gauge1'
                                    height={'400px'}
                                    width={'400px'}
                                    tooltip={{
                                        type: ['Pointer', 'Annotation'],
                                        enable: true,
                                        showAtMousePosition: true,
                                        // template: 'Value ${value}',
                                        enableAnimation: false,
                                        annotationSettings: { template: '<div>CircularGauge</div>' },
                                        rangeSettings: { fill: 'yellow' },
                                    }}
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
                                                    fontWeight: 'Roboto',
                                                    fontStyle: 'Regular',
                                                    size: '0px',
                                                    color: 'white',
                                                },
                                                position: 'Inside',
                                                useRangeColor: true,
                                            }}
                                            majorTicks={{ height: 0 }}
                                            minorTicks={{ height: 0 }}
                                            tooltip='sw'
                                        >
                                            <AnnotationsDirective>
                                                <AnnotationDirective content='<div id="annotation1"></div>' angle={8} radius='80%' zIndex='1' />
                                                <AnnotationDirective
                                                    content='<div id="annotation2"></div>'
                                                    angle={11}
                                                    radius='58%'
                                                    zIndex='1'
                                                />
                                                <AnnotationDirective
                                                    content='<div id="annotation3"></div>'
                                                    angle={16}
                                                    radius='36%'
                                                    zIndex='1'
                                                />
                                            </AnnotationsDirective>
                                            <RangesDirective>
                                                <RangeDirective
                                                    start={0}
                                                    end={100}
                                                    radius='90%'
                                                    startWidth={40}
                                                    endWidth={40}
                                                    color='#fa114f'
                                                    opacity={0.2}
                                                ></RangeDirective>
                                                <RangeDirective
                                                    start={0}
                                                    end={100}
                                                    radius='68%'
                                                    startWidth={40}
                                                    endWidth={40}
                                                    color='#99ff01'
                                                    opacity={0.2}
                                                ></RangeDirective>
                                                <RangeDirective
                                                    start={0}
                                                    end={100}
                                                    radius='46%'
                                                    startWidth={40}
                                                    endWidth={40}
                                                    color='#00d8fe'
                                                    opacity={0.2}
                                                ></RangeDirective>
                                            </RangesDirective>
                                            <PointersDirective>
                                                <PointerDirective
                                                    type='Marker'
                                                    markerShape='Image'
                                                    imageUrl='https://unlockokrblobcdndev.azureedge.net/e648628f-f65c-40cc-8a28-c601daf26a89/ProfileImage/2cae35e2-ba69-44bd-9d59-91875e3e3bd7.jpg'
                                                    radius='0'
                                                    roundedCornerRadius={20}
                                                    markerWidth={70}
                                                    markerHeight={70}
                                                />
                                                <PointerDirective
                                                    animation={{ enable: true }}
                                                    value={65}
                                                    radius='90%'
                                                    color='#fa114f'
                                                    pointerWidth={40}
                                                    type='RangeBar'
                                                    roundedCornerRadius={25}
                                                />
                                                <PointerDirective
                                                    animation={{ enable: true }}
                                                    value={43}
                                                    radius='68%'
                                                    color='#99ff01'
                                                    pointerWidth={40}
                                                    type='RangeBar'
                                                    roundedCornerRadius={25}
                                                />
                                                <PointerDirective
                                                    animation={{ enable: true }}
                                                    value={58}
                                                    radius='46%'
                                                    color='#00d8fe'
                                                    pointerWidth={40}
                                                    type='RangeBar'
                                                    roundedCornerRadius={25}
                                                />
                                            </PointersDirective>
                                        </AxisDirective>
                                    </AxesDirective>
                                </CircularGaugeComponent>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}

// render(<AppleWatchGauge />, document.getElementById('sample'));
