import { DiagramHelperUtil as Util } from './diagram-helper-util';
let diagramIns;
let layoutNodes;
let diagramOkrHelper;
export class DiagramLayoutHelper {
	constructor(diagramInstance) {
		this.SetDiagramInstance(diagramInstance);
	}
	SetDiagramInstance(diagramInstance, diagramOkrHelperIns) {
		diagramIns = diagramInstance;
		diagramOkrHelper = diagramOkrHelperIns;
	}
	//#region - Custom Own Layout
	DoCustomOkrLayout(diagramInstance, diagramOkrHelper) {
		this.SetDiagramInstance(diagramInstance, diagramOkrHelper);
		diagramInstance.nodes.forEach((n) => {
			n.offsetX = 0;
			n.offsetY = 0;
		});
		let myOkrData = diagramInstance.nodes.filter((j) => {
			if (j.data && !j.excludeFromLayout && j.data.employeeId === 0) return true;
		});
		myOkrData = myOkrData.sort(function (n1, n2) {
			return n1.data.sIndex - n2.data.sIndex;
		});
		let startY = 0;
		for (let i = 0; i < myOkrData.length; i++) {
			startY = startY ? startY : myOkrData[i].offsetY;
			this.PositionNodes(diagramInstance, myOkrData[i], myOkrData[i].offsetX, startY, myOkrData[i].height, true);
			this.PositionNodes(diagramInstance, myOkrData[i], myOkrData[i].offsetX, startY, myOkrData[i].height, false);
			let nodes = diagramInstance.nodes.sort(function (n1, n2) {
				return n2.offsetY + n2.height - (n1.offsetY + n1.height);
			});
			startY = nodes[0].offsetY + nodes[0].height / 2 + 30;
		}
	}
	PositionNodes(diagramInstance, currentNode, startX, startY, maxHeight, isParentArrangement) {
		currentNode.offsetX = startX;
		currentNode.offsetY = startY + currentNode.height / 2;
		diagramOkrHelper.UpdateChildOffsets(currentNode);
		let parentnodes = [];
		if (isParentArrangement) parentnodes = this.GetParentNodes(diagramInstance, currentNode);
		else parentnodes = this.GetChildNodes(diagramInstance, currentNode);
		startY = this.RenderChildNodes(diagramInstance, parentnodes, startX, startY, maxHeight, isParentArrangement);
		return startY;
	}

	RenderChildNodes(diagramInstance, parentnodes, startX, startY, maxheight, isparentarrangement) {
		for (let i = 0; i < parentnodes.length; i++) {
			let sX = isparentarrangement ? startX - parentnodes[i].width - 200 : startX + parentnodes[i].width + 200;
			startY = this.PositionNodes(
				diagramInstance,
				parentnodes[i],
				sX,
				startY,
				this.GetMaxHeight(maxheight, parentnodes[i]),
				isparentarrangement
			);
			if (parentnodes.length - 1 > i) {
				startY = startY + parentnodes[i].height + 30;
			}
		}
		return startY;
	}

	GetMaxHeight(maxheight, node) {
		return maxheight > node.height ? maxheight : node.height;
	}

	GetParentNodes(diagramInstance, currentnode) {
		var ns = [];
		var ps = currentnode.data.parent;
		for (let i = 0; i < ps.length; i++) {
			var node = diagramInstance.nodes.find(
				(n) => n.data && n.data.visible && n.data.objectiveUniqueId === ps[i].toString()
			);
			if (node) {
				ns.push(node);
			}
		}
		return ns;
	}

	GetChildNodes(diagramInstance, currentnode) {
		var ns = [];
		var oEdges = currentnode.outEdges;
		for (let i = 0; i < oEdges.length; i++) {
			var con = diagramInstance.connectors.find((n) => n.id === oEdges[i]);
			var node = diagramInstance.nodes.find((n) => n.data && n.data.visible && n.id === con.targetID);
			if (node) {
				ns.push(node);
			}
		}
		return ns;
	}
	//#endregion
	//#region -- Focus Okr Secion
	FocusMyOkrs(diagramInstance) {
		let myOkrData = diagramInstance.nodes.filter((j) => {
			return j.data && !j.excludeFromLayout && j.data.employeeId === 0;
		});
		if (myOkrData && myOkrData.length > 0) {
			let layoutHSpace = diagramInstance.layout.horizontalSpacing;
			let extraLeftRightSpace = 50;
			let totalWidth = myOkrData[0].width * 3 + 2 * layoutHSpace + extraLeftRightSpace; // layout spacing;
			let intialZoom = diagramInstance.scrollSettings.viewPortWidth / totalWidth;

			let currentZoom = diagramInstance.scrollSettings.currentZoom;
			let zoomDiff = currentZoom - intialZoom;
			let zoomDiffPercentage = zoomDiff / intialZoom;
			let zoomOutOptions = { type: 'ZoomOut', zoomFactor: zoomDiffPercentage };
			//diagramInstance.zoomTo(zoomOutOptions);
			let scrollx = myOkrData[0].offsetX - diagramInstance.scrollSettings.viewPortWidth / 2; //((myOkrData[0].offsetX * intialZoom) - (diagramInstance.scrollSettings.viewPortWidth / 2));
			//scrollx= scrollx * intialzoom;
			let scrollSettings = {
				//Sets scroll status
				horizontalOffset: -scrollx,
				verticalOffset: -5000,
			};
			diagramInstance.scrollSettings = scrollSettings;
			diagramInstance.dataBind();
		}
	}
	//#endregion

	//#region -- Dock To Top Section
	DockToTop(diagramInstance, diagramOkrHelperIns) {
		this.SetDiagramInstance(diagramInstance, diagramOkrHelperIns);
		this.MoveToTop();
	}
	GetLayoutNodes() {
		if (Util.isNullOrUndefined(layoutNodes)) {
			layoutNodes = diagramIns.nodes.filter((item, index, array) => !item.excludeFromLayout);
		}
		return layoutNodes;
	}
	MoveToTop() {
		let nodes = this.GetLayoutNodes().sort(function (n1, n2) {
			return n2.offsetX - n1.offsetX;
		});
		let updatedNodes = [];
		nodes.forEach((item, index, array) => {
			let lowYChildNode = this.GetLowestYNode(item['outEdges']);
			if (lowYChildNode) {
				let y = this.GetAvailableY(updatedNodes, item, item.offsetX, lowYChildNode.offsetY);
				if (y) {
					item.offsetY = y;
					diagramOkrHelper.UpdateChildOffsets(item);
					updatedNodes.push(item);
				}
			}
		});
	}
	GetAvailableY(updatedNodes, node, x, y) {
		let samePosNode = this.GetSameLocationNode(updatedNodes, x, y);
		if (samePosNode) {
			y = this.GetAvailableY(updatedNodes, node, x, y + samePosNode.height + 130);
		}
		return y;
	}

	GetSameLocationNode(updatedNodes, x, y) {
		let node = updatedNodes.find((n) => n.offsetX === x && n.offsetY === y);
		if (node !== null && node !== undefined && node.id !== null && node.id !== undefined) {
			return node;
		}
		return null;
	}
	MoveToTop_bkp() {
		let levelOffsetX = this.GetAllLevelsXValues();
		for (let i = 0; i < levelOffsetX.length; i++) {
			let nodes = this.GetSameLevelNodes(levelOffsetX[i]);
			let prevY = 0;
			let prevNode = null;
			let i = 0;
			nodes.forEach((item, index, array) => {
				i = index;
				let lowYChildNode = this.GetLowestYNode(item['outEdges']);
				if (lowYChildNode !== null && lowYChildNode !== undefined) {
					if (i === 0) {
						//&& this.IsSibling(item, prevNode)
						item.offsetY = lowYChildNode.offsetY;
						diagramOkrHelper.UpdateChildOffsets(item);
					} else {
						if (prevY < lowYChildNode.offsetY) {
							item.offsetY = lowYChildNode.offsetY;
							diagramOkrHelper.UpdateChildOffsets(item);
						} else {
							item.offsetY = prevY;
							diagramOkrHelper.UpdateChildOffsets(item);
						}
					}
					prevY = item.offsetY + 200 + diagramIns.layout.verticalSpacing;
					//200 is min node height
					prevNode = item;
				}
			});
		}
	}
	GetLowestYNode(outEdges) {
		let node;
		if (!Util.isNullOrUndefined(outEdges) && outEdges.length > 0) {
			let cnode;
			for (let i = 0; i < outEdges.length; i++) {
				let edge = diagramIns.getConnectorObject(outEdges[i]);
				cnode = diagramIns.getNodeObject(edge.targetID);
				if (node === null || node === undefined || cnode.offsetY < node.offsetY) {
					node = cnode;
				}
			}
		}
		return node;
	}
	GetAllLevelsXValues() {
		let allOffsetX = this.GetLayoutNodes().map((x) => x.offsetX);
		let uniqueX = allOffsetX.filter((item, index) => {
			return allOffsetX.indexOf(item) === index;
		});
		return uniqueX.sort(function (n1, n2) {
			return n2 - n1;
		}); //descending order
	}
	GetSameLevelNodes(offsetX) {
		return this.GetLayoutNodes()
			.filter((item, index, array) => item.offsetX === offsetX)
			.sort(function (n1, n2) {
				return n1.offsetY - n2.offsetY;
			});
	}
	IsSibling(node1, node2) {
		let inEdges1 = node1.inEdges;
		let inEdges2 = node1.inEdges;
		if (!Util.isNullOrUndefined(inEdges1) && !Util.isNullOrUndefined(inEdges2)) {
			for (let i = 0; i < inEdges1.length; i++) {
				for (let j = 0; j < inEdges2.length; j++) {
					if (inEdges1[i] == inEdges2[j]) {
						return true;
					}
				}
			}
		}
		return false;
	}
	//#endregion
}
