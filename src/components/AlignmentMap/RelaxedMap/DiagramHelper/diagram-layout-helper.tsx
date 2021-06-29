import { DiagramHelperUtil, DiagramHelperUtil as Util } from './diagram-helper-util';
import { DiagramOkrHelper } from './diagram-okr-helper';
let diagramIns: any;
let diagramOkrHelper: DiagramOkrHelper;
let layoutNodes;
export class DiagramLayoutHelper {
	constructor(diagramInstance: any) { }
	SetDiagramInstance(diagramInstance: any, diagramOkrHelperIns: any) {
		diagramIns = diagramInstance;
		diagramOkrHelper = diagramOkrHelperIns;
	}
	//#region - Custom Own Layout
	GetJsonNodes(diagramIns: any) {
		let ins = this;
		layoutNodes = diagramIns.nodes.filter((j: any) => {
			if (!ins.IsHelperNode(j) && j.data && j.data.jsonNode) return true;
		});
		return layoutNodes;
	}
	GetLayoutNodes(diagramIns: any) {
		let ins = this;
		layoutNodes = diagramIns.nodes.filter((j: any) => {
			if (!ins.IsHelperNode(j) && j.data && j.data.visible && j.data.jsonNode) return true;
		});
		return layoutNodes;
	}
	IsHelperNode(obj: any) {
		return DiagramHelperUtil.IsHelperNode(obj);
	}
	DoCustomOkrLayout(diagramInstance: any, diagramOkrHelper: any, isExpanding: boolean = false) {
		this.SetDiagramInstance(diagramInstance, diagramOkrHelper);
		let startX = diagramInstance.scrollSettings.viewPortWidth / 2 - 520 / 2;

		let nodeList = this.GetLayoutNodes(diagramInstance);
		let myOkrData = nodeList.filter((j: any) => {
			if (j.data && j.data.visible && j.data.isMyOkr) return true;
		});
		myOkrData = myOkrData.sort(function (n1: any, n2: any) {
			return n1.data.sIndex - n2.data.sIndex;
		});
		if (isExpanding && myOkrData && myOkrData.length > 0) {
			startX = myOkrData[0].offsetX; // - diagramInstance.scrollSettings.viewPortWidth / 2;
		}
		diagramInstance.nodes.forEach((n: any) => {
			n.offsetX = 0;
			n.offsetY = 0;
		});
		let startY = 0;
		for (let i = 0; i < myOkrData.length; i++) {
			startY = startY ? startY : myOkrData[i].offsetY;
			this.PositionNodes(diagramInstance, myOkrData[i], startX, startY, myOkrData[i].height, true);
			this.PositionNodes(diagramInstance, myOkrData[i], startX, startY, myOkrData[i].height, false);
			let nodes = nodeList.sort(function (n1: any, n2: any) {
				return n2.offsetY + n2.height - (n1.offsetY + n1.height);
			});
			startY = nodes[0].offsetY + nodes[0].height / 2 + 30;
		}
	}
	PositionNodes(
		diagramInstance: any,
		currentNode: any,
		startX: number,
		startY: number,
		maxHeight: number,
		isParentArrangement: boolean
	) {
		currentNode.offsetX = startX;
		currentNode.offsetY = startY + currentNode.height / 2;
		diagramOkrHelper.UpdateChildOffsets(currentNode);
		let parentnodes = [];
		if (isParentArrangement) parentnodes = this.GetParentNodes(diagramInstance, currentNode);
		else parentnodes = this.GetChildNodes(diagramInstance, currentNode);
		startY = this.RenderChildNodes(diagramInstance, parentnodes, startX, startY, maxHeight, isParentArrangement);
		return startY;
	}

	RenderChildNodes(
		diagramInstance: any,
		parentnodes: any,
		startX: number,
		startY: number,
		maxheight: number,
		isparentarrangement: boolean
	) {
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

	GetMaxHeight(maxheight: number, node: any) {
		return maxheight > node.height ? maxheight : node.height;
	}

	GetParentNodes(diagramInstance: any, currentnode: any) {
		var ns = [];
		var ps = currentnode.data.parent;
		for (let i = 0; i < ps.length; i++) {
			var node = this.GetLayoutNodes(diagramInstance).find(
				(n: any) => n.data && n.data.visible && n.data.objectiveUniqueId === ps[i].toString()
			);
			if (node) {
				ns.push(node);
			}
		}
		return ns;
	}

	GetChildNodes(diagramInstance: any, currentnode: any) {
		var ns = [];
		var oEdges = currentnode.outEdges;
		for (let i = 0; i < oEdges.length; i++) {
			var con = diagramInstance.connectors.find((n: any) => n.id === oEdges[i]);
			var node = this.GetLayoutNodes(diagramInstance).find(
				(n: any) => n.data && n.data.visible && n.id === con.targetID
			);
			if (node) {
				ns.push(node);
			}
		}
		return ns;
	}
	//#endregion
	//#region -- Focus Okr Secion
	FocusMyOkrs(diagramInstance: any) {
		let nodeList = this.GetLayoutNodes(diagramInstance);
		let myOkrData = nodeList.filter((j: any) => {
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

			let topMargin = 10;
			let scrollX = ((myOkrData[0].offsetX * intialZoom) - (diagramInstance.scrollSettings.viewPortWidth / 2));
			let scrollY = ((myOkrData[0].offsetY * intialZoom) - ((myOkrData[0].height * intialZoom)));
			//scrollx= scrollx * intialzoom;
			let scrollSettings = {
				//Sets scroll status
				horizontalOffset: -(scrollX),
				verticalOffset: -(scrollY + topMargin),
				scrollLimit: 'infinity'
			}
			//diagramInstance.scrollSettings = scrollSettings;


			//diagramInstance.dataBind();

		}
	}
	//#endregion
}
