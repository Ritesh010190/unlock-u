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
	NodeConstraints,
	ConnectorConstraints,
	AnnotationConstraints,
} from '@syncfusion/ej2-react-diagrams';
import { Box, Typography } from '@material-ui/core';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { getLocalStorageItem } from '../../../services/StorageService';
import { DiagramLayoutHelper } from './DiagramHelper/diagram-layout-helper';
import { DiagramJsonHelper } from './DiagramHelper/diagram-json-helper';
import { DiagramOkrHelper } from './DiagramHelper/diagram-okr-helper';
import { DiagramTemplateHelper } from './DiagramHelper/diagram-template-helper';
import { DiagramSelectionHelper } from './DiagramHelper/diagram-selection-helper';

import okrJsonData from './DiagramHelper/okr_data';
let diagramInstance;
let diagramLayoutHelper;
let diagramBox;
let diagramOkrHelper;
let diagramTemplateHelper;
let diagramSelectionHelper;
export default class RelaxedMap extends SampleBase {
	diagramTemplateHelperContext;
	constructor(props) {
		super(props);
		const { alignResult } = this.props;
		const userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
		this.state = {
			mapData: alignResult,
			loggedInUser: userDetail,
		};
		diagramLayoutHelper = new DiagramLayoutHelper();
		this.diagramTemplateHelperContext = diagramTemplateHelper = new DiagramTemplateHelper(this.props);
		diagramOkrHelper = new DiagramOkrHelper(diagramTemplateHelper);
		diagramSelectionHelper = new DiagramSelectionHelper();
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
			case 'ToggleExpand':
				expandAll();
				break;
			default:
				break;
		}
	}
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

	increase() {
		let height = '500px';
		this.setState({ dHeight: height });
	}

	render() {
		if (!diagramBox) {
			const { alignResult } = this.props;
			let alignmentData = [];
			if (alignResult.length <= 0) {
				return (
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<Typography>Loading...</Typography>
							{/* <AnimatedIcon className='' width='519' type='image/svg+xml' alt='WelcomeImage' imagePath={AlignmentImage} />
						<Typography variant='h2'>Setting Objectives is the first step towards success</Typography>
						<Typography>Start aligning to Organizational Objectives</Typography> */}
						</Box>
					</Box>
				);
			} else {
				alignmentData = okrJsonData; //alignResult;
				alignmentData.forEach((item, i) => {
					//item.index = i + 1;
					if (item.parent.length === 0) {
						item.parent = '';
					}
					return item;
				});
				DiagramJsonHelper.UpdateChildOkrs(alignmentData);
			}

			diagramBox = (
				<Box className='diagram-control-pane'>
					<MenuComponent items={this.menuItems} />
					<Box className='control-panel'>
						<Box className='control-section'>
							<Box className='content-wrapper'>
								<ToolbarComponent
									id='toolbar_diagram'
									clicked={this.onItemClick}
									items={[
										{
											type: 'Button',
											//tooltipText: 'ZoomIn',
											text: 'Zoom In',
											//prefixIcon: 'e-diagram-icons e-diagram-zoomin',
										},
										{
											type: 'Button',
											//tooltipText: 'ZoomOut',
											text: 'Zoom Out',
											//prefixIcon: 'e-diagram-icons e-diagram-zoomout',
										},
										{
											type: 'Button',
											//tooltipText: 'Reset',
											text: 'Reset',
											//prefixIcon: 'e-diagram-icons e-diagram-reset',
										},
										{
											type: 'Button',
											//tooltipText: 'Reset',
											text: 'ToggleExpand',
											//prefixIcon: 'e-diagram-icons e-diagram-reset',
										},
									]}
								/>
							</Box>
						</Box>
					</Box>
					<Box className='control-section'>
						<Box className='content-wrapper'>
							<DiagramComponent
								id='diagram'
								ref={(diagram) => (diagramInstance = diagram)}
								width={'100%'}
								height={'1500px'}
								nodeTemplate={diagramTemplateHelper.getTemplate.bind(this)}
								snapSettings={{ constraints: SnapConstraints.None }}
								dataSourceSettings={{
									id: 'objectiveUniqueId',
									parentId: 'parent',
									dataSource: new DataManager(alignmentData),
									doBinding: (nodeModel, data, diagram) => {
										//nodeModel.visible = false;
									},
								}}
								//tool={DiagramTools.ZoomPan}
								layout={{
									connectionPointOrigin: ConnectionPointOrigin.SamePoint,
									enableAnimation: true,
									type: 'ComplexHierarchicalTree',
									orientation: 'LeftToRight',
									horizontalSpacing: 200,
									verticalSpacing: 130,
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
									obj.nodeTemplate = diagramTemplateHelper.getTemplate.bind(obj.data);
									obj.template = diagramTemplateHelper.getTemplate;
									obj.constraints = NodeConstraints.Default & ~NodeConstraints.Select;
									/* tslint:disable:no-string-literal */
									if (!obj.excludeFromLayout && !diagramSelectionHelper.IsSelectionHelper(obj)) {
										//obj.visible = false;
										return nodeDefaults(obj, diagram);
									}
								}}
								getConnectorDefaults={(connector, diagram) => {
									connector.constraints = ConnectorConstraints.Default & ~ConnectorConstraints.Select;
									if (!diagramSelectionHelper.IsSelectionHelper(connector)) {
										connector.visible = false;
										return connectorDefaults(connector, diagram);
									}
								}}
								click={(args) => {
									diagramSelectionHelper.OnClickDiagram(args, diagramInstance);
								}}
								created={() => {
									let ins = this;
									diagramInstance.connectors.forEach((c) => {
										if (!diagramSelectionHelper.IsSelectionHelper(c)) {
											let sourceNode = diagramInstance.nodes.find((n) => n.id === c.sourceID);
											let targetNode = diagramInstance.nodes.find((n) => n.id === c.targetID);
											if (sourceNode && targetNode) {
												c.sourcePortID = sourceNode.ports[1].id;
												c.targetPortID = targetNode.ports[0].id;
											}
											c.visible = true;
											diagramInstance.dataBind();
										}
									});
									diagramOkrHelper.CreateOkrNodes(diagramInstance, diagramTemplateHelper);
									diagramLayoutHelper.DockToTop(diagramInstance, diagramOkrHelper);

									diagramInstance.nodes.forEach((n) => {
										n.visible = true;
										for (let i = 0; i < n.annotations.length; i++) {
											n.annotations[i].constraints = AnnotationConstraints.ReadOnly;
										}
										diagramInstance.dataBind();
									});

									// return expandAll(true);
								}}
							>
								<Inject services={[DataBinding, LayoutAnimation, ComplexHierarchicalTree, LineDistribution]} />
							</DiagramComponent>
						</Box>
					</Box>
					{/* <button onClick={() => expandAll()}>Expand All</button> */}
				</Box>
			);
		}
		return diagramBox;
	}
}

//sets default value for Node.
function nodeDefaults(obj, diagram) {
	obj.pivot = { x: 0, y: 0 };
	obj.style = {
		fill: 'white',
		strokeColor: '#9CD3FF',
		strokeWidth: 1,
		color: 'white',
		borderCorner: 30,
	};
	obj.expandIcon = {
		height: 24,
		width: 24,
		shape: '',
		fill: 'white',
		fillOpacity: 0.1,
		offset: { x: 0.16, y: 1.01 },
		borderColor: '#39a3fa',
	};
	obj.expandIcon.verticalAlignment = 'Center';
	obj.expandIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.offset = { x: 0.16, y: 1.01 };
	obj.collapseIcon.verticalAlignment = 'Center';
	obj.collapseIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.height = 24;
	obj.collapseIcon.width = 24;
	obj.collapseIcon.shape = '';
	obj.margin = { left: 10, right: 10, top: 0, bottom: 0 };
	obj.collapseIcon.fill = 'white';
	obj.collapseIcon.borderColor = '#39a3fa';
	obj.width = 520;
	obj.height = diagramOkrHelper.GetOkrHeight(obj);
	obj.offsetX = -window.innerWidth / 2;
	obj.ports = [diagramOkrHelper.getLeftPort(obj), diagramOkrHelper.getRightPort(obj)];
	// obj.offsetY = obj.data.index * 300;
	// if (obj.data && obj.data.objectiveType === 1) {
	// 	obj.offsetY = obj.data.index * 120;
	// } else {
	// 	obj.offsetY = obj.data.index * 250;
	// }
	obj.isExpanded = true;
	return obj;
}
//sets default value for Connector.
function connectorDefaults(connector, diagram) {
	connector.targetDecorator.shape = 'Arrow';
	connector.type = 'Orthogonal'; // "Bezier";
	// connector.type = "Bezier";
	connector.cornerRadius = 100;
	connector.targetDecorator.height = 10;
	connector.targetDecorator.width = 10;
	connector.style = { strokeColor: '#5B708B', strokeWidth: 3 };
	connector.targetDecorator.style = {
		fill: '#5B708B',
		strokeColor: '#5B708B',
	};
	let sourceNode = diagram.getObject(connector.sourceID);
	let targetNode = diagram.getObject(connector.targetID);
	if (sourceNode.data.objectiveUniqueId === '1596') {
		// connector.sourcePortID = 'port1'; //sourceNode.ports[0].id;
		// connector.targetPortID = 'port2'; //targetNode.ports[1].id;

		connector.sourceDecorator = {
			style: {
				strokeColor: '#6f409f',
				fill: '#6f409f',
				strokeWidth: 20,
			},
			shape: 'Arrow',
		};
		connector.targetDecorator = {
			style: {
				strokeColor: '#6f409f',
				fill: '#6f409f',
				strokeWidth: 2,
			},
			shape: 'Flat',
		};
		connector.targetDecorator.height = 20;
		connector.targetDecorator.width = 20;
		connector.style = { strokeWidth: 8, strokeColor: '#8E44AD' };
	}

	return connector;
}

function expandAll(isOnLoad = false) {
	//fits the diagram content within the viewport
	// if (diagramInstance) {
	diagramInstance.fitToPage();
	if (diagramInstance) {
		setTimeout(
			() => {
				for (var i = 0; i < diagramInstance.nodes.length; i++) {
					diagramInstance.nodes[i].isExpanded = isOnLoad ? false : !diagramInstance.nodes[i].isExpanded;
				}
				diagramInstance.dataBind();
			},
			isOnLoad ? 1000 : 100
		);
	}
	// }
}
