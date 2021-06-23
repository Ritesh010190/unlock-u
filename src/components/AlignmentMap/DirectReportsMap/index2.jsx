// import { render } from 'react-dom';
// import './index.css';
import * as React from 'react';
import {
	DiagramComponent,
	Inject,
	LineRouting,
	PortVisibility,
	SnapConstraints,
	DiagramConstraints,
} from '@syncfusion/ej2-react-diagrams';
import { SampleBase } from './sample-base';
let SAMPLE_CSS = `.image-pattern-style {
  background-color: white;
  background-size: contain;
  background-repeat: no-repeat;
  height: 75px;
  width: calc((100% - 12px) / 3);
  cursor: pointer;
  border: 1px solid #D5D5D5;
  background-position: center;
  float: left;
}

.row {
  margin-left: 0px;
  margin-right: 0px;
}

.row-header {
  font-size: 13px;
  font-weight: 500;
}

.property-panel-header {
  color: rgba(0, 0, 0, .7)
}
}`;
let nodes = [
	{
		id: 'start',
		offsetX: 60,
		offsetY: 100,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#D5535D' },
		ports: [{ id: 'port1', offset: { x: 0.5, y: 0 }, visibility: PortVisibility.Hidden }],
		annotations: [
			{
				content: 'Start',
			},
		],
		// shape: {
		// 	type: 'HTML',
		// 	content: '<div style="background:#6BA5D7;height:100%;width:100%;"><button type="button" style="width:100px"> Button</button></div>'
		// }
	},
	{
		id: 'process',
		offsetX: 60,
		offsetY: 80,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#65B091' },
		annotations: [
			{
				content: 'Process',
			},
		],
	},
	{
		id: 'document',
		offsetX: 60,
		offsetY: 180,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#5BA5F0' },
		// ports: [{ id: 'port1', offset: { x: 0, y: 0.5 }, visibility: PortVisibility.Hidden }],
		annotations: [
			{
				content: 'Document',
			},
		],
	},
	{
		id: 'decision',
		offsetX: 60,
		offsetY: 280,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#9A8AF7' },
		annotations: [
			{
				content: 'Decision',
			},
		],
	},
	{
		id: 'document2',
		offsetX: 260,
		offsetY: 80,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#5BA5F0' },
		annotations: [
			{
				content: 'Document 2',
			},
		],
	},
	{
		id: 'end',
		offsetX: 260,
		offsetY: 180,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#9A8AF7' },
		annotations: [
			{
				content: 'End',
			},
		],
	},
	{
		id: 'process2',
		offsetX: 260,
		offsetY: 280,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#65B091' },
		annotations: [
			{
				content: 'Process',
			},
		],
	},
	{
		id: 'card',
		offsetX: 460,
		offsetY: 80,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#9A8AF7' },
		annotations: [
			{
				content: 'Card',
			},
		],
		ports: [
			{ id: 'port1', offset: { x: 1, y: 0.5 }, visibility: PortVisibility.Hidden },
			{ id: 'port2', offset: { x: 0.5, y: 1 }, visibility: PortVisibility.Hidden },
		],
	},

	{
		id: 'third',
		offsetX: 60,
		offsetY: 80,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#65B091' },
		annotations: [
			{
				content: 'Third first',
			},
		],
	},
	{
		id: 'fourth',
		offsetX: 60,
		offsetY: 80,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#65B091' },
		annotations: [
			{
				content: 'Fourth',
			},
		],
	},
	{
		id: 'fifth',
		offsetX: 60,
		offsetY: 80,
		shape: { type: 'Flow', shape: 'Process' },
		style: { fill: '#65B091' },
		annotations: [
			{
				content: 'Fifth',
			},
		],
	},
];
let connectors = [
	{
		id: 'Connector1',
		sourceID: 'process',
		targetID: 'start',
	},
	{
		id: 'Connector2',
		sourceID: 'document',
		targetID: 'start',
	},
	{
		id: 'Connector3',
		sourceID: 'end',
		targetID: 'start',
	},
	{
		id: 'Connector4',
		sourceID: 'decision',
		targetID: 'start',
	},
	{
		id: 'Connector5',
		sourceID: 'process2',
		targetID: 'start',
	},
	{
		id: 'Connector6',
		sourceID: 'card',
		targetID: 'start',
	},
	{
		id: 'Connector7',
		sourceID: 'document2',
		targetID: 'start',
	},
	// {
	// 	id: 'Connector8',
	// 	sourceID: 'card',
	// 	targetID: 'start',
	// },
	// {
	// 	id: 'Connector9',
	// 	sourceID: 'start',
	// 	sourcePortID: 'port1',
	// 	targetID: 'card',
	// 	targetPortID: 'port1',
	// },
	// {
	// 	id: 'Connector10',
	// 	sourceID: 'card',
	// 	sourcePortID: 'port2',
	// 	targetID: 'document',
	// 	targetPortID: 'port1',
	// },
];
let connectors2 = [];
/* 
let connectors2 = nodes.map((item, i) => {
	return {
		id: 'Connector' + (i + 1),
		sourceID: item.id,
		targetID: 'parent',
	};
});

let x = 200;
let y = 100;
nodes.forEach((item, i) => {
	if (i > 0 && i % 4 !== 0) {
		y += 100;
	} else if (i > 0 && i % 4 === 0) {
		x += 200;
		y = 100;
	}

	item.offsetX = x;
	item.offsetY = y;
	item.shape = {
		type: 'HTML',
		content: renderNode(item),
	};
	// item.pnode = 'parent';
}); */

// console.log('connectros2', connectors2, nodes);

function renderNode() {
	// console.log('node', node);
	return <div> html content </div>;
}

let diagramInstance;
export default class DirectReportsMap extends SampleBase {
	constructor(props) {
		super(props);
		this.alignNodes();
		this.createConnections();
	}
	
	createConnections() {
		connectors2 = nodes.map((item, i) => {
			return {
				id: 'Connector' + (i + 1),
				sourceID: item.id,
				targetID: 'parent',
			};
		});
	}
	alignNodes() {
		let x = 200;
		let y = 100;
		nodes.forEach((item, i) => {
			if (i > 0 && i % 4 !== 0) {
				y += 100;
			} else if (i > 0 && i % 4 === 0) {
				x += 200;
				y = 100;
			}

			item.offsetX = x;
			item.offsetY = y;
			item.shape = {
				type: 'HTML',
				content: renderNode.bind(this),
			};
			// item.pnode = 'parent';
		});
	}
	rendereComplete() {
		diagramInstance.fitToPage({ mode: 'Width' });
	}
	render() {
		nodes.unshift({
			id: 'parent',
			offsetX: 10,
			offsetY: 260,
			shape: { type: 'Flow', shape: 'Terminator' },
			style: { fill: '#D5535D' },
			// ports: [{ id: 'port1', offset: { x: 0.5, y: 0 }, visibility: PortVisibility.Hidden }],
			annotations: [
				{
					content: 'Parent',
				},
			],
		});
		return (
			<div className='control-pane'>
				<style>{SAMPLE_CSS}</style>
				<div className='control-section'>
					<div className='content-wrapper' style={{ width: '100%' }}>
						<DiagramComponent
							id='diagram'
							ref={(diagram) => (diagramInstance = diagram)}
							width={'100%'}
							height={'499px'}
							nodeTemplate={getTemplate.bind(this)}
							snapSettings={{ constraints: SnapConstraints.None }}
							constraints={DiagramConstraints.LineRouting}
							nodes={nodes}
							connectors={connectors2}
							getConnectorDefaults={getConnectorDefaults}
							getNodeDefaults={getNodeDefaults}
						>
							<Inject services={[LineRouting]} />
						</DiagramComponent>
					</div>
				</div>
			</div>
		);
	}
}
function getNodeDefaults(node) {
	node.height = 50;
	// if (node.id === 'decision') {
	// 	node.height = 70;
	// }
	node.width = 120;
	node.style = { strokeColor: 'transparent' };
	return node;
}
function getConnectorDefaults(connector) {
	connector.type = 'Orthogonal';
	connector.style = { strokeColor: '#707070 ', strokeWidth: 1.25 };
	connector.targetDecorator = { style: { fill: '#707070 ', strokeColor: '#707070 ' } };
	return connector;
}
function getTemplate(node) {
	console.log('node', node);
	return <div> Hi </div>;
	// let okr = node.data;
	// let nodeTemplate = null;
	// if (node.id.indexOf('okrFirstRow') >= 0) {
	// 	nodeTemplate = getFirstRowTemplate(node.data, this);
	// } else if (node.id.indexOf('okrKrItem') >= 0) {
	// 	nodeTemplate = getKrItemTemplate(node.data, this);
	// } else if (node.id.indexOf('_contributorIcon') >= 0) {
	// 	nodeTemplate = getContributorIconTemplate(node.data);
	// } else if (node.id.indexOf('_sourceIcon') >= 0) {
	// 	nodeTemplate = getSourceIconTemplate(node.data);
	// } else if (node.data && node.data.objectiveType === 2) {
	// 	nodeTemplate = (
	// 		<StandaloneCard
	// 			{...this.props}
	// 			data={node}
	// 			userDetail={this.props.userDetail}
	// 			handleDeleteOkr={this.props.handleDeleteOkr}
	// 			setOpenDrawer={this.props.setOpenDrawer}
	// 			setModalProps={this.props.setModalProps}
	// 			updateProgress={this.props.updateProgress}
	// 			showEditLoader={this.props.showEditLoader}
	// 		/>
	// 	);
	// }
	// return nodeTemplate;
}
// render(<LineRoutingSample />, document.getElementById('sample'));
