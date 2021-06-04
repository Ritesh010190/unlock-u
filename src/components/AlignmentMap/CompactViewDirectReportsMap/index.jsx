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
import { Box, Typography } from '@material-ui/core';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import PeopleRootNode from '../AlignmentListing/PeopleRootNode';
import { localBindData } from './localData';

let diagramInstance;
let template;
export default class CompactViewDirectReportsMap extends SampleBase {
	constructor(props) {
		super(props);
		this.state = {
			dHeight: '200px',
		};
		template = this.diagramTemplate;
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
		let cardobject = document.querySelectorAll('.foreign-object .foreign-object');
		if (cardobject.length > 0) {
			cardobject.forEach(function (value, index) {
				value.style.zIndex = cardobject.length - index;
			});
		}
		if (data.data.employeeId == this.props.userDetail.employeeId) {
			return <PeopleRootNode {...this.props} data={data} userDetail={this.props.userDetail} />;
		}

		return (
			<OKRTabPanelCard
				{...this.props}
				data={data}
				userDetail={this.props.userDetail}
				t={this.props.t}
				tabFilter={this.props.tabFilter}
			/>
		);
	};
	rendereComplete() {
		// diagramInstance.reset();
		// diagramInstance.fitToPage();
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
		const { directReportResult } = this.props;
		//const { t } = useTranslation();
		// console.log('directReportResult', directReportResult);
		// console.log('userDetail', this.props.userDetail);
		let alignmentData = [];
		if (directReportResult.length <= 0) {
			return (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>Loading...</Typography>
					</Box>
				</Box>
			);
		} else {
			alignmentData =
				directReportResult &&
				directReportResult.length > 0 &&
				directReportResult.map((item, i) => {
					if (item.employeeId === this.props.userDetail.employeeId) {
						item.parent = '';
					} else {
						item.parent = this.props.userDetail.employeeId;
					}
					item.employeeId = isNaN(item.employeeId) ? String(item.employeeId) : item.employeeId;
					return item;
				});
		}
		return (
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
							snapSettings={{ constraints: SnapConstraints.None }}
							nodeTemplate={template}
							// backgroundColor='#6BA5D7'
							//configures data source settings
							dataSourceSettings={{
								id: 'employeeId',
								parentId: 'parent',
								//dataSource: new DataManager(localBindData),
								dataSource: new DataManager(alignmentData),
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
								///connectionPointOrigin: ConnectionPointOrigin.SamePoint,
								//enableAnimation: true,
								type: 'ComplexHierarchicalTree',
								// type: 'HierarchicalTree',
								orientation: 'LeftToRight',
								// orientation: 'TopToBottom',
								horizontalSpacing: 200,
								verticalSpacing: 130,
								//arrangement: ChildArrangement.Linear,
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
					</Box>
				</Box>
			</Box>
		);
	}
}

//sets default value for Node.
//sets default value for Node.
function nodeDefaults(obj, diagram) {
	//obj.backgroundColor = obj.data.color;
	obj.style = {
		fill: 'none',
		strokeColor: 'none',
		color: 'white',
		borderCorner: '30',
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
	obj.width = 500;
	obj.height = 180;
	obj.offsetX = 500;
	obj.offsetY = obj.data.index * 300;
	obj.pivot = { x: 1, y: 1 };
	obj.click = () => {};
	obj.isExpanded = true;
	return obj;
}
//sets default value for Connector.
function connectorDefaults(connector, diagram) {
	connector.targetDecorator.shape = 'None';
	connector.type = 'Orthogonal';
	connector.constraints = 0;
	connector.cornerRadius = 0;
	connector.targetDecorator.height = 10;
	connector.targetDecorator.width = 10;
	connector.style = { strokeColor: '#5B708B', strokeWidth: 2 };
	connector.targetDecorator.style = {
		fill: '#5B708B',
		strokeColor: '#5B708B',
	};
	return connector;
}
