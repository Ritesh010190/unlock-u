import * as React from 'react';
import {
	LayoutAnimation,
	DataBinding,
	DiagramComponent,
	SnapConstraints,
	Inject,
	DiagramTools,
	ComplexHierarchicalTree,
	ChildArrangement,
	LineDistribution,
	ConnectionPointOrigin,
} from '@syncfusion/ej2-react-diagrams';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
// import { IconButton, DirectionalHint } from "office-ui-fabric-react";
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ProgressBarComponent } from '@syncfusion/ej2-react-progressbar';
import { localBindData } from './diagram-data';

const SAMPLE_CSS = `.image-pattern-style {
        background-color: white;
        background-size: contain;
        background-repeat: no-repeat;
        height: 75px;
        width: calc((100% - 18px) / 3);
        cursor: pointer;
        border: 1px solid #D5D5D5;
        background-position: center;
        float: left;
    }

    .image-pattern-style:hover {
        border-color: gray;
        border-width: 2px;
    }

    .row {
        margin-left: 0px;
        margin-right: 0px;
    }

    .row-header {
        font-size: 13px;
        font-weight: 500;
    }

    .row-header1 {
        font-size: 12px;
        padding-left: 2px;
        font-weight: 400;
    }

    .property-panel-header {
      padding-top: 15px;
      padding-bottom: 15px;
    }

    .e-selected-orientation-style {
        border-color: #006CE6;
        border-width: 2px;
    }

    .e-selected-pattern-style {
        border-color: #006CE6;
        border-width: 2px;
    }

    .e-checkbox-wrapper .e-label {
        font-size: 12px;
    }

    .diagram-control-pane .col-xs-6 {
        padding-left: 0px;
        padding-right: 0px;
    }`;
let diagramInstance;
let hSpacing;
let vSpacing;
let orien;
let typ;
let template;

var shape = { type: 'HTML' };
const iconButtonStyles = {
	root: { float: 'right', height: 'inherit', color: '#333' },
};
export default class Syncfusion extends SampleBase {
	constructor(props) {
		super(props);
		this.state = {};
		template = this.diagramTemplate;
	}
	lock() {
		let lock1 = document.getElementById('lock');
		if (lock1.checked) {
			diagramInstance.layout.connectionPointOrigin = false;
			// ConnectionPointOrigin.DifferentPoint;
		} else {
			diagramInstance.layout.connectionPointOrigin = true;
			// ConnectionPointOrigin.SamePoint;
		}
	}
	getIcon = (data) => {
		return <button className='fl-right dot_icon'> More </button>;
	};
	diagramTemplate = (data) => {
		console.log('data', data);
		let backgroundColor1 = '#fff';
		if (data.data.color) {
			//backgroundColor1 = data.data.color;
		}
		let shape = 'square';
		if (data.shpae) {
			shape = data.shape;
		}
		return (
			<div>
				<div style='marging-left:15rem' className='main-div' style={{ backgroundColor: backgroundColor1 }}>
					<div class='parent-div'>
						<div class='heading'>
							<div class='disp-flex'>
								<span class='width-90 heading-text'>{data.data.heading}</span>
								<span class='width-10'>{this.getIcon(data)}</span>
							</div>
						</div>
						<div class='expertise'>
							<div class='disp-flex'>
								<span class='expertise-li orange'>{data.data.expertise[0].label}</span>
								<span class='expertise-li green'>Recruitment</span>
								<span class='expertise-li gray'>+2</span>
							</div>
						</div>
						<div class='content'>
							<div class='mid-content disp-flex'>
								<div class='image-section'>
									<img
										class='user-image main-image'
										src='https://wp-assets.highcharts.com/www-highcharts-com/blog/wp-content/uploads/2018/11/12132314/AnneJorunn.jpg'
									/>
									<img
										class='user-image child-image'
										src='https://wp-assets.highcharts.com/www-highcharts-com/blog/wp-content/uploads/2018/11/12132314/AnneJorunn.jpg'
									/>
									<img
										class='user-image child-image'
										src='https://wp-assets.highcharts.com/www-highcharts-com/blog/wp-content/uploads/2018/11/12132314/AnneJorunn.jpg'
									/>
									<span class='circle'>2</span>
								</div>
								<div class='date-section'>
									<span class='date-heading-section disp-block'>
										<span class='date-heading'>{data.data.dateData.date}</span>
										<span class='date-icon'></span>
									</span>
									<span class='date-sub-heading disp-block'>
										<span>Cycle: {data.data.dateData.cycle.value}</span>
									</span>
								</div>
								<div class='progress-section'>
									<ProgressBarComponent
										id={'circular' + data.data.Id}
										type='Circular'
										height='80px'
										width='80px'
										trackThickness={10}
										progressThickness={10}
										value={parseInt(data.data.progess)}
										showProgressValue={true}
										trackColor='lightgrey'
										progressColor={getProgressColor(parseInt(data.data.progess))}
										labelStyle={{
											color: '#000000',
											size: '12px',
											fontWeight: 'bold',
										}}
										cornerRadius='Round'
									></ProgressBarComponent>
								</div>
							</div>
							<div class='bottom-content'>
								<ul>
									<li>
										<span class='text'>{data.data.okrList[0].text}</span>
										<div class='fl-right disp-flex'>
											<span class='percentage red'>20%</span>
											<span class='dot-icon'>{this.getIcon(data)}</span>
										</div>
									</li>
									<li>
										<span class='text'>Introduce Okr</span>
										<div class='fl-right  disp-flex'>
											<span class='percentage green'>80%</span>
											<span class='dot-icon'>{this.getIcon(data)}</span>
										</div>
									</li>
								</ul>
							</div>
						</div>
					</div>
				</div>
			</div>
		);
	};
	rendereComplete() {}
	RenameCard = (data) => {
		alert(data.data.TextToShow);
	};

	handleMenuClick = (data, element) => {
		alert(data.data.TextToShow + ' ' + element + 'd successfully');
	};
	projectActionList = (data) => {
		let actions = [];
		if (data.data.menuOptions) {
			data.data.menuOptions.forEach((element) => {
				actions.push({
					key: element.toLowerCase().replace(/ /g, '_'),
					text: element,
					onClick: () => {
						this.handleMenuClick(data, element);
					},
				});
			});
		}
		return actions;
	};

	render() {
		return (
			<div className='control-pane diagram-control-pane'>
				<style>{SAMPLE_CSS}</style>
				<MenuComponent items={this.menuItems} />
				<div className='col-lg-8 control-section'>
					<div className='content-wrapper' style={{ width: '100%' }}>
						<DiagramComponent
							id='diagram'
							ref={(diagram) => (diagramInstance = diagram)}
							width={'100%'}
							height={'800px'}
							snapSettings={{ constraints: SnapConstraints.None }}
							nodeTemplate={template}
							backgroundColor='#6BA5D7'
							//configures data source settings
							dataSourceSettings={{
								id: 'Id',
								parentId: 'Manager',
								dataSource: new DataManager(localBindData),
								doBinding: (nodeModel, data, diagram) => {
									nodeModel.nodeTemplate = template.bind(data);
									nodeModel.template = template;
									nodeModel.style = { boder: '1px solid #000000' };
									nodeModel.shape = {
										type: 'HTML',
									};
								},
							}}
							//Disables all interactions except zoom/pan
							tool={DiagramTools.ZoomPan}
							//Configures automatic layout
							layout={{
								// connectionPointOrigin: ConnectionPointOrigin.DifferentPoint,
								connectionPointOrigin: ConnectionPointOrigin.SamePoint,
								type: 'ComplexHierarchicalTree',
								orientation: 'LeftToRight',
								horizontalSpacing: 150,
								verticalSpacing: 80,
								arrangement: ChildArrangement.Linear,
								getLayoutInfo: (node, options) => {
									/* tslint:disable:no-string-literal */
									if (node.data['TextToShow'] === 'General Manager') {
										options.assistants.push(options.children[0]);
										options.children.splice(0, 1);
									}
									if (!options.hasSubTree) {
										options.type = 'Right';
									}
								},
							}}
							//Defines the default node and connector properties
							getNodeDefaults={(obj, diagram) => {
								/* tslint:disable:no-string-literal */
								return nodeDefaults(obj, diagram);
							}}
							getConnectorDefaults={(connector, diagram) => {
								return connectorDefaults(connector, diagram);
							}}
							//   created={() => {
							//     //fits the diagram content within the viewport
							//     diagramInstance.fitToPage();
							//   }}
						>
							<Inject services={[DataBinding, LayoutAnimation, ComplexHierarchicalTree, LineDistribution]} />
						</DiagramComponent>
					</div>
				</div>

				<div className='col-lg-4 property-section' style={{ float: 'right', height: '80%' }}></div>
			</div>
		);
	}
}

//sets default value for Node.
function nodeDefaults(obj, diagram) {
	//obj.backgroundColor = obj.data.color;
	obj.style = {
		fill: 'none',
		strokeColor: 'none',
		color: 'white',
		borderCorner: '1px solid #000000',
	};
	obj.expandIcon = {
		height: 10,
		width: 10,
		shape: 'Minus',
		fill: 'lightgray',
		offset: { x: 0.5, y: 1 },
	};
	obj.expandIcon.verticalAlignment = 'Center';
	obj.expandIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.offset = { x: 0.5, y: 1 };
	obj.collapseIcon.verticalAlignment = 'Center';
	obj.collapseIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.height = 10;
	obj.collapseIcon.width = 10;
	obj.collapseIcon.shape = 'Plus';
	obj.margin = { left: 10, right: 10, top: 0, bottom: 0 };
	obj.collapseIcon.fill = 'lightgray';
	obj.width = 350;
	obj.height = 250;
	//obj.isExpanded = false;
	return obj;
}
//sets default value for Connector.
function connectorDefaults(connector, diagram) {
	connector.targetDecorator.shape = 'Arrow';
	connector.type = 'Orthogonal'; // "Bezier";
	// connector.type = "Bezier";
	connector.cornerRadius = 100;
	connector.targetDecorator.height = 7;
	connector.targetDecorator.width = 7;
	connector.style = { strokeColor: '#f1f2f3', strokeWidth: 2 };

	return connector;
}

function getProgressColor(data) {
	let color = 'red';
	if (data > 0 && data <= 30) {
		color = 'maroon';
	} else if (data > 30 && data < 70) {
		color = 'red';
	} else {
		color = 'green';
	}
	return color;
}
