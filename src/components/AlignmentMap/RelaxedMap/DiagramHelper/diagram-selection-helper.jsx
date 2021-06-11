import { AnnotationConstraints } from '@syncfusion/ej2-react-diagrams';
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
	targetDecorator: {
		fill: '#5B708B',
		strokeColor: '#5B708B',
		opacity: 1,
	},
};
let parentConnectorHiddenStyle = {
	strokeColor: '#C8C8C8',
	strokeWidth: 3,
	opacity: 0.5,
	targetDecorator: {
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
export class DiagramSelectionHelper {
	//#region Node Selection
	diagramIns;
	allKrHelperLink = [];
	allKrHelperNodes = [];
	SetHelpers(diagramInstance) {
		this.diagramIns = diagramInstance;
	}
	GetKrResultItem(args) {
		if (args && args.actualObject && args.actualObject && args.actualObject.id.indexOf('okrKrItem_') >= 0) {
			return args.actualObject;
		}
		return null;
	}
	OnClickDiagram(args, diagramInstance) {
		this.SetHelpers(diagramInstance);
		this.RemoveAllSelection();
		let krItemNode = this.GetKrResultItem(args);
		if (krItemNode && krItemNode.data && krItemNode.data.kr) {
			let okr = krItemNode.data.okr;
			let kr = krItemNode.data.kr;
			this.SelectKrResult(kr, okr);
		}
	}
	IsNullOrUndefined(obj) {
		return obj == null || obj === undefined;
	}
	IsSelectionHelper(obj) {
		return obj && obj.id.indexOf('_link_helper') >= 0;
	}
	SelectKrResult(krData, okrData) {
		let element = document.getElementById('kr_' + krData.krId);
		element.style.border = '2px solid ' + nodeSelectedStyle.strokeColor;
		element.classList.add('selected');
		if (krData && krData.childOkrs) {
			this.AddClass(krData.childOkrs, 'selected');
			this.CreateConnections(krData, okrData);
		}
		this.ToggleParentConnectorStyle(parentConnectorHiddenStyle);
	}
	CreateConnections(krData, okrData) {
		let srcKrId = krData.krId;
		let targetElementIds = krData.childOkrs;
		let srcKrNode = this.GetNode('okrKrItem_' + srcKrId);
		let srcHelperNode = this.GetOrCreateHelperNode(srcKrId, 'source', srcKrNode, '$30k');
		for (let i = 0; i < targetElementIds.length; i++) {
			let targetKrNode = this.GetNode('okrKrItem_' + targetElementIds[i]);
			let targetHelperNode = this.GetOrCreateHelperNode(
				'okrKrItem_' + targetElementIds[i],
				'target',
				targetKrNode,
				'$16k'
			);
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
			link.visible = true;
		}
	}

	GetOrCreateHelperNode(krId, type, krNode, text) {
		let nodeId = type === 'source' ? krId + '_srcNode_link_helper' : krId + '_targetNode_link_helper';
		let helperNode = this.diagramIns.getNodeObject(nodeId);
		if (!helperNode || !helperNode.id) {
			helperNode = {
				id: nodeId,
				width: 50,
				height: 15,

				style: {
					strokeColor: nodeSelectedStyle.strokeColor,
					fill: nodeSelectedStyle.strokeColor,
					strokeWidth: 1,
				},
				annotations: [
					{
						constraints: AnnotationConstraints.ReadOnly,
						content: text,
						style: {
							color: 'white',
							opacity: 1,
						},
					},
				],
				pivot: { x: 0, y: 0 },
				ports: [
					{
						style: {
							strokeColor: '#366F8C',
							fill: '#366F8C',
						},
						shape: 'Square',
						id: helperNode.id + '-right-mid-port',
						visibility: 2,
						offset: {
							x: 1,
							y: 0.5,
						},
					},
				],
			};
			helperNode.offsetY = krNode.offsetY + krNode.height / 2 - helperNode.height / 2;
			if (type === 'target') {
				helperNode.shape = {
					type: 'Path',
					data: 'M 0 5 L 5 0 L 20 0 L 20 10 L 5 10 z',
				};
				helperNode.style = {
					strokeColor: nodeSelectedStyle.strokeColor,
					fill: 'white',
					strokeWidth: 1,
				};
				helperNode.annotations = [
					{
						constraints: AnnotationConstraints.ReadOnly,
						content: text,
						style: {
							color: nodeSelectedStyle.strokeColor,
						},
					},
				];
				helperNode.ports = [
					{
						style: {
							strokeColor: '#366F8C',
							fill: '#366F8C',
						},
						shape: 'Square',
						id: helperNode.id + '-left-mid-port',
						visibility: 2,
						offset: {
							x: 0,
							y: 0.5,
						},
					},
				];
				helperNode.offsetX = krNode.offsetX - helperNode.width;
			} else {
				helperNode.offsetX = krNode.offsetX + krNode.width;
			}
			this.diagramIns.add(helperNode);
			this.allKrHelperNodes.push(helperNode);
		}
		helperNode.visible = true;
		return helperNode;
	}
	RemoveAllSelection() {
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
					c.targetDecorator.style.strokeColor = style.targetDecorator.strokeColor;
					c.targetDecorator.style.fill = style.targetDecorator.fill;
					c.targetDecorator.style.opacity = style.targetDecorator.opacity;
				}
			}
		});
		this.diagramIns.dataBind();
	}
	GetNode(nodeId) {
		let nodeModel = this.diagramIns.nodes.find((n) => n.id === nodeId);
		return nodeModel;
	}
	GetConnector(connectorId) {
		let connModel = this.diagramIns.connectors.find((c) => c.id === connectorId);
		return connModel;
	}
	RemoveClass(selector, className) {
		document.querySelectorAll(selector).forEach((element) => {
			element.classList.remove(className);
			element.style.border = '1px solid #cde4ef';
		});
	}
	AddClass(krChilds, className) {
		krChilds.forEach((childId) => {
			let element = document.getElementById('kr_' + childId);
			element.classList.add(className);
			element.style.border = '2px solid ' + nodeSelectedStyle.strokeColor;
		});
	}
	//#endregion
}
