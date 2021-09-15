import * as React from 'react';
import {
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
import { IndividualSmallIcon, VirtualLinkContributorIcon, LinkIcon } from '../../../config/svg/CommonSvg';
import { SampleBase } from './sample-base';
import { DataManager } from '@syncfusion/ej2-data';
import { MenuComponent } from '@syncfusion/ej2-react-navigations';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { getLocalStorageItem } from '../../../services/StorageService';
import ObjectiveCard from '../AlignmentListing/ObjectiveCard';
import KrResultItemCard from '../AlignmentListing/KrResultItemCard';
import StandaloneCard from '../AlignmentListing/StandaloneCard';
import { DiagramLayoutHelper } from '../DiagramHelper/diagram-layout-helper';
import { DiagramSelectionHelper } from '../DiagramHelper/diagram-selection-helper';
import { DiagramOkrHelper } from '../DiagramHelper/diagram-okr-helper';
import { DiagramJsonHelper } from '../DiagramHelper/diagram-json-helper';
import CompactStandaloneCard from '../AlignmentListing/CompactStandaloneCard';
import UltraCompactStandaloneCard from '../AlignmentListing/UltraCompactStandaloneCard';
import UltraCompactObjectiveCard from '../AlignmentListing/UltraCompactObjectiveCard';
import DiagramOverview from '../DiagramHelper/diagram-overview-component';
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
let scaleValue;
let previouseActiveNode = null;
export default class RelaxedMap extends SampleBase {
	constructor(props) {
		super(props);
		diagramRendered = false;
		const { alignResult } = this.props;
		const userDetail = JSON.parse(getLocalStorageItem('userDetail') || '{}');
		this.state = {
			overviewProps: { diagramId: 'diagram' }
		};
		template = this.diagramTemplate.bind(this);
		diagramLayoutHelper = new DiagramLayoutHelper();
		diagramSelectionHelper = new DiagramSelectionHelper();
		diagramOkrHelper = new DiagramOkrHelper();
		ref_overview = React.createRef();
	}
	setMapType() {
		switch (this.props.tabFilter) {
			case 'relaxed':
				DiagramHelperUtil.MapType = MapTypes.Relax;
				break;
			case 'compact':
				DiagramHelperUtil.MapType = MapTypes.CompactViewOkr;
				break;
			case 'ultracompact':
				DiagramHelperUtil.MapType = MapTypes.UltraCompactViewOkr;
				break;
		}
		diagramOkrHelper.Reset();
	}

	updateNodeData(nextProps) {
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
		let nodeToUpdate = null;
		if (DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr) {
			let nodes = diagramLayoutHelper.GetJsonNodes(diagramInstance);
			nodeToUpdate = nextProps.alignmentMapAction.value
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
		} else {
			nodeToUpdate = nextProps.alignmentMapAction.value
				.map((item) =>
					alignmentData.find(
						(node) => (item.okrId && node.objectiveId === item.okrId) || (!item.okrId && node.objectiveId === item.krId)
					)
				)
				.filter((i) => i)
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
					krCurrentValue: krObj[j.objectiveId] ? krObj[j.objectiveId].krCurrentValue : j.krCurrentValue,
					inValue: krObj[j.objectiveId] ? krObj[j.objectiveId].inValue : j.inValue,
					outValue: krObj[j.objectiveId] ? krObj[j.objectiveId].outValue : j.outValue,
					currencyInValue: krObj[j.objectiveId] ? krObj[j.objectiveId].currencyInValue : j.currencyInValue,
					currencyOutValue: krObj[j.objectiveId] ? krObj[j.objectiveId].currencyOutValue : j.currencyOutValue,

					okrViewKeyResults: j.okrViewKeyResults.map((kr) => ({
						...kr,
						krCurrentValue: krObj[kr.krId] ? krObj[kr.krId].krCurrentValue : kr.krCurrentValue,
						krScore: krObj[kr.krId] ? krObj[kr.krId].krScore : kr.krScore,
						inValue: krObj[kr.krId] ? krObj[kr.krId].inValue : kr.inValue,
						outValue: krObj[kr.krId] ? krObj[kr.krId].outValue : kr.outValue,
						currencyInValue: krObj[kr.krId] ? krObj[kr.krId].currencyInValue : kr.currencyInValue,
						currencyOutValue: krObj[kr.krId] ? krObj[kr.krId].currencyOutValue : kr.currencyOutValue,
					})),
				}));
			alignmentData.forEach((item) => {
				nodeToUpdate.forEach((i) => {
					if (i.objectiveId === item.objectiveId) {
						item.score = i.score;
						item.krCurrentValue = i.krCurrentValue;
						item.inValue = i.inValue;
						item.outValue = i.outValue;
						item.currencyInValue = i.currencyInValue;
						item.currencyOutValue = i.currencyOutValue;
						item.okrViewKeyResults = [...i.okrViewKeyResults];
					}
				});
			});
		}
		// console.log('nodeToUpdate', nodeToUpdate);



		// console.log('updated .........', alignmentData);

		nodeToUpdate.forEach((item) => {
			// console.log('...update happens here...', item);
			setTimeout(() => {
				this.refreshNodeData(item);
			}, 0);
		});

		// console.log('nodeToUpdate', nodeToUpdate);
	}

	checkUnreadFeedback(data) {
		const unreadFeedback =
			data &&
			data.length > 0 &&
			data.filter((item) => {
				if (item.isMyOkr && item.isUnreadFeedback) {
					return true;
				}
				const krList =
					item.isMyOkr &&
					item.okrViewKeyResults.length > 0 &&
					item.okrViewKeyResults.filter((kr) => kr.isUnreadFeedback);
				if (krList && krList.length > 0) {
					return true;
				}
				return false;
			});
		// .filter((i) => (this.props.tabValue === 1 && i.teamId > 0) || this.props.tabValue === 0);

		// console.log('unreadFeedback99', unreadFeedback);
		return unreadFeedback && unreadFeedback.length;
	}

	viewFeedbackUpdate(nextProps) {
		if (nextProps.alignmentMapAction.value && nextProps.alignmentMapAction.value.length) {
			let objectiveId = nextProps.alignmentMapAction.value[0].objectiveId;
			let krId = nextProps.alignmentMapAction.value[0].krId;
			alignmentData.forEach((item) => {
				if (item.objectiveId === objectiveId) {
					if (krId) {
						item.okrViewKeyResults.forEach((i) => {
							if (i.krId === krId) {
								i.isUnreadFeedback = false;
							}
							setTimeout(() => {
								this.refreshNodeData(item);
							}, 0);
						});
					} else {
						item.isUnreadFeedback = false;
						setTimeout(() => {
							this.refreshNodeData(item);
						}, 0);
					}
				}
			});
			this.props.setIsUnreadFeedback(this.checkUnreadFeedback(alignmentData));
		}
	}

	// shouldComponentUpdate(nextProps, nextState) {
	// 	// console.log('update', nextProps.alignmentMapAction, this.props.alignmentMapAction);
	// 	if (
	// 		diagramInstance &&
	// 		diagramInstance.nodes &&
	// 		nextProps &&
	// 		nextProps.alignmentMapAction &&
	// 		nextProps.alignmentMapAction.value &&
	// 		nextProps.alignmentMapAction.value.length &&
	// 		// this.props.alignmentMapAction.value &&
	// 		// this.props.alignmentMapAction.value.length &&
	// 		nextProps.alignmentMapAction.status &&
	// 		nextProps.alignmentMapAction.status === 'PENDING'
	// 	) {
	// 		let alignmentMapAction = {
	// 			...nextProps.alignmentMapAction,
	// 			status: 'PROCESSING',
	// 		};
	// 		this.props.setAlignmentMapAction(alignmentMapAction);

	// 		// update node and diagram
	// 		if (nextProps.alignmentMapAction.actionType === 'UPDATE_PROGRESS') {
	// 			this.updateNodeData(nextProps);
	// 		} else if (nextProps.alignmentMapAction.actionType === 'VIEW_FEEDBACK') {
	// 			this.viewFeedbackUpdate(nextProps);
	// 		}

	// 		alignmentMapAction = {
	// 			...nextProps.alignmentMapAction,
	// 			status: 'COMPLETED',
	// 		};
	// 		this.props.setAlignmentMapAction(alignmentMapAction);
	// 	}
	// 	// return true;
	// 	/* if (
	// 		nextProps &&
	// 		nextProps.alignmentMapAction &&
	// 		(nextProps.alignmentMapAction.actionType !== this.props.alignmentMapAction.actionType ||
	// 			nextProps.alignmentMapAction.status === 'RELOAD')
	// 	) {
	// 		return true;
	// 	} */
	// 	return false;
	// }
	onItemClick(args) {
		switch (args.item.text) {
			case 'Zoom In':
				let zoomin = { type: 'ZoomIn', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomin);
				this.updateOverview();
				//console.log('zoom', diagramInstance.scrollSettings.currentZoom);
				//this.setScaleValuePopper(diagramInstance);
				scaleValue = diagramInstance.scrollSettings.currentZoom;
				break;
			case 'Zoom Out':
				let zoomout = { type: 'ZoomOut', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomout);
				this.updateOverview();
				scaleValue = diagramInstance.scrollSettings.currentZoom;
				break;
			case 'Reset':
				diagramInstance.reset();
				if (DiagramHelperUtil.MapType === MapTypes.Relax)
					diagramSelectionHelper.RemoveAllSelection();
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
		if (DiagramHelperUtil.MapType === MapTypes.CompactViewOkr) {
			let nodeId = diagramSelectionHelper.GetNodeIdFromElement(e.target, diagramInstance);
			let node = diagramInstance.nodes.find((n) => n.id === nodeId);

			if (
				(!node && previouseActiveNode && previouseActiveNode.activeNode) ||
				(node &&
					previouseActiveNode &&
					previouseActiveNode.activeNode &&
					previouseActiveNode.objectiveId !== node.data.objectiveId)
			) {
				alignmentData.forEach((item) => {
					if (
						previouseActiveNode.objectiveId === item.objectiveId &&
						!e.target.closest('.kebab-icon') &&
						!e.target.closest('.settings-btn') &&
						((node && node.id.indexOf('_sourceIcon') < 0) || !node) &&
						((node && node.id.indexOf('_contributorIcon') < 0) || !node)
					) {
						previouseActiveNode.activeNode = false;
						item.activeNode = false;
						setTimeout(() => {
							this.refreshNodeData(item);
						}, 0);
					}
				});
			}

			if (node) {
				if (
					(DiagramHelperUtil.MapType === MapTypes.CompactViewOkr ||
						DiagramHelperUtil.MapType === MapTypes.CompactViewTeam) &&
					diagramSelectionHelper.IsOkrNode(node)
				) {
					let pendingNode =
						node.data.okrViewKeyResults && node.data.okrViewKeyResults.find((item) => item.krStatusId === 1);
					if (pendingNode) {
						node.data.activeNode = true;
						previouseActiveNode = { ...node.data };
						alignmentData.forEach((item) => {
							if (
								node.data.objectiveId === item.objectiveId &&
								!e.target.closest('.kebab-icon') &&
								!e.target.closest('.settings-btn') &&
								node.id.indexOf('_sourceIcon') < 0
							) {
								item.activeNode = true;
								setTimeout(() => {
									this.refreshNodeData(item);
								}, 0);
							}
						});
					}
				}
			}
		}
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
				this.refreshKrHelpers(nodeToUpdate.data);
			}
		}
	}
	refreshKrHelpers(data) {
		if (DiagramHelperUtil.MapType !== MapTypes.UltraCompactViewOkr) {
			if (data && diagramSelectionHelper && diagramInstance) {
				let krItems = [];
				if (data.objectiveType === 2) {
					krItems = [data];
				} else {
					krItems = data.okrViewKeyResults && data.okrViewKeyResults.length > 0 ? data.okrViewKeyResults : [];
				}
				let helperNode;
				let krNodeId = 'krResItem_';
				for (let i = 0; i < krItems.length; i++) {
					if (krItems[i].objectiveType === 2) {
						krNodeId += 'sta:';
					}
					krNodeId += krItems[i].krUniqueId;
					helperNode = diagramInstance.nodes.find((n) => n.id === krNodeId + '_srcNode_link_helper');
					if (helperNode && helperNode.annotations && helperNode.annotations.length > 0) {
						helperNode.annotations[0].content = diagramSelectionHelper.GetKrSelectionText(krItems[i], 'source');
						diagramInstance.dataBind();
						diagramSelectionHelper.AddSelectionStyleToKr(krItems[i]);
					}
					helperNode = diagramInstance.nodes.find((n) => n.id === krNodeId + '_targetNode_link_helper');
					if (helperNode && helperNode.annotations && helperNode.annotations.length > 0) {
						helperNode.annotations[0].content = diagramSelectionHelper.GetKrSelectionText(krItems[i], 'target');
						diagramInstance.dataBind();
						diagramSelectionHelper.AddSelectionStyleToKr(krItems[i]);
					}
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

				if (!actualNode['refreshMe']) {
					actualNode['refreshMe'] = this.refreshNodeData.bind(this);
				}
			}
		}
	}
	diagramTemplate(node) {
		if (node.data) {
			if (node.data.objectiveType === 2) {
				const [nodeObj, setOkrData] = React.useState(node);
				this.setReactProps(node.data.diagramParentNodeId, 'setOkrData', setOkrData);
				if (DiagramHelperUtil.MapType === MapTypes.CompactViewOkr) {
					return (
						<CompactStandaloneCard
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
				else if (DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr) {
					return (
						<UltraCompactStandaloneCard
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
				} else {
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
							tabFilter={this.props.tabFilter}
						/>
					);
				}
			}
			if (node.id.indexOf('_sourceIcon_virtual') >= 0 && node.data.isParentVirtualIcon && node.data.isMyOkr) {
				return (
					<IconButton className='connect-icon connect-icon-first virtual-link-button'>
						<VirtualLinkContributorIcon />
					</IconButton>
				);
			}
			if (node.id.indexOf('_contributorIcon_virtual') >= 0 && node.data.isMyOkr && node.data.isVirtualLink) {
				return (
					<IconButton className='connect-icon connect-icon-first virtual-link-button'>
						<VirtualLinkContributorIcon />
					</IconButton>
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
				let scalePropValue = (DiagramHelperUtil.MapType === MapTypes.Relax) ? scaleValue : undefined;
				if (DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr) {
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
						/>
					);
				} else {
					return (
						<ObjectiveCard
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
							scaleValue={scalePropValue}
							diagramInstance={diagramInstance}
						/>
					);
				}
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
			//setScaleValuePopper(diagramInstance);
			diagramInstance.dataBind();
			scaleValue = diagramInstance.scrollSettings.currentZoom;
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
		this.setMapType();
		const { alignResult } = this.props;
		this.setDiagramTimer();
		if (alignResult.length <= 0) {
			return (
				<Box className='welcome-content'>
					<Box textAlign='center'>
						<Typography>Loading...</Typography>
					</Box>
				</Box>
			);
		} else {
			alignmentData = alignResult;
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
		let className = (DiagramHelperUtil.MapType === MapTypes.CompactViewOkr) ? ' compact-tab' : '';
		let hSpace = 200;
		let vSpace = 130;
		if (DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr) {
			hSpace = 120;
			vSpace = 30;
		}
		return (
			<Box className={'diagram-control-pane okr-view-relaxed' + className}>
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
							<Typography>Loading...</Typography>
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
								horizontalSpacing: hSpace,
								verticalSpacing: vSpace,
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
		obj.width = 500;
		if (DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr) {
			obj.width = 300;
		}
		if (obj.data.objectiveType === 2) {
			if (obj.data.krUniqueId) {
				obj.id = 'sta-' + obj.data.krUniqueId;
			} else {
				obj.id = 'sta-' + obj.data.objectiveUniqueId;
			}
		}
		obj.height = diagramOkrHelper.GetOkrHeight(obj);
		obj.ports = [
			diagramOkrHelper.getLeftPort(obj),
			diagramOkrHelper.getRightPort(obj)
		];
		if (DiagramHelperUtil.MapType === MapTypes.Relax) {
			obj.ports.push(diagramOkrHelper.getVLeftPort(obj));
			obj.ports.push(diagramOkrHelper.getVRightPort(obj));
		}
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
		//connector.targetPadding = 10;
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