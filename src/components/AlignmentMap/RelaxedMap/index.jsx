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
	// OverviewComponent,
} from '@syncfusion/ej2-react-diagrams';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
// import { IconButton, DirectionalHint } from "office-ui-fabric-react";
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
// import { ProgressBarComponent } from '@syncfusion/ej2-react-progressbar';
import { localBindData } from './diagram-data';
// import FullCard from './FullCard';
// import StandaloneCard from './StandaloneCard';
import ObjectiveCard from '../AlignmentListing/ObjectiveCard';
import StandaloneCard from '../AlignmentListing/StandaloneCard';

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
// let hSpacing;
// let vSpacing;
// let orien;
// let typ;
let template;

export default class RelaxedMap extends SampleBase {
	constructor(props) {
		super(props);
		this.state = {};
		template = this.diagramTemplate;
		const { alignResult } = props;
		console.log(props.alignResult);
	}
	onItemClick(args) {
		switch (args.item.text) {
			case 'Zoom In':
				let zoomin = { type: 'ZoomIn', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomin);
				break;
			case 'Zoom Out':
				let zoomout = { type: 'ZoomOut', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomout);
				break;
			case 'Reset':
				diagramInstance.reset();
				diagramInstance.fitToPage();
				break;
			default:
				break;
		}
	}

	diagramTemplate = (data) => {
		console.log('data', data.data);
		// if (data.data && data.data.objectiveTypeId === 1) {
		// return <StandaloneCard data={data} />;
		// }
		return <ObjectiveCard data={data} />;
		// return <div>{data.data.name}</div>;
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
		const { alignResult } = this.props;
		if (!alignResult) {
			return <div>not loaded</div>;
		}
		return (
			<div className='control-pane diagram-control-pane'>
				<style>{SAMPLE_CSS}</style>
				<MenuComponent items={this.menuItems} />
				<div className='control-panel'>
					<div className='control-section'>
						<div className='content-wrapper' style={{ width: '100%' }}>
							<ToolbarComponent
								id='toolbar_diagram'
								clicked={this.onItemClick}
								items={[
									{
										type: 'Button',
										tooltipText: 'ZoomIn',
										text: 'Zoom In',
										//prefixIcon: 'e-diagram-icons e-diagram-zoomin',
									},
									{ type: 'Separator' },
									{
										type: 'Button',
										tooltipText: 'ZoomOut',
										text: 'Zoom Out',
										//prefixIcon: 'e-diagram-icons e-diagram-zoomout',
									},
									{ type: 'Separator' },
									{
										type: 'Button',
										tooltipText: 'Reset',
										text: 'Reset',
										//prefixIcon: 'e-diagram-icons e-diagram-reset',
									},
								]}
							/>
						</div>
					</div>
				</div>
				<div className='col-lg-8 control-section'>
					<div className='content-wrapper' style={{ width: '100%' }}>
						<DiagramComponent
							id='diagram'
							ref={(diagram) => (diagramInstance = diagram)}
							width={'100%'}
							height={'800px'}
							snapSettings={{ constraints: SnapConstraints.None }}
							nodeTemplate={template}
							// backgroundColor='#6BA5D7'
							//configures data source settings
							dataSourceSettings={{
								id: 'Id',
								parentId: 'Manager',
								dataSource: new DataManager(localBindData),
								// dataSource: new DataManager(alignResult.myGoalOkrResponses),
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
								enableAnimation: true,
								type: 'ComplexHierarchicalTree',
								// type: 'HierarchicalTree',
								// orientation: 'LeftToRight',
								orientation: 'TopToBottom',
								horizontalSpacing: 500,
								verticalSpacing: 150,
								arrangement: ChildArrangement.Linear,
								// arrangement: ChildArrangement.NonLinear,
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
							// layout={{
							// 	type: 'ComplexHierarchicalTree',
							// 	connectionPointOrigin: ConnectionPointOrigin.DifferentPoint,
							// 	horizontalSpacing: 40,
							// 	verticalSpacing: 40,
							// 	horizontalAlignment: 'Left',
							// 	verticalAlignment: 'Top',
							// 	margin: { left: 0, right: 0, top: 0, bottom: 0 },
							// 	orientation: 'TopToBottom',
							// }}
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
						{/* <div
							className='col-lg-4'
							style={{
								width: '50%',
								padding: '0px',
								right: '30px',
								bottom: '20px',   
								border: '#eeeeee',
								borderStyle: 'solid',
								boxShadow: '0px 2px 2px rgba(0,0,0,0.3)',
								background: '#f7f7f7',
								position: 'absolute',
							}}
						>
							<OverviewComponent
								id='overview'
								style={{ top: '30px' }}
								sourceID='diagram'
								width={'100%'}
								height={'150px'}
							/>
						</div> */}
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
	obj.width = 500;
	obj.height = 180;
	obj.offsetX = 500;
	obj.offsetY = 300;
	// obj.isExpanded = true;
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
	connector.style = { strokeColor: '#1385c6', strokeWidth: 3 };
	// connector.ports = {
	// 	sourcePoint: { x: 400, y: -500 },
	// 	targetPoint: { x: 200, y: 400 },
	// };
	// connector.sourcePoint = { x: -400, y: -500 };

	return connector;
}
