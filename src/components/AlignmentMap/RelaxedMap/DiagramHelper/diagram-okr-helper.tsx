import { PortVisibility } from '@syncfusion/ej2-react-diagrams';
import { DiagramJsonHelper } from './diagram-json-helper';
export class DiagramOkrHelper {
	diagramIns: any;
	diagramTemplateHelper: any;
	firstRowHeight: any;
	krHeight: any;
	margin: any;
	krSpace: any;
	iconInfo: any;
	port: any;
	bindProps: any;
	constructor() {
		this.firstRowHeight = 180;
		this.krHeight = 36;
		this.margin = { left: 10, top: 10, right: 10, bottom: 10 };
		this.krSpace = 5;
		this.iconInfo = {
			width: 24,
			height: 24,
			margin: { left: 6, top: 6, right: 15, bottom: 10 },
		};
		this.port = { width: 24, height: 24, x: this.iconInfo.margin.left, y: 22 + this.iconInfo.margin.top };
		this.bindProps = DiagramJsonHelper.bindProps;
	}
	SetHelpers(diagramInstance: any) {
		this.diagramIns = diagramInstance;
	}

	//#region - Parent Connector Port Creation
	getLeftPort(node: any) {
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
	getRightPort(node: any) {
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
	getPortPoints(node: any, type: string) {
		let data = node.data;
		let pts = { x: 0, y: (this.port.y * 100) / node.height / 100 };
		if (type === 'right') {
			pts.x += 1;
			if (data && data.isContributorExist && !data.isParentOkr) {
				pts.x += ((this.port.x + this.port.width / 2) * 100) / node.width / 100;
			}
		} else if (type == 'left') {
			if (data && data.isSourceExist) {
				pts.x = -(pts.x + ((this.port.x + this.port.width / 2) * 100) / node.width / 100);
			}
		}
		return pts;
	}
	//#endregion

	//#region Okr Templated Nodes Creation
	GetOkrHeight(node: any) {
		let height = this.firstRowHeight;
		if (node.data && node.data.objectiveType === 2) {
			height += 0;
		} else if (node.data && node.data.okrViewKeyResults && node.data.okrViewKeyResults.length > 0) {
			//height += Math.ceil((this.getTextWidth(node.data.name) / 275) - 1) * 12;
			let resCount = node.data.okrViewKeyResults.length;
			height += resCount * this.krHeight + (resCount - 1) * this.krSpace;
		}
		height += this.margin.bottom;
		return height;
	}
	CreateOkrNodes(diagramInstance: any) {
		this.SetHelpers(diagramInstance);
		let ins = this;
		let nodes = this.diagramIns.nodes;
		let len = nodes.length;
		for (let i = 0; i < len; i++) {
			ins.CreateOkrNode(nodes[i], diagramInstance);
		}
	}
	CreateOkrNode(node: any, diagramIns: any) {
		if (node.data) {
			this.CreateOkrTopItem(node, diagramIns);
			this.CreateKrResultItems(node, diagramIns);
		}
		//this.UpdateChildOffsets(node);
	}
	CreateOkrTopItem(nodeModel: any, diagramIns: any) {
		let margin = this.margin;
		let data = nodeModel.data;
		let okrTopItem = {
			id: nodeModel.id + '_okrItem',// + data[DiagramJsonHelper.bindProps.okrId],
			data: data,
			height: this.firstRowHeight,
			width: nodeModel.width - margin.right - margin.left,
			shape: {
				type: 'HTML',
			},
			style: {
				fill: 'green'
			},
			// margin: { left: margin.left, top: margin.top, right: 0, bottom: 0 },
			excludeFromLayout: true,
		};

		this.AddChildren(nodeModel, okrTopItem, diagramIns);

		if (data.isContributorExist) {
			let contributorIcon = {
				id: nodeModel.id + '_contributorIcon',
				height: this.iconInfo.width,
				width: this.iconInfo.height,
				data: { isContributorExist: data.isContributorExist, isParentOkr: data.isParentOkr },
				style: {
					strokeColor: 'none',
					fill: 'none',
				},
				shape: {
					type: 'HTML',
				},
				excludeFromLayout: true,
			};
			diagramIns.add(contributorIcon);
		}
		if (data.isSourceExist) {
			let sourceIcon = {
				id: nodeModel.id + '_sourceIcon',
				height: this.iconInfo.width,
				width: this.iconInfo.height,
				data: { isSourceExist: true, isParentOkr: data.isParentOkr },
				style: {
					strokeColor: 'none',
					fill: 'none',
				},
				shape: {
					type: 'HTML',
				},
				excludeFromLayout: true,
			};
			diagramIns.add(sourceIcon);
		}
	}
	AddChildren(parentNode: any, child: any, diagramIns: any) {
		diagramIns.add(child);
		//diagramIns.addChild(parentNode, child);
	}

	CreateKrResultItems(nodeModel: any, diagramIns: any) {
		let margin = this.margin;
		let okrData = nodeModel.data;
		let firstRowHeight = this.firstRowHeight; //+ Math.ceil((this.getTextWidth(okrData.name) / 275) - 1) * 12;
		if (okrData && okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
				let kr = okrData.okrViewKeyResults[i];
				let krId = kr[DiagramJsonHelper.bindProps.krId];
				let krWidth = nodeModel.width - margin.right - margin.left;
				okrData['krItemId'] = krId; //for kr result card template
				okrData['diagramParentNodeId'] = nodeModel.id;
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
					//margin: { left: margin.left, top: startY, right: 0, bottom: 0 },
					excludeFromLayout: true,
				};
				this.AddChildren(nodeModel, krItem, diagramIns);
			}
		}
	}
	UpdateChildOffsets(node: any) {
		if (this.diagramIns) {
			let margin = this.margin;
			let okrData = node.data;
			let okrFirstRow = this.diagramIns.nodes.find((n: any) => n.id === node.id + '_okrItem');
			if (okrFirstRow) {
				okrFirstRow.offsetX = node.offsetX;
				okrFirstRow.offsetY = node.offsetY - node.height / 2 + okrFirstRow.height / 2 + margin.top;

				if (okrData && okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
					let startY = node.offsetY - node.height / 2 + margin.top + this.firstRowHeight + this.krSpace;
					for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
						let kr = okrData.okrViewKeyResults[i];
						let krId = kr[DiagramJsonHelper.bindProps.krId];
						let krItemNode = this.diagramIns.nodes.find((n: any) => n.id === 'krResItem_' + krId);
						krItemNode.offsetX = node.offsetX;
						krItemNode.offsetY = startY;
						startY += krItemNode.height + this.krSpace;
					}
				}
			}
			let contributorIcon = this.diagramIns.nodes.find((n: any) => n.id === node.id + '_contributorIcon');
			if (contributorIcon) {
				contributorIcon.offsetX = node.offsetX + node.width / 2 + this.iconInfo.margin.left;
				contributorIcon.offsetY =
					node.offsetY - node.height / 2 + contributorIcon.height / 2 + margin.top + this.iconInfo.margin.top;
			}
			let sourceIcon = this.diagramIns.nodes.find((n: any) => n.id === node.id + '_sourceIcon');
			if (sourceIcon) {
				sourceIcon.offsetX = node.offsetX - node.width / 2 - this.iconInfo.margin.left;
				sourceIcon.offsetY =
					node.offsetY - node.height / 2 + sourceIcon.height / 2 + margin.top + this.iconInfo.margin.top;
			}
		}
	}
	//#endregion
}
