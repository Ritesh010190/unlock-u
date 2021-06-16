import { PortVisibility } from '@syncfusion/ej2-react-diagrams';
import { DiagramJsonHelper } from './diagram-json-helper';
import { DiagramTemplateHelper } from './diagram-template-helper';
export class DiagramOkrHelper {
	diagramIns;
	diagramTemplateHelper;
	canvas;
	firstRowHeight = 200;
	krHeight = 34;
	margin = { left: 10, top: 10, right: 10, bottom: 10 };
	krSpace = 5;
	portY = 36;
	port = { width: 24, height: 24, y: 36 }
	iconInfo = {
		width: 24, height: 24,
		margin: { left: 0, top: 15, right: 10, bottom: 10 }
	}
	bindProps = DiagramJsonHelper.bindProps;
	getPortPoints(node, type) {
		let okr = node.data;
		let pts = { x: 0, y: ((this.port.y * 100) / node.height) / 100 };
		if (type === "right") {
			pts.x = 1;
			if (okr && okr.isContributorExist) {
				pts.x += ((this.port.width / 2 * 100) / node.width) / 100;
			}
		} else if (type == "left") {
			if (okr && okr.isSourceExist) {
				pts.x -= ((this.port.width / 2 * 100) / node.width) / 100;
			}
		}
		return pts;
	}
	//#region - Parent Connector Port Creation
	getLeftPort(node) {
		let pt = this.getPortPoints(node, "left");
		let leftMidPort = {
			style: {
				strokeColor: 'none',
				fill: 'none',
			},
			width: this.port.width,
			height: this.port.height,
			shape: 'Square',
			id: node.id + '-left-port',
			visibility: PortVisibility.Visible,
			offset: {
				x: pt.x,
				y: pt.y,
			}
		};
		return leftMidPort;
	}
	getRightPort(node) {
		let pt = this.getPortPoints(node, "right");
		let rightMidPort = {
			style: {
				strokeColor: 'none',
				fill: 'none',
			},
			width: this.port.width,
			height: this.port.height,
			shape: 'Square',
			id: node.id + '-right-port',
			visibility: PortVisibility.Visible,
			offset: {
				x: pt.x,
				y: pt.y,
			}
		};
		return rightMidPort;
	}
	//#endregion
	construtor(diagramTemplateHelper) {
		this.diagramTemplateHelper = diagramTemplateHelper;
	}
	SetHelpers(diagramInstance, diagramTemplateHelper) {
		this.diagramIns = diagramInstance;
		this.diagramTemplateHelper = diagramTemplateHelper;
	}

	//#region Okr Templated Nodes Creation
	GetOkrHeight(node) {
		let height = this.firstRowHeight;
		if (node.data && node.data.objectiveType === 2) {
			height -= 20;
		} else if (node.data && node.data.okrViewKeyResults && node.data.okrViewKeyResults.length > 0) {
			let resCount = node.data.okrViewKeyResults.length;
			height += resCount * this.krHeight + (resCount - 1) * this.krSpace;
		}
		height += this.margin.bottom;
		return height;
	}
	CreateOkrNodes(diagramInstance, diagramTemplateHelper) {
		this.SetHelpers(diagramInstance, diagramTemplateHelper);
		let ins = this;
		let nodes = this.diagramIns.nodes;
		let len = nodes.length;
		for (let i = 0; i < len; i++) {
			ins.CreateOkrNode(nodes[i], nodes[i].data, diagramInstance);
		}
	}
	CreateOkrNode(node, data) {
		this.CreateFirstRow(node, data);
		this.CreateKrResultItems(node, data);
		this.UpdateChildOffsets(node);
	}
	CreateFirstRow(node, okrData) {
		let margin = this.margin;
		let okrFirstRow = {
			id: node.id + '_okrFirstRow',
			height: this.firstRowHeight,
			width: node.width - margin.right,
			data: okrData,
			//template: this.diagramTemplateHelper.getTemplate,
			shape: {
				type: 'HTML',
			},
			pivot: { x: 0, y: 0 },
			excludeFromLayout: true,
		};
		//node.type = 'group';
		//this.diagramIns.addChild(node, okrFirstRow);

		this.AddChildren(node, okrFirstRow);
		let data = { "isExpanded": "true" };
		let contributorIconNode = {
			id: node.id + '_contributorIcon',
			height: this.iconInfo.width,
			width: this.iconInfo.height,
			data: okrData,
			style: {
				fill: "none"
			},
			//template: this.diagramTemplateHelper.getTemplate,
			shape: {
				type: 'HTML'
			},
			pivot: { x: 0, y: 0 },
			excludeFromLayout: true
		}
		this.AddChildren(node, contributorIconNode);

		let sourceIconNode = {
			id: node.id + '_sourceIcon',
			height: this.iconInfo.width,
			width: this.iconInfo.height,
			data: okrData,
			style: {
				fill: "none"
			},
			//margin: { left: node.width, top: 0, right: 0, bottom: 0 },
			//template: this.diagramTemplateHelper.getTemplate,
			shape: {
				type: 'HTML',
			},
			pivot: { x: 0, y: 0 },
			excludeFromLayout: true
		}
		this.AddChildren(node, sourceIconNode);
	}
	AddChildren(parentNode, child) {
		this.diagramIns.add(child);
		if (!parentNode.children) {
			parentNode.children = [];
		}
		parentNode.children.push(child.id);
	}
	CreateKrResultItems(node, okrData) {
		let margin = this.margin;
		if (okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
				let okrKrItemRow = {
					id: 'okrKrItem_' + okrData.okrViewKeyResults[i][this.bindProps.krId],
					height: this.krHeight,
					width: node.width - margin.left - margin.right,
					data: { parentNode: node, okr: okrData, kr: okrData.okrViewKeyResults[i] },
					//template: this.diagramTemplateHelper.getTemplate,
					shape: {
						type: 'HTML',
					},
					pivot: { x: 0, y: 0 },
					excludeFromLayout: true,
				};
				//this.diagramIns.addChild(node, okrKrItemRow);
				this.diagramIns.add(okrKrItemRow);
				node.children.push(okrKrItemRow.id);
			}
		}
	}
	UpdateChildOffsets(node) {
		let margin = this.margin;
		let okrFirstRow = this.diagramIns.nodes.find((n) => n.id === node.id + '_okrFirstRow');
		let okrData = node.data;
		if (okrFirstRow) {
			okrFirstRow.offsetX = node.offsetX + margin.left;
			okrFirstRow.offsetY = node.offsetY + margin.top;
		}
		if (okrData && okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			let startX = node.offsetX + margin.left;
			let startY = node.offsetY + margin.top + 190;
			for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
				let krId = okrData.okrViewKeyResults[i][this.bindProps.krId];
				let okrKrItemRow = this.diagramIns.nodes.find((n) => n.id === 'okrKrItem_' + krId);
				if (okrKrItemRow) {
					okrKrItemRow.offsetX = startX;
					okrKrItemRow.offsetY = startY;
					startY += okrKrItemRow.height + this.krSpace;
				}
			}
		}
		let contributorIcon = this.diagramIns.nodes.find((n) => n.id === node.id + '_contributorIcon');
		if (contributorIcon) {
			contributorIcon.offsetX = node.offsetX + node.width - margin.right;
			contributorIcon.offsetY = node.offsetY + margin.top + this.iconInfo.margin.top;
		}
		let sourceIcon = this.diagramIns.nodes.find((n) => n.id === node.id + '_sourceIcon');
		if (sourceIcon) {
			sourceIcon.offsetX = node.offsetX + margin.left;
			sourceIcon.offsetY = node.offsetY + margin.top + this.iconInfo.margin.top;
		}
	}
	//#endregion
}
