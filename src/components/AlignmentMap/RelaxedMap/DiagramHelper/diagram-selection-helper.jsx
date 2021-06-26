import { AnnotationConstraints, PortVisibility } from '@syncfusion/ej2-react-diagrams';
import { DiagramJsonHelper } from './diagram-json-helper';
let nodeSelectedStyle = {
	strokeColor: 'rgba(57,158,247,255)',
	fill: 'white',
	strokeWidth: 3,
};
let nodeDefaultStyle = {
	strokeColor: '#C8C8C8',
	fill: 'white',
	strokeWidth: 1,
};
let parentConnectorDefaultStyle = {
	strokeColor: '#5B708B',
	strokeWidth: 3,
	opacity: 1,
	decorator: {
		fill: '#5B708B',
		strokeColor: '#5B708B',
		opacity: 1,
	},
};
let parentConnectorHiddenStyle = {
	strokeColor: '#C8C8C8',
	strokeWidth: 3,
	opacity: 0.5,
	decorator: {
		fill: '#C8C8C8',
		strokeColor: '#C8C8C8',
		opacity: 0.5,
	},
};

let connectorDefaultStyle = {
	strokeColor: '#C8C8C8',
	strokeWidth: 1,
	opacity: 0.5,
};
let connectorSelectedStyle = {
	strokeColor: 'rgba(57,158,247,255)',
	strokeWidth: 2,
	opacity: 1,
};
let krResIdPrefix = "krResItem";
export class DiagramSelectionHelper {
	//#region Node Selection
	diagramIns;
	diagramOkrHelper;
	diagramLayoutHelper;
	allKrHelperLink = [];
	allKrHelperNodes = [];
	reachedMyOkr = true;
	helperNodeModel;
	laterVisibleObj = [];
	bindProps = DiagramJsonHelper.bindProps;
	constructor() {
		this.helperNodeModel = { width: 60, height: 20 }
	}
	SetHelpers(diagramInstance, diagramLayoutHelper, diagramOkrHelper) {
		this.diagramIns = diagramInstance;
		this.diagramOkrHelper = diagramOkrHelper;
		this.diagramLayoutHelper = diagramLayoutHelper;
	}
	//#region - Node Shadow Effect
	ToggleNodeShadow(e, diagramInstance) {
		let isClearAllShadow = true;
		if (e.target) {
			let target = e.target;
			let gElement;
			let okrNodeId;
			let nodeTemplateElement = target.closest(".foreign-object");
			if (nodeTemplateElement) {
				okrNodeId = nodeTemplateElement.id.substring(0, nodeTemplateElement.id.indexOf("_"));
				if (okrNodeId === "krResItem" || okrNodeId === "okrItem") {
					let strId = nodeTemplateElement.id.substring(okrNodeId.length + 1)
					strId = strId.substring(0, strId.indexOf("_"));
					let krNode = this.GetNode(okrNodeId + "_" + strId, diagramInstance);
					if (krNode && krNode.data)
						okrNodeId = krNode.data.diagramParentNodeId;
				}
				gElement = document.getElementById(okrNodeId + "_groupElement");
			}
			if (!gElement) {
				okrNodeId = target.id.substring(0, target.id.indexOf("_"));
				gElement = document.getElementById(okrNodeId + "_groupElement");
			}
			if (gElement) {
				//[id*='_groupElement']
				isClearAllShadow = false;
				gElement.classList.add("svg-hover-shadow");
			}
		}
		if (isClearAllShadow) {
			document.querySelectorAll(".svg-hover-shadow").forEach(element => {
				element.classList.remove("svg-hover-shadow");
			});
		}
	}
	//#endregion

	//#region - Reverse Connection
	DoReverseConnection(diagramInstance) {
		let ins = this;
		diagramInstance.connectors.forEach((c) => {
			if (!this.IsSelectionHelper(c)) {
				let sourceNode = diagramInstance.nodes.find((n) => n.id === c.sourceID);
				let targetNode = diagramInstance.nodes.find((n) => n.id === c.targetID);
				if (sourceNode && targetNode) {
					c.sourcePortID = sourceNode.ports[1].id;
					c.targetPortID = targetNode.ports[0].id;
					if (sourceNode.data && sourceNode.data.isParentOkr) {
						c.sourceDecorator.shape = "Arrow";
						c.sourceDecorator.style.strokeColor = parentConnectorDefaultStyle.decorator.strokeColor;
						c.sourceDecorator.style.fill = parentConnectorDefaultStyle.decorator.fill;
						c.targetDecorator.shape = "none";
					}
				}
				c.visible = true;
				//diagramInstance.dataBind();
			}
		});
	}
	//#endregion

	//#region  - Kr result item selection
	GetKrResultItem(args) {
		if (args && args.actualObject && args.actualObject.id.indexOf(krResIdPrefix + '_') >= 0) {
			return args.actualObject;
		}
		return null;
	}
	GetKrData(krItemNode) {
		let okrData = krItemNode.data;
		let krItemId = krItemNode.data.krItemId;
		if (okrData && krItemId && okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			return okrData.okrViewKeyResults.find(kr => kr[this.bindProps.krId] === krItemId);
		}
		return null;
	}
	OnClickDiagram(args, diagramInstance, diagramLayoutHelper, diagramOkrHelper) {
		this.SetHelpers(diagramInstance, diagramLayoutHelper, diagramOkrHelper);
		this.RemoveAllSelection();
		if (args && args.actualObject) {
			if (args.actualObject.id.indexOf("_contributorIcon") >= 0) {
				this.OnOkrIconClick(args.actualObject, "contributor");
			} else if (args.actualObject.id.indexOf("_sourceIcon") >= 0) {
				this.OnOkrIconClick(args.actualObject, "source")
			}
			else {
				let krItemNode = this.GetKrResultItem(args);
				if (krItemNode && krItemNode.data && krItemNode.data.krItemId) {
					let rootKrNode = this.GetRootKrNode(krItemNode);
					if (rootKrNode && rootKrNode.data && rootKrNode.data.krItemId) {
						this.SelectKrResult(rootKrNode);
						this.ToggleParentConnectorStyle(parentConnectorHiddenStyle);
					}
				}
			}
		}
	}
	OnOkrIconClick(node, iconType) {
		this.ToggleExpand(node, iconType);
		console.log(iconType + " clicked!");

	}
	RefreshLayout() {
		this.diagramLayoutHelper.DoCustomOkrLayout(this.diagramIns, this.diagramOkrHelper);
		let ins = this;
		if (this.laterVisibleObj && this.laterVisibleObj.length > 0) {
			setTimeout(() => {
				while (ins.laterVisibleObj.length > 0) {
					ins.SetObjVisibility(ins.diagramIns, ins.laterVisibleObj.pop(), true);
				}
			}, 20);
		}
	}
	ToggleExpand(iconNode, type) {
		if (iconNode && iconNode.data) {
			var actualNodeId = iconNode.id.substring(0, iconNode.id.indexOf('_'));
			var actualNode = this.diagramIns.nodes.find((n) => n.id === actualNodeId);

			if (!actualNode || !actualNode.data) return;
			if (type === "contributor" && !actualNode.data.isParentOkr && actualNode.outEdges && actualNode.outEdges.length > 0) {
				this.ToggleNodeVisibility(actualNode, true, !actualNode.data.isExpanded, false);
				actualNode.data.isExpanded = !actualNode.data.isExpanded;
				this.RefreshLayout();
				return;
			}
			if (type === "source" && (actualNode.data.isParentOkr || actualNode.data.isMyOkr) && actualNode.inEdges && actualNode.inEdges.length > 0) {
				this.ToggleNodeVisibility(actualNode, true, !actualNode.data.isExpanded, true);
				actualNode.data.isExpanded = !actualNode.data.isExpanded;
				this.RefreshLayout();
				return;
			}
		}
	}
	SetObjVisibility(diagramIns, node, visibility) {
		if (node.children && node.children.length > 0) {
			for (let i = 0; i < node.children.length; i++) {
				let cNode = diagramIns.nodes.find(n => n.id === node.children[i]);
				if (cNode) {
					cNode.data.visible = visibility;
					this.SetObjVisibility(diagramIns, cNode, visibility);
				}
			}
		}
		let gpId = node.id + '_groupElement';
		let gpEle = document.getElementById(gpId);
		if (gpEle) {
			gpEle.style.display = visibility ? '' : 'none';
		}
		let htmlId = node.id + '_html_element';
		let htmlEle = document.getElementById(htmlId);
		if (htmlEle) {
			htmlEle.style.display = visibility ? '' : 'none';
		}
	}
	GetContributorIconNode(nodeId) {
		return this.diagramIns.nodes.find((n) => n.id === nodeId + "_contributorIcon");
	}
	GetSourceIconNode(nodeId) {
		return this.diagramIns.nodes.find((n) => n.id === nodeId + "_sourceIcon");
	}
	ToggleNodeHelpers(node, toggleVisibility) {
		let contributorNode = this.GetContributorIconNode(node.id);
		if (contributorNode) {
			//contributorNode.visible = toggleVisibility;
			this.SetNodeVisibility(contributorNode, toggleVisibility);
		}
		let sourceIcon = this.GetSourceIconNode(node.id);
		if (sourceIcon) {
			//sourceIcon.visible = toggleVisibility;
			this.SetNodeVisibility(sourceIcon, toggleVisibility);
		}
	}
	SetNodeVisibility(node, visibility) {
		//node.visible = visibility;
		if (node.data)
			node.data.visible = visibility;
		if (!visibility) {//only hide will work here
			if (node.children && node.children.length > 0) {
				for (let i = 0; i < node.children.length; i++) {
					let cNode = this.diagramIns.nodes.find(n => n.id === node.children[i]);
					if (cNode) {
						this.SetNodeVisibility(cNode, visibility);
					}
				}
			}
			let gpId = node.id + '_groupElement';
			let gpEle = document.getElementById(gpId);
			if (gpEle) {
				gpEle.style.display = visibility ? '' : 'none';
			}
			let htmlId = node.id + '_html_element';
			let htmlEle = document.getElementById(htmlId);
			if (htmlEle) {
				htmlEle.style.display = visibility ? '' : 'none';
			}
		}
		else {
			this.laterVisibleObj.push(node);
		}
	}
	ToggleNodeVisibility(node, isStartNode, toggleVisibility, isParent) {
		let skipEdges = false;
		if (!isStartNode && toggleVisibility && !node.data.isExpanded) {
			skipEdges = true;
		}
		if (!skipEdges) {
			let edgePropName = isParent ? "inEdges" : "outEdges";
			let edges = node[edgePropName];
			for (let i = 0; edges && i < edges.length; i++) {
				this.ToggleEdges(edges[i], toggleVisibility, isParent);
			}
		}
		if (!isStartNode) {
			this.SetNodeVisibility(node, toggleVisibility);
			this.ToggleNodeHelpers(node, toggleVisibility);
		}
	}
	ToggleEdges(cId, toggleVisibility, isParent) {
		let edgeNodePropName = isParent ? "sourceID" : "targetID";
		let con = this.diagramIns.connectors.find((c) => c.id === cId);
		let connectedNode = this.diagramIns.nodes.find((n) => n.id === con[edgeNodePropName]);
		this.ToggleNodeVisibility(connectedNode, false, toggleVisibility, isParent);
		//con.visible = toggleVisibility;
		this.SetNodeVisibility(con, toggleVisibility);
	}
	HideExceptMyOkrs(diagramInstance) {
		this.SetHelpers(diagramInstance);
		let nodesToHide = diagramInstance.nodes.filter((j) => {
			if (j.data && !j.data.isMyOkr && j.data.jsonNode)
				return true;
		});
		for (let i = 0; i < nodesToHide.length; i++) {
			this.SetNodeVisibility(nodesToHide[i], false);
			this.ToggleNodeHelpers(nodesToHide[i], false);
		}
		for (let i = 0; i < diagramInstance.connectors.length; i++) {
			this.SetNodeVisibility(diagramInstance.connectors[i], false);
		}
	}

	GetRootKrNode(krItemNode) {
		let parentNode = krItemNode;
		let isParentKrFound = true;
		while (isParentKrFound) {
			let krData = this.GetKrData(parentNode);
			let parentKrNode = this.GetNode(krResIdPrefix + '_' + krData[this.bindProps.krParent]);
			if (parentKrNode && parentKrNode.data && parentKrNode.data.krItemId) {
				parentNode = parentKrNode;
			} else {
				isParentKrFound = false;
			}
		}
		return parentNode;
	}
	IsNullOrUndefined(obj) {
		return obj == null || obj === undefined;
	}
	IsSelectionHelper(obj) {
		return obj && obj.id.indexOf('_link_helper') >= 0;
	}
	GetOrCreateHelperLink(srcHelperNode, targetHelperNode) {
		let linkId = srcHelperNode.id + '_' + targetHelperNode.id + '_link_helper';
		let link = this.GetConnector(linkId);
		if (!link || !link.id) {
			link = {
				sourceID: srcHelperNode.id,
				targetID: targetHelperNode.id,
				sourcePortID: srcHelperNode.id + '-right-mid-port',
				targetPortID: targetHelperNode.id + '-left-mid-port',
				id: srcHelperNode.id + '_' + targetHelperNode.id + '_link_helper',
				sourceDecorator: { shape: 'None' },
				targetDecorator: { shape: 'None' },
				type: 'Bezier',
			};
			link.style = {
				strokeColor: connectorSelectedStyle.strokeColor,
				strokeWidth: connectorSelectedStyle.strokeWidth,
			};
			this.diagramIns.add(link);
			this.allKrHelperLink.push(link);
		}
		return link;
	}
	CanHighlight(krNode) {
		if (krNode.data && krNode.data.diagramParentNodeId) {
			let parentNodeId = krNode.data.diagramParentNodeId;
			let parentNode = this.GetNode(parentNodeId);
			return parentNode.data.visible;
		}
		return false;
	}
	SetNodeProperty(node, name, value) {
		let curNode = this.diagramIns.nodes.find(n => n.id == node.id);
		if (curNode) {
			curNode[name] = value;
		}
		node[name] = value;
	}
	CreateConnections(krNode) {
		let krData = this.GetKrData(krNode);
		let srcKrId = krData[this.bindProps.krId];
		let targetElementIds = krData.childOkrs;
		let srcKrNode = this.GetNode(krResIdPrefix + '_' + srcKrId);
		if (this.CanHighlight(srcKrNode)) {
			let srcHelperNode = this.GetOrCreateHelperNode(srcKrId, 'source', srcKrNode, krData);
			for (let i = 0; i < targetElementIds.length; i++) {
				let targetKrNode = this.GetNode(krResIdPrefix + '_' + targetElementIds[i]);
				if (this.CanHighlight(targetKrNode)) {
					let targetKrData = this.GetKrData(targetKrNode);

					if (targetKrData && targetKrData.childOkrs) {
						this.SelectKrResult(targetKrNode, targetKrData, targetKrNode.data.okr);
					}
					// let isMyOkr = targetKrNode.data.okr && !this.IsNullOrUndefined(targetKrNode.data.okr.isMyOkr) &&
					// 	targetKrNode.data.okr.isMyOkr;
					// if (!this.reachedMyOkr && isMyOkr) {
					// 	this.reachedMyOkr = true;
					// }
					let targetHelperNode = this.GetOrCreateHelperNode(
						krResIdPrefix + '_' + targetElementIds[i],
						'target',
						targetKrNode,
						targetKrData
					);
					this.SetNodeProperty(srcHelperNode, "visible", true);
					this.SetNodeProperty(targetHelperNode, "visible", true);

					let link = this.GetOrCreateHelperLink(srcHelperNode, targetHelperNode);
					link.visible = true;
				}
			}
		}
	}
	CreateSourceHelperNode(nodeId, krNode, krData) {
		let parentNodeId = krNode.data.diagramParentNodeId;
		let parentNode = this.GetNode(parentNodeId);
		let helperNode = {
			id: nodeId,
			width: this.helperNodeModel.width,
			height: this.helperNodeModel.height,
			style: {
				strokeColor: nodeSelectedStyle.strokeColor,
				fill: nodeSelectedStyle.strokeColor,
				strokeWidth: 1,
			},
			annotations: [
				{
					constraints: AnnotationConstraints.ReadOnly,
					style: {
						color: 'white',
						opacity: 1
					},
				},
			],
			// pivot: { x: 0, y: 0 },
			ports: [
				{
					style: {
						strokeColor: '#366F8C',
						fill: '#366F8C',
					},
					shape: 'Square',
					id: nodeId + '-right-mid-port',
					visibility: PortVisibility.Hidden,
					offset: {
						x: 1,
						y: 0.5,
					},
				},
			],
			visible: false
		};
		let strokeWidth = 0;
		let topPt = this.getTopPt(parentNode);
		helperNode.offsetX = topPt.x + parentNode.width + 15;
		helperNode.offsetY = topPt.y - strokeWidth + krNode.margin.top + krNode.height / 2;
		if (!this.IsNullOrUndefined(krData.outValue)) {
			helperNode.annotations[0].content = krData.outValue.toString();;
		}
		this.diagramIns.add(helperNode);
		this.allKrHelperNodes.push(helperNode);
		return helperNode;
	}
	getTopPt(node) {
		return { x: node.offsetX - node.pivot.x * node.width, y: node.offsetY - node.pivot.y * node.height }
	}
	CreateTargetHelperNode(nodeId, krNode, krData) {
		let helperNode = {
			id: nodeId,
			width: this.helperNodeModel.width,
			height: this.helperNodeModel.height,
			// pivot: { x: 0, y: 0 },
			visible: false,
			shape: {
				type: 'Path',
				data: 'M 0 5 L 5 0 L 20 0 L 20 10 L 5 10 z',
			},
			style: {
				strokeColor: nodeSelectedStyle.strokeColor,
				fill: 'white',
				strokeWidth: 1,
			},
			annotations: [
				{
					constraints: AnnotationConstraints.ReadOnly,
					style: {
						color: nodeSelectedStyle.strokeColor,
						textAlign: 'Right'
					},
					horizontalAlignment: 'Left'
				},
			],
			ports: [
				{
					style: {
						strokeColor: '#366F8C',
						fill: '#366F8C',
					},
					shape: 'Square',
					id: nodeId + '-left-mid-port',
					visibility: PortVisibility.Hidden,
					offset: {
						x: 0,
						y: 0.5,
					},
				},
			],
		};
		let parentNodeId = krNode.data.diagramParentNodeId;
		let parentNode = this.GetNode(parentNodeId);
		// if (!this.reachedMyOkr) {
		// 	helperNode.shape = { type: 'Basic', shape: 'Ellipse' };
		// 	helperNode.width = helperNode.height = 24;
		// 	let helperIconNode = {
		// 		id: helperNode.id + '_icon',
		// 		excludeFromLayout: true,
		// 	};
		// 	helperNode.offsetX = krNode.offsetX - helperNode.width - 5;
		// 	helperNode.offsetY = krNode.offsetY + krNode.height / 2 - helperNode.height / 2;

		// 	helperIconNode.width = helperIconNode.height = 11;
		// 	helperIconNode.shape = {
		// 		type: 'Path',
		// 		data:
		// 			'M6.71854 6.18852L4.52411 3.9941C4.35506 3.82488 4.08076 3.82488 3.91168 3.9941C3.74249 4.16315 3.74249 4.43745 3.91168 4.60652L6.10611 6.80094C6.19072 6.88555 6.30144 6.92784 6.41233 6.92784C6.52321 6.92784 6.63393 6.88555 6.71854 6.80094C6.88773 6.63187 6.88773 6.35757 6.71854 6.18852Z M9.30956 5.10748L8.50042 4.2982C8.33967 4.13758 8.07932 4.13758 7.91856 4.2982C7.75779 4.45895 7.75779 4.71958 7.91856 4.8802L8.72769 5.68948C9.58252 6.54444 9.5817 7.94559 8.72769 8.81111C7.873 9.6658 6.47184 9.66512 5.60605 8.81111L4.79676 8.00198C4.63614 7.84123 4.37552 7.84123 4.21475 8.00198C4.05398 8.16275 4.05398 8.42321 4.21475 8.58385L5.02595 9.39504C5.61947 9.9806 6.39611 10.2736 7.1711 10.2736C7.94773 10.2736 8.72301 9.97936 9.31158 9.39106C10.4841 8.20251 10.4833 6.28108 9.30956 5.10748Z M6.41524 2.2132L5.60405 1.40185C4.41579 0.229494 2.49423 0.230447 1.31857 1.40583C0.146083 2.59424 0.147035 4.51566 1.32063 5.68925L2.12992 6.49854C2.21017 6.57892 2.3155 6.6191 2.42085 6.6191C2.52605 6.6191 2.6314 6.57892 2.71178 6.4984C2.87253 6.33779 2.87253 6.07717 2.71178 5.91654L1.9025 5.10725C1.04768 4.25243 1.04849 2.85128 1.9025 1.98576C2.75745 1.13107 4.1586 1.13191 5.02413 1.98576L5.83341 2.79504C5.99418 2.95581 6.25451 2.95581 6.41528 2.79504C6.57601 2.63443 6.57601 2.37381 6.41524 2.2132Z',
		// 	};
		// 	helperIconNode.style = {
		// 		strokeColor: nodeSelectedStyle.strokeColor,
		// 		fill: 'white',
		// 		strokeWidth: 1,
		// 	};
		// 	helperIconNode.offsetX = helperNode.offsetX + helperNode.width / 2;
		// 	helperIconNode.offsetY = helperNode.offsetY + helperNode.height / 2;
		// 	this.diagramIns.add(helperIconNode);
		// 	this.allKrHelperNodes.push(helperIconNode);
		// } else 
		// {
		let topPt = this.getTopPt(parentNode);
		let krspace = 0;
		helperNode.offsetX = topPt.x + krNode.margin.left - helperNode.width / 2;
		helperNode.offsetY = topPt.y - krspace + krNode.margin.top + krNode.height / 2;
		if (!this.IsNullOrUndefined(krData.inValue)) {
			helperNode.annotations[0].content = krData.inValue.toString();;
		}
		//}
		this.diagramIns.add(helperNode);
		this.allKrHelperNodes.push(helperNode);
		return helperNode;
	}
	GetOrCreateHelperNode(krId, type, krNode, krData) {
		let nodeId = type === 'source' ? krId + '_srcNode_link_helper' : krId + '_targetNode_link_helper';
		let helperNode = this.diagramIns.getNodeObject(nodeId);
		if (!helperNode || !helperNode.id) {
			if (type === 'source') {
				helperNode = this.CreateSourceHelperNode(nodeId, krNode, krData);
			} else {
				helperNode = this.CreateTargetHelperNode(nodeId, krNode, krData);
			}
		}
		helperNode.visible = false;
		return helperNode;
	}
	RemoveAllSelection() {
		// this.reachedMyOkr = false;
		this.RemoveClass('.kr-item', 'selected');
		for (let i = 0; i < this.allKrHelperNodes.length; i++) {
			this.diagramIns.remove(this.allKrHelperNodes[i]);
			//this.GetNode(this.allKrHelperNodes[i].id).visible = false;
		}
		for (let i = 0; i < this.allKrHelperLink.length; i++) {
			this.diagramIns.remove(this.allKrHelperLink[i]);
			//this.GetConnector(this.allKrHelperLink[i].id).visible = false;
		}
		this.ToggleParentConnectorStyle(parentConnectorDefaultStyle);
	}
	ToggleParentConnectorStyle(style) {
		let ins = this;
		this.diagramIns.connectors.forEach((c) => {
			if (!ins.IsSelectionHelper(c)) {
				c.style.strokeColor = style.strokeColor;
				c.style.opacity = style.opacity;
				if (c.targetDecorator) {
					c.targetDecorator.style.strokeColor = style.decorator.strokeColor;
					c.targetDecorator.style.fill = style.decorator.fill;
					c.targetDecorator.style.opacity = style.decorator.opacity;
				}
				if (c.sourceDecorator) {
					c.sourceDecorator.style.strokeColor = style.decorator.strokeColor;
					c.sourceDecorator.style.fill = style.decorator.fill;
					c.sourceDecorator.style.opacity = style.decorator.opacity;
				}
			}
		});
		//this.diagramIns.dataBind();
	}
	GetNode(nodeId, diagramInstance) {
		let nodeModel;
		let diaIns = diagramInstance ? diagramInstance : this.diagramIns;
		if (diaIns) {
			nodeModel = diaIns.nodes.find((n) => n.id === nodeId);
		}
		return nodeModel;
	}
	GetConnector(connectorId) {
		let connModel = this.diagramIns.connectors.find((c) => c.id === connectorId);
		return connModel;
	}

	SelectKrResult(krNode) {
		if (krNode.visible) {
			let krData = this.GetKrData(krNode);
			this.AddClassToElement('kr_' + krData[this.bindProps.krId])
			if (krData && krData.childOkrs) {
				let ins = this;
				krData.childOkrs.forEach((childId) => {
					ins.AddClassToElement('kr_' + childId);
				});
				this.CreateConnections(krNode);
			}
		}
	}
	RemoveClass(selector, className) {
		document.querySelectorAll(selector).forEach((element) => {
			element.classList.remove(className);
			element.style.border = '1px solid #cde4ef';
			element.style['box-shadow'] = 'none';
		});
	}
	AddClassToElement(elementId) {
		let element = document.getElementById(elementId);
		//element.classList.add(className);
		element.style.border = '2px solid ' + nodeSelectedStyle.strokeColor;
		element.style['box-shadow'] = '0px 10px 30px rgba(41, 41, 41, 0.2)';
	}
	//#endregion
}
