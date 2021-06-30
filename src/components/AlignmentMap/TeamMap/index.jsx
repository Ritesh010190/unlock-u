import * as React from 'react';
import {
	LayoutAnimation,
	DataBinding,
	DiagramComponent,
	SnapConstraints,
	NodeConstraints,
	Inject,
	DiagramTools,
	ComplexHierarchicalTree,
	ChildArrangement,
	LineDistribution,
	ConnectionPointOrigin,
	ConnectorConstraints,
} from '@syncfusion/ej2-react-diagrams';
import { Box, IconButton, Typography } from '@material-ui/core';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import { IndividualSmallIcon } from '../../../config/svg/CommonSvg';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { getLocalStorageItem } from '../../../services/StorageService';
import ObjectiveCard from '../AlignmentListing/ObjectiveCard';
import KrResultItemCard from '../AlignmentListing/KrResultItemCard';
import StandaloneCard from '../AlignmentListing/StandaloneCard';
import { DiagramLayoutHelper } from './DiagramHelper/diagram-layout-helper';
import { DiagramSelectionHelper } from './DiagramHelper/diagram-selection-helper';
import { DiagramOkrHelper } from './DiagramHelper/diagram-okr-helper';
import { DiagramJsonHelper } from './DiagramHelper/diagram-json-helper';
import okrJsonData from './DiagramHelper/okr_data';
import TeamOkrCard from '../AlignmentListing/TeamOkrCard';
import CompactObjectveCard from '../AlignmentListing/CompactObjectiveCard';
import CompactStandaloneCard from '../AlignmentListing/CompactStandaloneCard';
import UltraCompactObjectiveCard from '../AlignmentListing/UltraCompactObjectiveCard';
import UltraCompactStandaloneCard from '../AlignmentListing/UltraCompactStandaloneCard';

let diagramInstance;
let template;
let diagramTimer;
let diagramLayoutHelper;
let diagramSelectionHelper;
let diagramOkrHelper;
let alignmentData = [];
export default class TeamMap extends SampleBase {
	constructor(props) {
		super(props);
		const { alignResult } = this.props;
		const userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
		this.state = {
			mapData: alignResult,
			loggedInUser: userDetail,
		};
		template = this.diagramTemplate;
		diagramLayoutHelper = new DiagramLayoutHelper();
		diagramSelectionHelper = new DiagramSelectionHelper();
		diagramOkrHelper = new DiagramOkrHelper();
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
	componentWillUnmount() {
		let diagramContainer = document.getElementById('diagram-container');
		// if (diagramContainer)
		// 	diagramContainer.removeEventListener("mousemove", this.handleDiagramAreaMouseMove);
	}
	componentDidMount() {
		let diagramContainer = document.getElementById('diagram-container');
		// if (diagramContainer)
		// 	diagramContainer.addEventListener('mousemove', this.handleDiagramAreaMouseMove);
	}
	handleDiagramAreaMouseMove(e) {
		diagramSelectionHelper.ToggleNodeShadow(e, diagramInstance);
	}
	diagramTemplate = (node) => {
		if (node.data) {
			if (node.data.objectiveType === 2) {
				return (
					<StandaloneCard
						{...this.props}
						data={node}
						userDetail={this.props.userDetail}
						handleDeleteOkr={this.props.handleDeleteOkr}
						setOpenDrawer={this.props.setOpenDrawer}
						setModalProps={this.props.setModalProps}
						updateProgress={this.props.updateProgress}
						showEditLoader={this.props.showEditLoader}
						isLocked={this.props.isLocked}
					/>
				);
			}
			if (node.id.indexOf('contributorIcon') >= 0 && node.data.isContributorExist && !node.data.isParentOkr) {
				return (
					<IconButton className='connect-icon connect-icon-first'>
						<IndividualSmallIcon />
					</IconButton>
				);
			}
			if (node.id.indexOf('sourceIcon') >= 0 && node.data.isSourceExist) {
				return (
					<IconButton className='connect-icon connect-icon-arrow'>
						<RightArrowIcon />
					</IconButton>
				);
			}
			if (node && node.data.objectiveId !== 0) {
				if (node.data && node.data.objectiveType === 2) {
					return (
						<>
							{this.props.tabFilter === 'relaxed' ? (
								<StandaloneCard
									{...this.props}
									data={node}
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
									data={node}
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
									data={node}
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
						</>
					);
				} else if (node.data && node.data.objectiveType === 1) {
					return (
						<>
							{this.props.tabFilter === 'relaxed' ? (
								<ObjectiveCard
									{...this.props}
									data={node}
									userDetail={this.props.userDetail}
									handleDeleteOkr={this.props.handleDeleteOkr}
									setModalProps={this.props.setModalProps}
									updateProgress={this.props.updateProgress}
									showEditLoader={this.props.showEditLoader}
								/>
							) : this.props.tabFilter === 'compact' ? (
								<CompactObjectveCard
									{...this.props}
									data={node}
									userDetail={this.props.userDetail}
									handleDeleteOkr={this.props.handleDeleteOkr}
									setModalProps={this.props.setModalProps}
									updateProgress={this.props.updateProgress}
									showEditLoader={this.props.showEditLoader}
								/>
							) : this.props.tabFilter === 'ultracompact' ? (
								<UltraCompactObjectiveCard
									{...this.props}
									data={node}
									userDetail={this.props.userDetail}
									handleDeleteOkr={this.props.handleDeleteOkr}
									setModalProps={this.props.setModalProps}
									updateProgress={this.props.updateProgress}
									showEditLoader={this.props.showEditLoader}
								/>
							) : (
								<></>
							)}
						</>
					);
				}
			}
			return (
				<TeamOkrCard
					{...this.props}
					data={node}
					currentUser={this.props.currentUser}
					userDetail={this.props.userDetail}
					t={this.props.t}
				/>
			);
		}
	};
	setDiagramTimer() {
		if (diagramTimer) {
			clearTimeout(diagramTimer);
			this.toggleDiagramLoading(true);
			console.log('onAfterDiagramCreated cleared');
		}
		diagramTimer = setTimeout(() => {
			console.log('onAfterDiagramCreated started');
			this.toggleDiagramLoading(false);
			onAfterDiagramCreated();
		}, 10);
	}
	toggleDiagramLoading(isShow) {
		let wText = document.querySelector('.control-section .welcome-content');
		if (wText) {
			wText.style.display = isShow ? '' : 'none';
		}
	}
	render() {
		const { teamResult } = this.props;
		this.setDiagramTimer();
		if (teamResult && teamResult.length <= 0) {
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
			alignmentData = teamResult;
			//alignmentData = okrJsonData;
			alignmentData =
				alignmentData &&
				alignmentData.length > 0 &&
				alignmentData.map((item, i) => {
					//item.index = i + 1;
					if (item.parent.length === 0) {
						item.parent = '';
					}
					return item;
				});
			DiagramJsonHelper.UpdateHelperProperties(alignmentData);
		}

		return (
			<Box className='diagram-control-pane okr-view-relaxed'>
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
									/*{
										type: 'Button',
										//tooltipText: 'Reset',
										text: 'ToggleExpand',
										//prefixIcon: 'e-diagram-icons e-diagram-reset',
									},*/
								]}
							/>
						</Box>
					</Box>
				</Box>
				<Box className='control-section'>
					<Box className='welcome-content'>
						<Box textAlign='center'>
							<Typography>Loading...</Typography>
						</Box>
					</Box>
					<Box id='diagram-container' className='content-wrapper'>
						<DiagramComponent
							id='diagram'
							ref={(diagram) => (diagramInstance = diagram)}
							width={'100%'}
							//height={'1500px'}
							height={'calc(100vh - 222px)'}
							snapSettings={{ constraints: SnapConstraints.None }}
							nodeTemplate={template}
							scrollSettings={{
								scrollLimit: 'infinity',
							}}
							// backgroundColor='#6BA5D7'
							//configures data source settings
							dataSourceSettings={{
								id: 'objectiveUniqueId',
								parentId: 'parent',
								dataSource: new DataManager(alignmentData),
								doBinding: (nodeModel, data, diagram) => {
									//nodeModel.excludeFromLayout = true;
									nodeDefaults(nodeModel, diagram);
								},
							}}
							layout={{
								connectionPointOrigin: ConnectionPointOrigin.SamePoint,
								type: 'HierarchicalTree',
								//orientation: 'LeftToRight',
								horizontalSpacing: 200,
								verticalSpacing: 130,
								//arrangement: ChildArrangement.Linear,
								// getLayoutInfo: (node, options) => {
								// 	/* tslint:disable:no-string-literal */
								// 	if (node.data['TextToShow'] === 'General Manager') {
								// 		options.assistants.push(options.children[0]);
								// 		options.children.splice(0, 1);
								// 	}
								// 	if (!options.hasSubTree) {
								// 		options.type = 'Right';
								// 	}
								// },
							}}
							//Disables all interactions except zoom/pan
							//tool={DiagramTools.ZoomPan}
							//Configures automatic layout

							//Defines the default node and connector properties
							getNodeDefaults={(obj, diagram) => {
								/* tslint:disable:no-string-literal */
								obj.constraints = NodeConstraints.Default & ~NodeConstraints.Select;
							}}
							getConnectorDefaults={(connector, diagram) => {
								return connectorDefaults(connector, diagram);
							}}
							click={(args) => {
								diagramSelectionHelper.OnClickDiagram(args, diagramInstance, diagramLayoutHelper, diagramOkrHelper);
							}}
						>
							<Inject services={[DataBinding, ComplexHierarchicalTree, LineDistribution]} />
						</DiagramComponent>
					</Box>
				</Box>
				{/* <button onClick={() => expandAll()}>Expand All</button> */}
			</Box>
		);
	}
}

//sets default value for Node.
function nodeDefaults(obj, diagram) {
	obj.constraints = NodeConstraints.Default & ~NodeConstraints.Select;
	if (!diagramSelectionHelper.IsSelectionHelper(obj)) {
		//obj.visible = false;
		obj.style = {
			fill: 'none',
			strokeColor: 'none',
			strokeWidth: 1,
			color: 'white',
		};
		obj.shape = {
			cornerRadius: 6,
			// type: 'HTML'
		};
		obj.width = 500;
		obj.height = diagramOkrHelper.GetOkrHeight(obj);
		obj.ports = [diagramOkrHelper.getLeftPort(obj), diagramOkrHelper.getRightPort(obj)];
	}
	return obj;
}
//sets default value for Connector.
function connectorDefaults(connector, diagram) {
	connector.constraints = ConnectorConstraints.Default & ~ConnectorConstraints.Select;
	if (!diagramSelectionHelper.IsSelectionHelper(connector)) {
		connector.targetDecorator.shape = 'Arrow';
		connector.type = 'Orthogonal'; // "Bezier";
		// connector.type = "Bezier";
		connector.visible = false;
		connector.cornerRadius = 100;
		connector.targetDecorator.height = 10;
		connector.targetDecorator.width = 10;
		connector.style = { strokeColor: '#5B708B', strokeWidth: 3 };
		connector.targetDecorator.style = {
			fill: '#5B708B',
			strokeColor: '#5B708B',
		};
		return connector;
	}
}
function expandAll(isOnLoad = false) {
	//fits the diagram content within the viewport
	// if (diagramInstance) {
	diagramInstance.fitToPage();
	if (diagramInstance) {
		setTimeout(
			() => {
				for (let i = 0; i < diagramInstance.nodes.length; i++) {
					diagramInstance.nodes[i].isExpanded = isOnLoad ? false : !diagramInstance.nodes[i].isExpanded;
				}
			},
			isOnLoad ? 1000 : 100
		);
	}
	// }
}
function onAfterDiagramCreated() {
	if (diagramInstance && diagramInstance.nodes) {
		diagramInstance.layout.type = null;

		diagramSelectionHelper.DoReverseConnection(diagramInstance);
		diagramOkrHelper.CreateOkrNodes(diagramInstance);
		diagramSelectionHelper.HideExceptMyOkrs(diagramInstance);
		diagramLayoutHelper.FocusMyOkrs(diagramInstance);
		diagramLayoutHelper.DoCustomOkrLayout(diagramInstance, diagramOkrHelper);
		let nodes = diagramLayoutHelper.GetJsonNodes(diagramInstance);
		//let nodes = diagramInstance.nodes;
		for (let i = 0; i < nodes.length; i++) {
			let n = nodes[i];
			n.style.strokeColor = '#9CD3FF';
			n.style.fill = 'white';
		}

		//diagramInstance.dataBind();
		console.log('Dynamic creation done');
	}
}
