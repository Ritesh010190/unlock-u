import React, { Fragment } from 'react';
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
import TeamOkrRelaxedCard from '../AlignmentListing/TeamOkrRelaxedCard';
import { localBindData } from './teamsData';
import ObjectiveCard from '../AlignmentListing/ObjectiveCard';
import StandaloneCard from '../AlignmentListing/StandaloneCard';
import CompactObjectveCard from '../AlignmentListing/CompactObjectiveCard';
import CompactStandaloneCard from '../AlignmentListing/CompactStandaloneCard';
import UltraCompactObjectiveCard from '../AlignmentListing/UltraCompactObjectiveCard';
import UltraCompactStandaloneCard from '../AlignmentListing/UltraCompactStandaloneCard';
import TeamOkrCompactCard from '../AlignmentListing/TeamOkrCompactCard';
import TeamOkrUltraCompactCard from '../AlignmentListing/TeamOkrUltraCompactCard';

let diagramInstance;
let template;
export default class TeamMap extends SampleBase {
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

		if (data && data.data.objectiveId !== 0) {
			if (data.data && data.data.objectiveType === 2) {
				return (
					<Fragment>
						{this.props.tabFilter === 'relaxed' ? (
							<StandaloneCard
								{...this.props}
								data={data}
								userDetail={this.props.userDetail}
								handleDeleteOkr={this.props.handleDeleteOkr}
								setOpenDrawer={this.props.setOpenDrawer}
								setModalProps={this.props.setModalProps}
								updateProgress={this.props.updateProgress}
								showEditLoader={this.props.showEditLoader}
							/>
						) : this.props.tabFilter === 'compact' ? (
							<CompactStandaloneCard
								{...this.props}
								data={data}
								userDetail={this.props.userDetail}
								handleDeleteOkr={this.props.handleDeleteOkr}
								setOpenDrawer={this.props.setOpenDrawer}
								setModalProps={this.props.setModalProps}
								updateProgress={this.props.updateProgress}
								showEditLoader={this.props.showEditLoader}
							/>
						) : this.props.tabFilter === 'ultracompact' ? (
							<UltraCompactStandaloneCard
								{...this.props}
								data={data}
								userDetail={this.props.userDetail}
								handleDeleteOkr={this.props.handleDeleteOkr}
								setOpenDrawer={this.props.setOpenDrawer}
								setModalProps={this.props.setModalProps}
								updateProgress={this.props.updateProgress}
								showEditLoader={this.props.showEditLoader}
							/>
						) : (
							<></>
						)}
					</Fragment>
				);
			} else if (data.data && data.data.objectiveType === 1) {
				return (
					<Fragment>
						{this.props.tabFilter === 'relaxed' ? (
							<ObjectiveCard
								{...this.props}
								data={data}
								userDetail={this.props.userDetail}
								handleDeleteOkr={this.props.handleDeleteOkr}
								setModalProps={this.props.setModalProps}
								updateProgress={this.props.updateProgress}
								showEditLoader={this.props.showEditLoader}
							/>
						) : this.props.tabFilter === 'compact' ? (
							<CompactObjectveCard
								{...this.props}
								data={data}
								userDetail={this.props.userDetail}
								handleDeleteOkr={this.props.handleDeleteOkr}
								setModalProps={this.props.setModalProps}
								updateProgress={this.props.updateProgress}
								showEditLoader={this.props.showEditLoader}
							/>
						) : this.props.tabFilter === 'ultracompact' ? (
							<UltraCompactObjectiveCard
								{...this.props}
								data={data}
								userDetail={this.props.userDetail}
								handleDeleteOkr={this.props.handleDeleteOkr}
								setModalProps={this.props.setModalProps}
								updateProgress={this.props.updateProgress}
								showEditLoader={this.props.showEditLoader}
							/>
						) : (
							<></>
						)}
					</Fragment>
				);
			}
		}
		return (
			<Fragment>
				{this.props.tabFilter === 'relaxed' ? (
					<TeamOkrRelaxedCard
						{...this.props}
						data={data}
						currentUser={this.props.currentUser}
						userDetail={this.props.userDetail}
						t={this.props.t}
					/>
				) : this.props.tabFilter === 'compact' ? (
					<TeamOkrCompactCard
						{...this.props}
						data={data}
						currentUser={this.props.currentUser}
						userDetail={this.props.userDetail}
						t={this.props.t}
					/>
				) : this.props.tabFilter === 'ultracompact' ? (
					<TeamOkrUltraCompactCard
						{...this.props}
						data={data}
						currentUser={this.props.currentUser}
						userDetail={this.props.userDetail}
						t={this.props.t}
					/>
				) : (
					<></>
				)}
			</Fragment>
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
		const { teamResult } = this.props;
		let alignmentData = [];
		if (teamResult && teamResult.length <= 0) {
			return (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>Loading...</Typography>
					</Box>
				</Box>
			);
		} else {
			alignmentData =
				teamResult &&
				teamResult.length > 0 &&
				teamResult.map((item, i) => {
					//item.index = i + 1;
					if (item.parent.length === 0) {
						item.parent = '';
					}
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
								id: 'objectiveUniqueId',
								parentId: 'parent',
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
								connectionPointOrigin: ConnectionPointOrigin.SamePoint,
								enableAnimation: true,
								type: 'ComplexHierarchicalTree',
								// type: 'HierarchicalTree',
								orientation: 'LeftToRight',
								// orientation: 'TopToBottom',
								horizontalSpacing: 200,
								verticalSpacing:
									this.props.tabFilter === 'compact' ? 30 : this.props.tabFilter === 'ultracompact' ? 58 : 130,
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
							//Defines the default node and connector properties
							getNodeDefaults={(obj, diagram) => {
								/* tslint:disable:no-string-literal */
								return nodeDefaults(obj, diagram, this.props.tabFilter);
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
function nodeDefaults(obj, diagram, tabFilter) {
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
		offset: {
			x: tabFilter === 'compact' ? 0.26 : tabFilter === 'ultracompact' ? 0.5 : 0.16,
			y: tabFilter === 'ultracompact' ? 1.012 : 1.01,
		},
		borderColor: '#39a3fa',
	};
	obj.expandIcon.verticalAlignment = 'Center';
	obj.expandIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.offset = {
		x: tabFilter === 'compact' ? 0.26 : tabFilter === 'ultracompact' ? 0.5 : 0.16,
		y: tabFilter === 'ultracompact' ? 1.012 : 1.01,
	};
	obj.collapseIcon.verticalAlignment = 'Center';
	obj.collapseIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.height = 24;
	obj.collapseIcon.width = 24;
	obj.collapseIcon.shape = '';
	obj.margin = { left: 10, right: 10, top: 0, bottom: 0 };
	obj.collapseIcon.fill = 'white';
	obj.collapseIcon.borderColor = '#39a3fa';
	//obj.width = 500;
	obj.width = tabFilter === 'ultracompact' ? 404 : 500;
	//obj.height = 180;
	obj.height = tabFilter === 'compact' ? 110 : tabFilter === 'ultracompact' ? 41 : 180;
	obj.offsetX = 800;
	obj.offsetY = 100;
	// if (obj.data && obj.data.objectiveType === 1) {
	// 	obj.offsetY = obj.data.index * 120;
	// } else {
	// 	obj.offsetY = obj.data.index * 250;
	// }
	obj.pivot = { x: 1, y: 1 };
	obj.click = () => {};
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

		// connector.sourcePortID = sourceNode.ports[1].id;
		// connector.targetPortID = targetNode.ports[0].id;

		connector.targetDecorator.height = 20;
		connector.targetDecorator.width = 20;
		connector.style = { strokeWidth: 8, strokeColor: '#8E44AD' };
	}

	return connector;
}
