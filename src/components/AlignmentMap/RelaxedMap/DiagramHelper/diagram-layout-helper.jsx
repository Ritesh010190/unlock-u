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
}
