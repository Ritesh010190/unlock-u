import { DiagramHelperUtil, DiagramHelperUtil as Util, MapTypes } from './diagram-helper-util';
import { DiagramOkrHelper } from './diagram-okr-helper';
let diagramIns: any;
let diagramOkrHelper: DiagramOkrHelper;
let layoutNodes;
export class DiagramLayoutHelper {
	constructor(diagramInstance: any) {}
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
		let startX = diagramInstance.scrollSettings.viewPortWidth / 2;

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
			startY = startY ? startY : -(myOkrData[i].height / 2) + 60;
			this.PositionNodes(diagramInstance, myOkrData[i], startX, startY, myOkrData[i].height, true,false);
			this.PositionNodes(diagramInstance, myOkrData[i], startX, startY, myOkrData[i].height, false,true);
			
			let vSpace: number = 30;
			if (
				DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr ||
				DiagramHelperUtil.MapType === MapTypes.UltraCompactViewTeam
			) {
				vSpace = 15;
			}
			startY = this.GetMaxHeightOFOKR(diagramInstance,myOkrData[i],vSpace);
			diagramIns.dataBind();
		}
		diagramOkrHelper.CreateOkrLabels(diagramInstance, myOkrData);
		if (diagramOkrHelper.ref_overview && diagramOkrHelper.ref_overview.current)
			diagramOkrHelper.ref_overview.current.updateOverview();
	}

	PositionNodes(
		diagramInstance: any,
		currentNode: any,
		startX: number,
		startY: number,
		maxHeight: number,
		isParentArrangement: boolean,
		myOkrRendered:boolean
	) {
		if(!myOkrRendered){
			currentNode.offsetX = startX;
			currentNode.offsetY = startY + currentNode.height / 2;
			diagramOkrHelper.UpdateChildOffsets(currentNode);
		}
		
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
		let hSpace: number = 200;
		let vSpace: number = 30;
		if (
			DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr ||
			DiagramHelperUtil.MapType === MapTypes.UltraCompactViewTeam
		) {
			hSpace = 120;
			vSpace = 15;
		}
		for (let i = 0; i < parentnodes.length; i++) {
			let sX = isparentarrangement ? startX - parentnodes[i].width - hSpace : startX + parentnodes[i].width + hSpace;
			startY = this.PositionNodes(
				diagramInstance,
				parentnodes[i],
				sX,
				startY,
				this.GetMaxHeight(maxheight, parentnodes[i]),
				isparentarrangement,
				false
			);
			if (parentnodes.length - 1 > i) {
				startY = startY + parentnodes[i].height + vSpace;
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
				(n: any) => n.data && n.data.visible && !n.data.isMyOkr && n.data.objectiveUniqueId === ps[i].toString()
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
				(n: any) => n.data && n.data.visible && !n.data.isMyOkr && n.id === con.targetID
			);
			if (node) {
				ns.push(node);
			}
		}
		return ns;
	}

	GetMaxHeightOFOKR(diagramInstance: any, myokr: any, vSpace:any)
	{
        var childs = this.GetChildNodes(diagramInstance, myokr);
		var parents = this.GetParentNodes(diagramInstance, myokr);
		childs = childs.concat(parents);
		childs.push(myokr);
		let nodes = childs.sort(function (n1: any, n2: any) {
			return (n2.offsetY + n2.height) - (n1.offsetY + n1.height);
		});
		return nodes[0].offsetY + nodes[0].height / 2 + vSpace
	}
	//#endregion
	//#region -- Focus Okr Secion
	FocusMyOkrs(diagramInstance: any) {
		let nodeList = this.GetLayoutNodes(diagramInstance);
		let myOkrData = nodeList.filter((j: any) => {
			return j.data && j.data.visible && j.data.isMyOkr;
		});
		if (myOkrData && myOkrData.length > 0) {
			let layoutHSpace = diagramInstance.layout.horizontalSpacing;
			let extraLeftRightSpace = 50;
			let len: number = 2;
			let okrCount: number = 3;
			if (
				DiagramHelperUtil.MapType === MapTypes.CompactViewOkr ||
				DiagramHelperUtil.MapType === MapTypes.CompactViewTeam
			) {
				len = 4;
			}
			if (
				DiagramHelperUtil.MapType === MapTypes.UltraCompactViewOkr ||
				DiagramHelperUtil.MapType === MapTypes.UltraCompactViewTeam
			) {
				len = 8;
				okrCount = 5;
			}

			let totalWidth = myOkrData[0].width * okrCount + 2 * layoutHSpace + extraLeftRightSpace; // layout spacing;
			let intialZoom = diagramInstance.scrollSettings.viewPortWidth / totalWidth;

			let currentZoom = diagramInstance.scrollSettings.currentZoom;
			let zoomDiff = currentZoom - intialZoom;
			let zoomDiffPercentage = zoomDiff / intialZoom;
			let zoomOutOptions = { type: 'ZoomOut', zoomFactor: zoomDiffPercentage };
			diagramInstance.zoomTo(zoomOutOptions);

			diagramInstance.scrollSettings = {
				verticalOffset: myOkrData.length < len ? 80 : 0,
			};
			diagramInstance.dataBind();
		}
	}
	//#endregion
}
