import React from 'react';
import {
	LayoutAnimation,
	DiagramTools,
	DataBinding,
	DiagramComponent,
	SnapConstraints,
	Inject,
	ComplexHierarchicalTree,
	ChildArrangement,
	LineDistribution,
	ConnectionPointOrigin,
	// OverviewComponent,
} from '@syncfusion/ej2-react-diagrams';
import { Box, Typography } from '@material-ui/core';
import { SampleBase } from '../RelaxedMap/sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { localBindData } from './peopleviewData';
import PeopleRootNode from '../AlignmentListing/PeopleRootNode';
import PeopleRelaxedCard from '../AlignmentListing/PeopleRelaxedCard';
import PeopleCompactCard from '../AlignmentListing/PeopleCompactCard';
import PeopleUltraCompactCard from '../AlignmentListing/PeopleUltraCompactCard';

let diagramInstance;
let template;

export default class PeopleMap extends SampleBase {
	constructor(props) {
		super(props);
		template = this.diagramTemplate;
		this.state = {
			hSpace: 200,
			vSpace: 130,
		};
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

		if (data && data.data.actionLevel !== 0) {
			if (this.props.tabFilter === 'peoplerelaxed') {
				return (
					<PeopleRelaxedCard
						{...this.props}
						data={data}
						userDetail={this.props.userDetail}
						handleDeleteOkr={this.props.handleDeleteOkr}
						setOpenDrawer={this.props.setOpenDrawer}
						setModalProps={this.props.setModalProps}
						updateProgress={this.props.updateProgress}
						showEditLoader={this.props.showEditLoader}
					/>
				);
			} else if (this.props.tabFilter === 'peoplecompact') {
				return (
					<PeopleCompactCard
						data={data}
						{...this.props}
						userDetail={this.props.userDetail}
						handleDeleteOkr={this.props.handleDeleteOkr}
						updateProgress={this.props.updateProgress}
						showEditLoader={this.props.showEditLoader}
					/>
				);
			} else {
				return (
					<PeopleUltraCompactCard
						data={data}
						{...this.props}
						userDetail={this.props.userDetail}
						handleDeleteOkr={this.props.handleDeleteOkr}
						updateProgress={this.props.updateProgress}
						showEditLoader={this.props.showEditLoader}
					/>
				);
			}
		}
		return <PeopleRootNode {...this.props} data={data} />;
	};
	rendereComplete() {
		if (diagramInstance) {
			diagramInstance.fitToPage();
			diagramInstance.zoomTo({ type: 'ZoomOut', zoomFactor: 0.5 });
			window.scrollTo({
				top: Math.ceil(diagramInstance.scroller.diagramHeight / 2) - 250,
				behavior: 'smooth',
			});
		}
	}

	render() {
		const { peopleResult } = this.props;
		let peopleData = [];
		if (peopleResult.length <= 0) {
			return (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>Loading...</Typography>
					</Box>
				</Box>
			);
		} else {
			peopleData =
				peopleResult &&
				peopleResult.length > 0 &&
				peopleResult.map((item, i) => {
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
										// tooltipText: 'ZoomOut',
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
								id: 'employeeUniqueId',
								parentId: 'parent',
								//dataSource: new DataManager(localBindData),
								dataSource: new DataManager(peopleData),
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
								// enableAnimation: true,
								type: 'ComplexHierarchicalTree',
								orientation: 'RightToLeft',
								// orientation: 'LeftToRight',
								horizontalSpacing: this.props.tabFilter === 'peopleultracompact' ? 100 : this.state.hSpace,
								verticalSpacing: this.props.tabFilter === 'peopleultracompact' ? 30 : this.state.vSpace,
								arrangement: ChildArrangement.Linear,
								// arrangement: ChildArrangement.NonLinear,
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
function nodeDefaults(obj, diagram, tab) {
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
		offset: { x: 0.49, y: 1.015 },
		borderColor: '#39a3fa',
	};
	obj.expandIcon.verticalAlignment = 'Center';
	obj.expandIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.offset = { x: 0.49, y: 1.015 };
	obj.collapseIcon.verticalAlignment = 'Center';
	obj.collapseIcon.margin = { left: 0, right: 0, top: 0, bottom: 0 };
	obj.collapseIcon.height = 24;
	obj.collapseIcon.width = 24;
	obj.collapseIcon.shape = '';
	obj.margin = { left: 10, right: 10, top: 0, bottom: 0 };
	obj.collapseIcon.fill = 'white';
	obj.collapseIcon.borderColor = '#39a3fa';
	if (tab === 'peoplerelaxed') {
		obj.width = 500;
		obj.height = 180;
	} else if (tab === 'peoplecompact') {
		obj.width = 500;
		obj.height = 118;
	} else {
		obj.width = 404;
		obj.height = 66;
	}
	obj.offsetX = 500;
	// obj.offsetY = obj.data.index * 300;
	if (obj.data && obj.data.actionLevel === 0) {
		obj.width = 120;
		obj.height = 120;
		obj.expandIcon.offset = { x: 0.5, y: 1.05 };
		obj.collapseIcon.offset = { x: 0.5, y: 1.05 };
	}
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
	// connector.ports = {
	// 	sourcePoint: { x: 400, y: -500 },
	// 	targetPoint: { x: 200, y: 400 },
	// };
	// connector.sourcePoint = { x: -400, y: -500 };

	return connector;
}
