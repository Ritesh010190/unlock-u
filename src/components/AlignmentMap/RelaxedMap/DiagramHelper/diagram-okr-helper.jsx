import { DiagramTemplateHelper } from './diagram-template-helper';
export class DiagramOkrHelper {
	diagramIns;
	diagramTemplateHelper;
	canvas;
	firstRowHeight = 200;
	krHeight = 34;
	margin = { left: 10, top: 10, right: 10, bottom: 10 };
	krSpace = 5;

	getLeftPort(node) {
		let leftMidPort = {
			style: {
				strokeColor: '#366F8C',
				fill: '#366F8C',
			},
			shape: 'Square',
			id: node.id + '-left-port',
			visibility: 2,
			offset: {
				x: 0,
				y: 0.13,
			},
		};
		return leftMidPort;
	}
	getRightPort(node) {
		let rightMidPort = {
			style: {
				strokeColor: '#366F8C',
				fill: '#366F8C',
			},
			shape: 'Square',
			id: node.id + '-right-port',
			visibility: 2,
			offset: {
				x: 1,
				y: 0.13,
			},
		};
		return rightMidPort;
	}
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
		if (node.data && node.data.okrViewKeyResults && node.data.okrViewKeyResults.length > 0) {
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
			height: node.height - margin.bottom,
			width: node.width - margin.right,
			data: okrData,
			template: this.diagramTemplateHelper.getTemplate,
			shape: {
				type: 'HTML',
			},
			pivot: { x: 0, y: 0 },
			excludeFromLayout: true,
		};
		this.diagramIns.add(okrFirstRow);

		node.children = [okrFirstRow.id];
	}
	CreateKrResultItems(node, okrData) {
		let margin = this.margin;
		if (okrData.okrViewKeyResults && okrData.okrViewKeyResults.length > 0) {
			for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
				let okrKrItemRow = {
					id: 'okrKrItem_' + okrData.okrViewKeyResults[i].krId,
					height: this.krHeight,
					width: node.width - margin.left - margin.right,
					data: { okr: okrData, kr: okrData.okrViewKeyResults[i] },
					template: this.diagramTemplateHelper.getTemplate,
					shape: {
						type: 'HTML',
					},
					pivot: { x: 0, y: 0 },
					excludeFromLayout: true,
				};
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
			let startY = okrFirstRow.offsetY + 190;
			for (let i = 0; i < okrData.okrViewKeyResults.length; i++) {
				let krId = okrData.okrViewKeyResults[i].krId;
				let okrKrItemRow = this.diagramIns.nodes.find((n) => n.id === 'okrKrItem_' + krId);
				if (okrKrItemRow) {
					okrKrItemRow.offsetX = startX;
					okrKrItemRow.offsetY = startY;
					startY += okrKrItemRow.height + this.krSpace;
				}
			}
		}
	}
	//#endregio
}
