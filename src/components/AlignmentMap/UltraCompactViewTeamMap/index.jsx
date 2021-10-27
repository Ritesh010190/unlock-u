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
import { IndividualSmallIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { getLocalStorageItem } from '../../../services/StorageService';
import KrResultItemCard from '../AlignmentListing/KrResultItemCard';
import { DiagramLayoutHelper } from '../DiagramHelper/diagram-layout-helper';
import { DiagramSelectionHelper } from '../DiagramHelper/diagram-selection-helper';
import { DiagramOkrHelper } from '../DiagramHelper/diagram-okr-helper';
import { DiagramJsonHelper } from '../DiagramHelper/diagram-json-helper';
import StandaloneCard from '../AlignmentListing/StandaloneCard';
// import UltraCompactStandaloneCard from '../AlignmentListing/UltraCompactStandaloneCard';
import UltraCompactObjectiveCard from '../AlignmentListing/UltraCompactObjectiveCard';
import okrJsonData from '../DiagramHelper/okr_data';
import DiagramOverview from '../DiagramHelper/diagram-overview-component';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import AlignmentImage from '../../../images/alignment-bg.svg';
import noRecordFound from '../../../images/search-placeholder.svg';
import { DiagramHelperUtil, MapTypes } from '../DiagramHelper/diagram-helper-util';
let diagramInstance;
let template;
let diagramTimer;
let diagramLayoutHelper;
let diagramSelectionHelper;
let diagramOkrHelper;
let alignmentData = [];
let ref_overview;
let diagramRendered = false;
export default class UltraCompactViewTeamMap extends SampleBase {
	constructor(props) {
		super(props);
		const { teamResult } = this.props;
		const userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
		this.state = {
			overviewProps: { diagramId: 'diagram' },
		};
		template = this.diagramTemplate.bind(this);
		DiagramHelperUtil.MapType = MapTypes.UltraCompactViewTeam;
		diagramLayoutHelper = new DiagramLayoutHelper();
		diagramSelectionHelper = new DiagramSelectionHelper();
		diagramOkrHelper = new DiagramOkrHelper();
		ref_overview = React.createRef();
	}

	updateNodeData(nextProps) {
		let nodes = diagramLayoutHelper.GetJsonNodes(diagramInstance);
		let okrObj = {};
		let krObj = {};
		nextProps.alignmentMapAction.value.forEach((item) => {
			if (item.okrId) {
				okrObj[item.okrId] = item;
			}
			if (item.krId) {
				krObj[item.krId] = item;
			}
		});

		// console.log('objs', okrObj, krObj);

		let nodeToUpdate = nextProps.alignmentMapAction.value
			.map((item) =>
				nodes.find(
					(node) =>
						(item.okrId && node.data.objectiveId === item.okrId) || (!item.okrId && node.data.objectiveId === item.krId)
				)
			)
			.filter((i) => i && i.data)
			.map((i) => ({ ...i.data }))
			.map((j) => ({
				...j,
				score:
					j.objectiveType === 1
						? okrObj[j.objectiveId]
							? okrObj[j.objectiveId].okrScore
							: j.score
						: krObj[j.objectiveId]
						? krObj[j.objectiveId].krScore
						: j.score,
				okrViewKeyResults: j.okrViewKeyResults.map((kr) => ({
					...kr,
					krScore: krObj[kr.krId] ? krObj[kr.krId].krScore : kr.krScore,
				})),
			}));

		// console.log(nodeToUpdate);

		nodeToUpdate.forEach((item) => {
			// console.log('...update heppens here...', item);
			setTimeout(() => {
				this.refreshNodeData(item);
			}, 0);
		});
	}

	checkUnreadFeedback(data) {
		const { alignResult } = this.props;

		const allUnread = alignResult.filter(
			(item) => item.isMyOkr && (item.isUnreadFeedback || item.okrViewKeyResults.some((i) => i.isUnreadFeedback))
		);

		const teamUnread = data.filter(
			(item) => item.isMyOkr && (item.isUnreadFeedback || item.okrViewKeyResults.some((i) => i.isUnreadFeedback))
		);

		// const teamUnread = allUnread && allUnread.length && allUnread.filter((item) => item.teamId);

		// console.log('team', this.props, allUnread);
		return {
			allUnread: allUnread.length + teamUnread.length,
			teamUnread: teamUnread.length,
		};
	}

	vmarkDataRead(data, objectiveId, krId) {
		data.forEach((item) => {
			if (item.objectiveId === objectiveId) {
				if (krId) {
					item.okrViewKeyResults.forEach((i) => {
						if (i.krId === krId) {
							i.isUnreadFeedback = false;
						}
						this.refreshNodeData(item);
					});
				} else {
					item.isUnreadFeedback = false;
					this.refreshNodeData(item);
				}
			}
		});
	}

	viewFeedbackUpdate(nextProps) {
		if (nextProps.alignmentMapAction.value && nextProps.alignmentMapAction.value.length) {
			let objectiveId = nextProps.alignmentMapAction.value[0].objectiveId;
			let krId = nextProps.alignmentMapAction.value[0].krId;
			this.markDataRead(alignmentData, objectiveId, krId);
			const { alignResult } = this.props;
			this.markDataRead(alignResult, objectiveId, krId);
			this.props.setIsUnreadFeedback(this.checkUnreadFeedback(alignmentData));
		}
	}

	shouldComponentUpdate(nextProps, nextState) {
		// console.log('update', nextProps.alignmentMapAction, this.props.alignmentMapAction);
		if (
			diagramInstance &&
			diagramInstance.nodes &&
			nextProps &&
			nextProps.alignmentMapAction &&
			nextProps.alignmentMapAction.value &&
			nextProps.alignmentMapAction.value.length &&
			// this.props.alignmentMapAction.value &&
			// this.props.alignmentMapAction.value.length &&
			nextProps.alignmentMapAction.status &&
			nextProps.alignmentMapAction.status === 'PENDING'
		) {
			let alignmentMapAction = {
				...nextProps.alignmentMapAction,
				status: 'PROCESSING',
			};
			this.props.setAlignmentMapAction(alignmentMapAction);

			// update node and diagram
			if (nextProps.alignmentMapAction.actionType === 'UPDATE_PROGRESS') {
				this.updateNodeData(nextProps);
			} else if (nextProps.alignmentMapAction.actionType === 'VIEW_FEEDBACK') {
				this.viewFeedbackUpdate(nextProps);
			}

			alignmentMapAction = {
				...nextProps.alignmentMapAction,
				status: 'COMPLETED',
			};
			this.props.setAlignmentMapAction(alignmentMapAction);
		}
		// return true;
		/* if (
			nextProps &&
			nextProps.alignmentMapAction &&
			(nextProps.alignmentMapAction.actionType !== this.props.alignmentMapAction.actionType ||
				nextProps.alignmentMapAction.status === 'RELOAD')
		) {
			return true;
		} */
		return false;
	}

	onItemClick(args) {
		switch (args.item.text) {
			case 'Zoom In':
				let zoomin = { type: 'ZoomIn', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomin);
				this.updateOverview();
				break;
			case 'Zoom Out':
				let zoomout = { type: 'ZoomOut', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomout);
				this.updateOverview();
				break;
			case 'Reset':
				diagramInstance.reset();
				this.layoutDiagram();
				break;
			case 'ToggleExpand':
				expandAll();
				break;
			case 'Map':
				ToggleButton();
				break;
			default:
				break;
		}
	}
	componentWillUnmount() {
		let diagramContainer = document.getElementById('diagram-container');
		if (diagramContainer) {
			//diagramContainer.removeEventListener("mousemove", this.handleDiagramAreaMouseMove);
			diagramContainer.removeEventListener('click', this.handleDiagramAreaMouseClick);
		}
	}
	componentDidMount() {
		let diagramContainer = document.getElementById('diagram-container');
		if (diagramContainer) {
			//diagramContainer.addEventListener('mousemove', this.handleDiagramAreaMouseMove);
			diagramContainer.addEventListener('click', this.handleDiagramAreaMouseClick.bind(this));
		}
	}
	handleDiagramAreaMouseClick(e) {
		diagramSelectionHelper.OnDiagramMouseClick(e, diagramInstance, diagramLayoutHelper, diagramOkrHelper);
	}
	handleDiagramAreaMouseMove(e) {
		diagramSelectionHelper.OnDiagramMouseMove(e, diagramInstance);
	}
	refreshNodeData(data) {
		let objectiveUniqueId = data.objectiveUniqueId;
		if (diagramInstance && objectiveUniqueId) {
			let templateNodes = diagramInstance.nodes.filter((n) => n.reactProps);
			let nodeToUpdate = templateNodes.find((n) => n.data && n.data.objectiveUniqueId === objectiveUniqueId);
			if (nodeToUpdate) {
				nodeToUpdate.data = data;
				let reactProps = nodeToUpdate.reactProps;
				reactProps.setOkrData.forEach((f) => {
					console.log('react props');
					f({ data: {} });
					f(nodeToUpdate);
				});
				if (reactProps.setKrData) {
					reactProps.setKrData.forEach((f) => {
						f({ data: {} });
						f(nodeToUpdate);
					});
				}
			}
		}
	}
	setReactProps(nodeId, propName, propValue) {
		if (diagramInstance && !diagramRendered) {
			let actualNode = diagramInstance.nodes.find((n) => n.id === nodeId);
			if (actualNode) {
				actualNode['reactProps'] = actualNode['reactProps'] ? actualNode['reactProps'] : [];
				actualNode['reactProps'][propName] = actualNode['reactProps'][propName]
					? actualNode['reactProps'][propName]
					: [];
				actualNode['reactProps'][propName].push(propValue);
			}
		}
	}
	diagramTemplate(node) {
		if (node.data) {
			if (node.data.objectiveType === 2) {
				const [nodeObj, setOkrData] = React.useState(node);
				this.setReactProps(node.data.diagramParentNodeId, 'setOkrData', setOkrData);
				return (
					<StandaloneCard
						{...this.props}
						data={nodeObj}
						userDetail={this.props.userDetail}
						handleDeleteOkr={this.props.handleDeleteOkr}
						setOpenDrawer={this.props.setOpenDrawer}
						setModalProps={this.props.setModalProps}
						updateProgress={this.props.updateProgress}
						showEditLoader={this.props.showEditLoader}
						isLocked={this.props.isLocked}
						diagramInstance={diagramInstance}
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
				if (node.data.isobjectiveType === 2) {
					return (
						<IconButton
							className={`connect-icon connect-icon-link ${node.data.isactionLevel > 0 ? 'default-icon' : ''}`}
						>
							<LinkIcon />
						</IconButton>
					);
				} else {
					return (
						<IconButton
							className={`connect-icon connect-icon-arrow ${node.data.isactionLevel > 0 ? 'default-icon' : ''}`}
						>
							<RightArrowIcon />
						</IconButton>
					);
				}
			}
			if (node.data.krItemId && node.id.indexOf('krResItem') >= 0) {
				const [nodeObj, setKrData] = React.useState(node);
				this.setReactProps(node.data.diagramParentNodeId, 'setKrData', setKrData);
				return (
					<KrResultItemCard
						{...this.props}
						data={nodeObj}
						krItemId={node.data.krItemId}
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
						diagramInstance={diagramInstance}
						// showApiMsgs={showApiMsgs}
						// isTabChanged={isTabChanged}
						// setIsTabChanged={setIsTabChanged}
						// addObjectiveCallback={addObjectiveCallback}
					/>
				);
			}
			if (node.id.indexOf('okrItem') >= 0) {
				const [nodeObj, setOkrData] = React.useState(node);
				this.setReactProps(node.id.substring(0, node.id.indexOf('_')), 'setOkrData', setOkrData);
				return (
					<UltraCompactObjectiveCard
						{...this.props}
						data={nodeObj}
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
						isLocked={this.props.isLocked}
						diagramInstance={diagramInstance}
						// showApiMsgs={showApiMsgs}
						// isTabChanged={isTabChanged}
						// setIsTabChanged={setIsTabChanged}
						// addObjectiveCallback={addObjectiveCallback}
					/>
				);
			}
		}
		return '';
	}
	setDiagramTimer() {
		if (diagramTimer) {
			clearTimeout(diagramTimer);
			this.toggleDiagramLoading(true);
		}
		diagramTimer = setTimeout(() => {
			this.toggleDiagramLoading(false);
			this.onAfterDiagramCreated();
			diagramRendered = true;
		}, 10);
	}
	onAfterDiagramCreated() {
		if (diagramInstance && diagramInstance.nodes) {
			diagramInstance.layout.type = null;
			diagramSelectionHelper.DoReverseConnection(diagramInstance);
			diagramOkrHelper.CreateOkrNodes(diagramInstance);
			this.layoutDiagram();
			let nodes = diagramLayoutHelper.GetJsonNodes(diagramInstance);
			for (let i = 0; i < nodes.length; i++) {
				let n = nodes[i];
				n.style.strokeColor = '#9CD3FF';
				n.style.fill = 'white';
			}
			diagramInstance.reset();
			diagramLayoutHelper.FocusMyOkrs(diagramInstance);
			diagramInstance.dataBind();
			//console.log('Dynamic creation done');
		}
	}
	layoutDiagram() {
		if (diagramInstance) {
			diagramSelectionHelper.HideExceptMyOkrs(diagramInstance);
			diagramLayoutHelper.FocusMyOkrs(diagramInstance);
			diagramOkrHelper['ref_overview'] = ref_overview;
			diagramLayoutHelper.DoCustomOkrLayout(diagramInstance, diagramOkrHelper);
			//this.updateOverview();
		}
	}
	updateOverview() {
		if (ref_overview && ref_overview.current) ref_overview.current.updateOverview();
	}
	toggleDiagramLoading(isShow) {
		let wText = document.querySelector('.control-section .welcome-content');
		if (wText) {
			wText.style.display = isShow ? '' : 'none';
		}
	}
	render() {
		DiagramHelperUtil.MapType = MapTypes.UltraCompactViewTeam;
		const { teamResult, teamStatus, t, teamOkrFilterData, alignmentFilterData } = this.props;
		this.setDiagramTimer();
		if (teamStatus === 'success' && teamResult && teamResult.length <= 0) {
			return (
				<>
					{alignmentFilterData.length || (teamOkrFilterData && teamOkrFilterData.length) ? (
						<Box display='flex' justifyContent='center'>
							<Box className='no-record-message' textAlign='center'>
								<Typography variant='h2' component='h2'>
									{t('CommonOOPS')}
								</Typography>
								<Typography variant='h3'>{t('allDone')}</Typography>
								<Typography>{t('noOkr')}</Typography>
								<img width='440' alt={t('globalSearchNoRecord')} src={noRecordFound} />
							</Box>
						</Box>
					) : (
						<Box className='welcome-content'>
							<Box textAlign='center'>
								<AnimatedIcon
									className=''
									width='519'
									type='image/svg+xml'
									alt='WelcomeImage'
									imagePath={AlignmentImage}
								/>
								<Typography variant='h2'>{t('teamNoDataMsg1')}</Typography>
								<Typography>{t('teamNoDataMsg2')}</Typography>
							</Box>
						</Box>
					)}
				</>
			);
		} else if (teamResult && teamResult.length <= 0) {
			return (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>{this.props.t('loading')}</Typography>
					</Box>
				</Box>
			);
		} else {
			alignmentData = teamResult;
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
			this.props.setIsUnreadFeedback(this.checkUnreadFeedback(alignmentData));
		}

		return (
			<Box className='diagram-control-pane okr-view-relaxed'>
				<MenuComponent items={this.menuItems} />
				<Box className='control-panel'>
					<Box className='control-section'>
						<Box className='content-wrapper'>
							<ToolbarComponent
								id='toolbar_diagram'
								clicked={this.onItemClick.bind(this)}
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
										text: 'Map',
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
							<Typography>{this.props.t('loading')}</Typography>
						</Box>
					</Box>
					<Box id='diagram-container' className='content-wrapper'>
						<DiagramComponent
							id='diagram'
							ref={(diagram) => (diagramInstance = diagram)}
							width={'100%'}
							//height={'1500px'}
							height={'calc(100vh - 232px)'}
							snapSettings={{ constraints: SnapConstraints.None }}
							nodeTemplate={template}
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
								type: 'ComplexHierarchicalTree',
								arrangement: ChildArrangement.Linear,
								horizontalSpacing: 120,
								verticalSpacing: 30,
							}}
							//Disables all interactions except zoom/pan
							tool={DiagramTools.ZoomPan}
							//Defines the default node and connector properties
							getNodeDefaults={(obj, diagram) => {
								/* tslint:disable:no-string-literal */
								obj.constraints = NodeConstraints.Default & ~NodeConstraints.Select;
							}}
							getConnectorDefaults={(connector, diagram) => {
								return connectorDefaults(connector, diagram);
							}}
							scrollChange={() => {
								if (ref_overview && ref_overview.current && !ref_overview.current.state.dragging) {
									this.updateOverview();
								}
							}}
						>
							<Inject services={[DataBinding, ComplexHierarchicalTree, LineDistribution]} />
						</DiagramComponent>
						<DiagramOverview ref={ref_overview} {...this.state.overviewProps}></DiagramOverview>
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
		};
		obj.width = 300;
		if (obj.data.objectiveType === 2) {
			if (obj.data.krUniqueId) {
				obj.id = 'sta-' + obj.data.krUniqueId;
			} else {
				obj.id = 'sta-' + obj.data.objectiveUniqueId;
			}
		}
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
			strokeWidth: 3,
		};
		return connector;
	}
}
function ToggleButton() {
	let element = document.querySelectorAll("[aria-label^='Map']");
	let x = document.getElementById('overview-panel');
	if (x.style.visibility === 'hidden') {
		x.style.visibility = 'visible';
		x.style.opacity = 1;
		element.forEach(function (tile) {
			tile.classList.add('active');
		});
	} else {
		x.style.visibility = 'hidden';
		x.style.opacity = 0;
		element.forEach(function (tile) {
			tile.classList.remove('active');
		});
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
/* function onAfterDiagramCreated() {
	if (diagramInstance && diagramInstance.nodes) {
		diagramInstance.layout.type = null;
		diagramSelectionHelper.DoReverseConnection(diagramInstance);
		diagramOkrHelper.CreateOkrNodes(diagramInstance);
		layoutDiagram();
		let nodes = diagramLayoutHelper.GetJsonNodes(diagramInstance);
		for (let i = 0; i < nodes.length; i++) {
			let n = nodes[i];
			n.style.strokeColor = '#9CD3FF';
			n.style.fill = 'white';
		}
		diagramInstance.reset();
		diagramLayoutHelper.FocusMyOkrs(diagramInstance);
		diagramInstance.dataBind();
		console.log('Dynamic creation done');
	}
}
function layoutDiagram() {
	if (diagramInstance) {
		diagramSelectionHelper.HideExceptMyOkrs(diagramInstance);
		diagramLayoutHelper.FocusMyOkrs(diagramInstance);
		diagramLayoutHelper.DoCustomOkrLayout(diagramInstance, diagramOkrHelper);
	}
} 
}
*/
