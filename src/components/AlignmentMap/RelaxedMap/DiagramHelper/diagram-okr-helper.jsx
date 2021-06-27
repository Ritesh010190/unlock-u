import { PortVisibility } from '@syncfusion/ej2-react-diagrams';
import { DiagramJsonHelper } from './diagram-json-helper';
export class DiagramOkrHelper {
	diagramIns;
	diagramTemplateHelper;
	firstRowHeight;
	krHeight;
	margin;
	krSpace;
	portY;
	iconInfo;
	port;
	bindProps;
	constructor() {
		this.firstRowHeight = 165;
		this.krHeight = 36;
		this.margin = { left: 10, top: 10, right: 10, bottom: 10 };
		this.krSpace = 5;
		this.portY = 36;
		this.iconInfo = {
			width: 24,
			height: 24,
			margin: { left: 0, top: 6, right: 10, bottom: 10 },
		};
		this.port = { width: 24, height: 24, y: 22 + this.iconInfo.margin.top };
		this.bindProps = DiagramJsonHelper.bindProps;
	}
	getPortPoints(node, type) {
		let okr = node.data;
		let pts = { x: 0, y: (this.port.y * 100) / node.height / 100 };
		if (type === 'right') {
			pts.x = 1;
			if (okr && okr.isContributorExist) {
				pts.x += ((this.port.width / 2) * 100) / node.width / 100;
			}
		} else if (type == 'left') {
			if (okr && okr.isSourceExist) {
				pts.x -= ((this.port.width / 2) * 100) / node.width / 100;
			}
		}
		return pts;
	}
	//#region - Parent Connector Port Creation
	getLeftPort(node) {
		let pt = this.getPortPoints(node, 'left');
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
			},
		};
		return leftMidPort;
	}
	getRightPort(node) {
		let pt = this.getPortPoints(node, 'right');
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
			},
		};
		return rightMidPort;
	}
	//#endregion
	construtor() {}
	SetHelpers(diagramInstance) {
		this.diagramIns = diagramInstance;
	}

	//#region Okr Templated Nodes Creation
	GetOkrHeight(node) {
		let height = this.firstRowHeight;
		if (node.data && node.data.objectiveType === 2) {
			height = height + 20;
		} else if (node.data && node.data.okrViewKeyResults && node.data.okrViewKeyResults.length > 0) {
			height += Math.ceil(this.getTextWidth(node.data.name) / 275 - 1) * 12;
			let resCount = node.data.okrViewKeyResults.length;
			height += resCount * this.krHeight + (resCount - 1) * this.krSpace;
		}
		height += this.margin.bottom;
		return height;
	}
	CreateOkrNodes(diagramInstance) {
		this.SetHelpers(diagramInstance);
		let ins = this;
		let nodes = this.diagramIns.nodes;
		let len = nodes.length;
		for (let i = 0; i < len; i++) {
			ins.CreateOkrNode(nodes[i], diagramInstance);
		}
	}
	CreateOkrNode(node, diagramIns) {
		this.CreateOkrTopItem(node, diagramIns);
		this.CreateKrResultItems(node, diagramIns);
		//this.UpdateChildOffsets(node);
	}
	CreateOkrTopItem(nodeModel, diagramIns) {
		let margin = this.margin;
		let data = nodeModel.data;
		//nodeModel.children = [];
		let okrTopItem = {
			id: 'okrItem_' + data[DiagramJsonHelper.bindProps.okrId],
			data: data,
			height: this.firstRowHeight,
			width: nodeModel.width - margin.right,
			shape: {
				type: 'HTML',
			},
			style: {
				fill: 'green',
			},
			// pivot: { x: 0, y: 0 },
			margin: { left: margin.left, top: margin.top, right: 0, bottom: 0 },
			excludeFromLayout: true,
			// constraints: NodeConstraints.Default & ~NodeConstraints.Select
		};

		this.AddChildren(nodeModel, okrTopItem, diagramIns);

		let contributorIcon = {
			id: nodeModel.id + '_contributorIcon',
			height: this.iconInfo.width,
			width: this.iconInfo.height,
			data: { isContributorExist: true, okr: data, isExpanded: true },
			style: {
				fill: 'orange',
			},
			shape: {
				type: 'HTML',
			},
			//pivot: { x: 0, y: 0 },
			//margin: { left: margin.left + nodeModel.width + this.iconInfo.width, top: margin.top + this.iconInfo.margin.top, right: 0, bottom: 0 },
			excludeFromLayout: true,
		};
		diagramIns.add(contributorIcon);
		if (data.isSourceExist) {
			let sourceIcon = {
				id: nodeModel.id + '_sourceIcon',
				height: this.iconInfo.width,
				width: this.iconInfo.height,
				data: { isSourceExist: true, okr: data },
				style: {
					strokeColor: 'blue',
				},
				shape: {
					type: 'HTML',
				},
				excludeFromLayout: true,
			};
			diagramIns.add(sourceIcon);
		}
	}
	AddChildren(parentNode, child, diagramIns) {
		//diagramIns.add(child);
		// if (!parentNode.children) {
		// 	parentNode.children = [];
		// }
		// parentNode.children.push(child.id);
		diagramIns.addChild(parentNode, child);
	}
	getTextWidth(text, font) {
		const canvas = document.createElement('canvas');
		const context = canvas.getContext('2d');
		font = '16px "DM Sans",sans-serif';
		context.font = font || getComputedStyle(document.body).font;

		return context.measureText(text).width;
	}
	CreateKrResultItems(nodeModel, diagramIns) {
		let margin = this.margin;
		let okrData = nodeModel.data;
		let firstRowHeight = this.firstRowHeight + Math.ceil(this.getTextWidth(okrData.name) / 275 - 1) * 12;
		if (okrData && okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			let startY = firstRowHeight;
			for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
				let kr = okrData.okrViewKeyResults[i];
				let krId = kr[DiagramJsonHelper.bindProps.krId];
				let krWidth = nodeModel.width - 10;
				okrData['krItemId'] = krId; //for template
				okrData['diagramParentNodeId'] = nodeModel.id;
				// okrData["kr"] = kr;
				let krItem = {
					id: 'krResItem_' + krId,
					data: okrData,
					height: this.krHeight,
					width: krWidth,
					shape: {
						type: 'HTML',
					},
					style: {
						fill: 'pink',
					},
					// pivot: { x: 0, y: 0 },
					margin: { left: margin.left, top: startY, right: 0, bottom: 0 },
					excludeFromLayout: true,
					// constraints: NodeConstraints.Default & ~NodeConstraints.Select
				};
				this.AddChildren(nodeModel, krItem, diagramIns);
				startY += krItem.height + this.krSpace;
			}
		}
	}
	UpdateChildOffsets(node) {
		if (this.diagramIns) {
			let margin = this.margin;
			// 	let okrFirstRow = this.diagramIns.nodes.find((n) => n.id === node.id + '_okrFirstRow');
			// 	let okrData = node.data;
			// 	if (okrFirstRow) {
			// 		okrFirstRow.offsetX = node.offsetX + margin.left;
			// 		okrFirstRow.offsetY = node.offsetY + margin.top;
			// 	}
			// 	if (okrData && okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			// 		let startX = node.offsetX + margin.left;
			// 		let startY = node.offsetY + margin.top + 190;
			// 		for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
			// 			let krId = okrData.okrViewKeyResults[i][this.bindProps.krId];
			// 			let okrKrItemRow = this.diagramIns.nodes.find((n) => n.id === 'okrKrItem_' + krId);
			// 			if (okrKrItemRow) {
			// 				okrKrItemRow.offsetX = startX;
			// 				okrKrItemRow.offsetY = startY;
			// 				startY += okrKrItemRow.height + this.krSpace;
			// 			}
			// 		}
			// 	}
			let contributorIcon = this.diagramIns.nodes.find((n) => n.id === node.id + '_contributorIcon');
			if (contributorIcon) {
				contributorIcon.offsetX = node.offsetX + node.width / 2;
				contributorIcon.offsetY =
					node.offsetY - node.height / 2 + contributorIcon.height / 2 + margin.top + this.iconInfo.margin.top;
			}
			let sourceIcon = this.diagramIns.nodes.find((n) => n.id === node.id + '_sourceIcon');
			if (sourceIcon) {
				sourceIcon.offsetX = node.offsetX - node.width / 2;
				sourceIcon.offsetY =
					node.offsetY - node.height / 2 + sourceIcon.height / 2 + margin.top + this.iconInfo.margin.top;
			}
		}
	}
	#endregion;
}
