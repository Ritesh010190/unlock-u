import { DiagramHelperUtil as Util } from './diagram-helper-util';
let diagramIns;
let diagramOkrHelper;
let layoutNodes;
export class DiagramLayoutHelper {
	constructor(diagramInstance) {
		this.SetDiagramInstance(diagramInstance);
	}
	SetDiagramInstance(diagramInstance, diagramOkrHelperIns) {
		diagramIns = diagramInstance;
		diagramOkrHelper = diagramOkrHelperIns;

	}
	//#region - Custom Own Layout
	GetLayoutNodes(diagramIns) {
		let ins = this;
		layoutNodes = diagramIns.nodes.filter((j) => {
			if (!ins.IsHelperNode(j) && j.data && j.data.visible && j.data.jsonNode)
				return true;
		});
		return layoutNodes;
	}
	IsHelperNode(obj) {
		return obj && (obj.id.indexOf('_contributorIcon') >= 0 || obj.id.indexOf('_sourceIcon') >= 0 ||
			obj.id.indexOf('_link_helper') >= 0 || obj.id.indexOf("okrItem_") >= 0 ||
			obj.id.indexOf("krResItem_") >= 0)
	}
	DoCustomOkrLayout(diagramInstance, diagramOkrHelper) {
		this.SetDiagramInstance(diagramInstance, diagramOkrHelper);
		diagramInstance.nodes.forEach((n) => {
			n.offsetX = 0;
			n.offsetY = 0;
		});
		let nodeList = this.GetLayoutNodes(diagramInstance);
		let myOkrData = nodeList.filter((j) => {
			if (j.data && j.data.visible && j.data.isMyOkr)
				return true;
		});
		myOkrData = myOkrData.sort(function (n1, n2) {
			return (n1.data.sIndex) - (n2.data.sIndex);
		});
		let startY = 0;
		for (let i = 0; i < myOkrData.length; i++) {
			startY = startY ? startY : myOkrData[i].offsetY;
			this.PositionNodes(diagramInstance, myOkrData[i], myOkrData[i].offsetX, startY, myOkrData[i].height, true);
			this.PositionNodes(diagramInstance, myOkrData[i], myOkrData[i].offsetX, startY, myOkrData[i].height, false);
			let nodes = nodeList.sort(function (n1, n2) {
				return (n2.offsetY + n2.height) - (n1.offsetY + n1.height);
			});
			startY = nodes[0].offsetY + (nodes[0].height / 2) + 30;
		}
	}		
	PositionNodes(diagramInstance, currentNode, startX, startY, maxHeight, isParentArrangement) {
		currentNode.offsetX = startX;
		currentNode.offsetY = startY + currentNode.height / 2;
		diagramOkrHelper.UpdateChildOffsets(currentNode);
		let parentnodes = [];
		if (isParentArrangement)
			parentnodes = this.GetParentNodes(diagramInstance, currentNode);
		else
			parentnodes = this.GetChildNodes(diagramInstance, currentNode);
		startY = this.RenderChildNodes(diagramInstance, parentnodes, startX, startY, maxHeight, isParentArrangement);
		return startY;
	}

	RenderChildNodes(diagramInstance, parentnodes, startX, startY, maxheight, isparentarrangement) {
		for (let i = 0; i < parentnodes.length; i++) {
			let sX = isparentarrangement ? (startX - parentnodes[i].width - 200) : (startX + parentnodes[i].width + 200);
			startY = this.PositionNodes(diagramInstance, parentnodes[i], sX, startY, this.GetMaxHeight(maxheight, parentnodes[i]), isparentarrangement);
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
			var node = this.GetLayoutNodes(diagramInstance).find((n) => n.data && n.data.visible && n.data.objectiveUniqueId === ps[i].toString());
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
			var node = this.GetLayoutNodes(diagramInstance).find((n) => n.data && n.data.visible && n.id === con.targetID);
			if (node) {
				ns.push(node);
			}
		}
		return ns;
	}
	//#endregion
	//#region -- Focus Okr Secion
	FocusMyOkrs(diagramInstance) {
		let ins = this;
		let nodeList = this.GetLayoutNodes(diagramInstance);
		let myOkrData = nodeList.filter((j) => {
			return j.data && j.data.visible && j.data.isMyOkr
		});
		if (myOkrData && myOkrData.length > 0) {
			let layoutHSpace = diagramInstance.layout.horizontalSpacing;
			let extraLeftRightSpace = 50;
			let totalWidth = (myOkrData[0].width * 3) + (2 * layoutHSpace) + extraLeftRightSpace; // layout spacing;
			let intialZoom = diagramInstance.scrollSettings.viewPortWidth / totalWidth;

			let currentZoom = diagramInstance.scrollSettings.currentZoom;
			let zoomDiff = currentZoom - intialZoom;
			let zoomDiffPercentage = zoomDiff / intialZoom;
			let zoomOutOptions = { type: 'ZoomOut', zoomFactor: zoomDiffPercentage };
			//diagramInstance.zoomTo(zoomOutOptions);
			let scrollX = myOkrData[0].offsetX - diagramInstance.scrollSettings.viewPortWidth / 2;//((myOkrData[0].offsetX * intialZoom) - (diagramInstance.scrollSettings.viewPortWidth / 2));
			let scrollY = myOkrData[0].offsetY - myOkrData[0].height / 2;//((myOkrData[0].offsetX * intialZoom) - (diagramInstance.scrollSettings.viewPortWidth / 2));
			//scrollx= scrollx * intialzoom;
			let scrollSettings = {
				//Sets scroll status
				horizontalOffset: -(scrollX),
				verticalOffset: -(scrollY)
			}
			diagramInstance.scrollSettings = scrollSettings;
			diagramInstance.dataBind();
		}
	}
	//#endregion
}
