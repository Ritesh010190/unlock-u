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
import ObjectiveCard from '../AlignmentListing/ObjectiveCard';
import StandaloneCard from '../AlignmentListing/StandaloneCard';
import { Fragment } from 'react';
import { KeyResultAttributes } from '../../V2/Goals/KeyResult/KeyResultAttributes';

let diagramInstance;
let template;
export default class RelaxedMap extends SampleBase {
	constructor(props) {
		super(props);
		this.state = {
			dHeight: '200px',
			keyRes: false,
		};
		template = this.diagramTemplate;
	}

	componentWillReceiveProps() {
		if (
			this.props.listOkrResult &&
			this.props.listOkrResult.myGoalOkrResponses &&
			this.props.listOkrResult.myGoalOkrResponses.length > 0
		) {
			if (this.props.alignResult && this.props.alignResult.length > 0) {
				console.log(this.props.alignResult);
				console.log(this.props.listOkrResult);
			}
		}
	}

	componentDidMount() {
		if (this.props.listOkrResult) {
			console.log(this.props.listOkrResult);
		}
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
		if (data.data && data.data.objectiveType === 2) {
			return (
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
			);
		}
		return (
			<ObjectiveCard
				{...this.props}
				data={data}
				userDetail={this.props.userDetail}
				handleDeleteOkr={this.props.handleDeleteOkr}
				setModalProps={this.props.setModalProps}
				updateProgress={this.props.updateProgress}
				showEditLoader={this.props.showEditLoader}
				showAddGoalForm={this.props.showAddGoalForm}
				showAddGoal={this.props.showAddGoal}
				durationCycleDetail={this.props.durationCycleDetail}
				currentCycleEndDate={this.props.currentCycleEndDate}
				currentCycleId={this.props.currentCycleId}
				year={this.props.year}
				t={this.props.t}
				fetchOkr={this.props.fetchOkr}
				setGoalDetail={this.props.setGoalDetail}
				setIsGoalCreated={this.props.setIsGoalCreated}
				saveAndEditObjectiveAndKr={this.props.saveAndEditObjectiveAndKr}
				setFormSubmit={this.props.setFormSubmit}
				formSubmit={this.props.formSubmit}
				isGoalCreated={this.props.isGoalCreated}
				keyDetailObject={this.props.keyDetailObject}
				goalDetailObject={this.props.goalDetailObject}
				getAlignmentData={this.props.getAlignmentData}
				// showApiMsgs={showApiMsgs}
				// isTabChanged={isTabChanged}
				// setIsTabChanged={setIsTabChanged}
				// addObjectiveCallback={addObjectiveCallback}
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
		const { alignResult } = this.props;
		//const { t } = useTranslation();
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
			alignmentData =
				alignResult &&
				alignResult.length > 0 &&
				alignResult.map((item, i) => {
					//item.index = i + 1;
					if (item.parent.length === 0) {
						item.parent = '';
					}
					return item;
				});
		}

		return (
			<Fragment>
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
									connectionPointOrigin: ConnectionPointOrigin.SamePoint,
									enableAnimation: true,
									type: 'ComplexHierarchicalTree',
									// type: 'HierarchicalTree',
									orientation: 'LeftToRight',
									// orientation: 'TopToBottom',
									horizontalSpacing: 200,
									verticalSpacing: 130,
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
				{/* {this.state.keyRes &&
					<KeyResultAttributes
						open={this.state.keyRes}
						// keyData={keyData}
						// // handleDrawerClose={handleDrawerClose}
						// isKRAttributeUpdated={true}
						// setIsUpdated={setIsUpdated}
						// krAttrDateError={krAttrDateError}
						// setKeyAttribute={setKeyAttribute}
						// keyAttribute={keyAttribute}
						// setKRAttrDateError={setKRAttrDateError}
						// loader={krLoader}
						// {...props}
					/>
				} */}
			</Fragment>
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
