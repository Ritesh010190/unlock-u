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
	DiagramTools,
} from '@syncfusion/ej2-react-diagrams';
import { ToolbarComponent } from '@syncfusion/ej2-react-navigations';
import { SampleBase } from './sample-base';
import { OKRTabPanelCard } from '../../Common/OKRTabPanelCard';
import PeopleRootNode from '../AlignmentListing/PeopleRootNode';
import { ALIGNMENTMAPS } from '../../../config/app-url';
import { Box, Typography } from '@material-ui/core';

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
let dynamicNodes1 = [
	{
		//   "id": "a1221",
		employeeId: 1221,
		firstName: 'Satish',
		lastName: 'Purohit',
		designation: 'Senior Software Engineer',
		imagePath: '',
		organisationId: 409,
		organizationName: null,
		contributions: 0,
		objectivesCount: 0,
		keyResultCount: 0,
		score: 0,
		progress: 0,
		directReportColorCode: null,
		teamScore: 0,
		teamProgress: 0,
		teamColorCode: null,
		contributorsCount: 0,
		lastSevenDaysProgress: 0,
		directReportsContributors: null,
		directReportsObjectives: null,
		contributorsLastSevenDaysProgress: null,
	},
	{
		//   "id": "b404",
		employeeId: 404,
		firstName: 'Rajan',
		lastName: 'Gupta',
		designation: 'Developer',
		imagePath: null,
		organisationId: 24,
		organizationName: 'Infopro Learning Inc.',
		contributions: 0,
		objectivesCount: 0,
		keyResultCount: 0,
		score: 0,
		progress: 1,
		directReportColorCode: 'BDBDBD',
		teamScore: 0,
		teamProgress: 1,
		teamColorCode: 'BDBDBD',
		contributorsCount: 0,
		lastSevenDaysProgress: 0,
		directReportsContributors: null,
		directReportsObjectives: [],
		contributorsLastSevenDaysProgress: [
			{
				employeeId: 1221,
				organisationId: 409,
				firstName: 'Satish',
				lastName: 'Purohit',
				imagePath: '',
				designation: 'Senior Software Engineer',
				contributorsContribution: 15,
				updatedOn: '2021-06-17T17:04:42.787',
				dueDate: '2021-06-30T04:58:00',
			},
		],
	},
	{
		//   "id": "c675",
		employeeId: 675,
		firstName: 'Anup',
		lastName: 'Singh',
		designation: 'Team Lead - Multimedia Design',
		imagePath: null,
		organisationId: 24,
		organizationName: 'Infopro Learning Inc.',
		contributions: 0,
		objectivesCount: 0,
		keyResultCount: 0,
		score: 0,
		progress: 1,
		directReportColorCode: 'BDBDBD',
		teamScore: 0,
		teamProgress: 1,
		teamColorCode: 'BDBDBD',
		contributorsCount: 0,
		lastSevenDaysProgress: 0,
		directReportsContributors: null,
		directReportsObjectives: [],
		contributorsLastSevenDaysProgress: [
			{
				employeeId: 1221,
				organisationId: 409,
				firstName: 'Satish',
				lastName: 'Purohit',
				imagePath: '',
				designation: 'Senior Software Engineer',
				contributorsContribution: 15,
				updatedOn: '2021-06-17T17:04:42.787',
				dueDate: '2021-06-30T04:58:00',
			},
		],
	},
	{
		//   "id": "d1193",
		employeeId: 1193,
		firstName: 'Amarjeet',
		lastName: 'Yadav',
		designation: 'Senior Creative Designer',
		imagePath: null,
		organisationId: 24,
		organizationName: 'Infopro Learning Inc.',
		contributions: 0,
		objectivesCount: 0,
		keyResultCount: 0,
		score: 0,
		progress: 1,
		directReportColorCode: 'BDBDBD',
		teamScore: 0,
		teamProgress: 1,
		teamColorCode: 'BDBDBD',
		contributorsCount: 0,
		lastSevenDaysProgress: 0,
		directReportsContributors: null,
		directReportsObjectives: [],
		contributorsLastSevenDaysProgress: [
			{
				employeeId: 1221,
				organisationId: 409,
				firstName: 'Satish',
				lastName: 'Purohit',
				imagePath: '',
				designation: 'Senior Software Engineer',
				contributorsContribution: 15,
				updatedOn: '2021-06-17T17:04:42.787',
				dueDate: '2021-06-30T04:58:00',
			},
		],
	},
];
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

let diagramInstance;
let template;
let dynamicNodes;
export default class DirectReportsMap extends SampleBase {
	constructor(props) {
		super(props);
		// this.alignNodes(nodes);
		// this.createConnections(nodes);
		template = this.diagramTemplate;
		dynamicNodes = JSON.parse(JSON.stringify(this.props.directReportResult));
		this.createLayout(dynamicNodes);
		this.forceUpdateHandler = this.forceUpdateHandler.bind(this);
		console.log('constructor', this.props.tabFilter);
	}

	createLayout(dynamicNodes) {
		const pIndex = dynamicNodes.findIndex(
			(item) => Number(item.employeeId) === Number(this.props.userDetail.employeeId)
		);
		const parentNode = dynamicNodes.splice(pIndex, 1);
		this.alignNodes(dynamicNodes);
		this.createConnections(dynamicNodes);
		let rows = Math.ceil(dynamicNodes.length / 3);
		dynamicNodes.unshift({
			...parentNode[0],
			id: 'parent',
			offsetX: 350,
			offsetY: 650,
			// offsetY: ((rows > 4 ? rows : 4) / 2) * 320 + 10,
			// offsetY: (Math.floor(dynamicNodes.length / 2) * 220) + 210,
			shape: { type: 'HTML' },
			data: parentNode[0],
		});
	}

	onItemClick(args) {
		switch (args.item.text) {
			case 'Zoom In':
				let zoomin = { type: 'ZoomIn', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomin);
				break;
			case 'Zoom Out':
				let zoomout = { type: 'ZoomOut', zoomFactor: 0.2 };
				diagramInstance.zoomTo(zoomout);
				break;
			case 'Reset':
				diagramInstance.fitToPage({ mode: 'Width' });
				// diagramInstance.reset();
				// diagramInstance.fitToPage();
				break;
			default:
				break;
		}
	}

	diagramTemplate(node) {
		// console.log('node-----', this.props, node.data);

		if (Number(node.data.employeeId) === Number(this.props.userDetail.employeeId)) {
			return <PeopleRootNode {...this.props} data={node} userDetail={this.props.userDetail} />;
		}

		return (
			<OKRTabPanelCard
				{...this.props}
				panelUsed={ALIGNMENTMAPS}
				data={node}
				userDetail={this.props.userDetail}
				t={this.props.t}
			/>
		);
		/* return (
			<div style={{ width: '150px', height: '80px', backgroundColor: '#fff', border: 'solid 1px #ccc' }}>
				name: 
				{node.data.firstName}
			</div>
		); */
	}

	createConnections(allNodes) {
		connectors2 = allNodes
			// .filter((item, i) => i > 0)
			.map((item, i) => {
				return {
					id: 'Connector' + (i + 1),
					sourceID: item.id,
					// sourceID: item.employeeId.toString(),
					targetID: 'parent',
				};
			});
	}

	alignNodes(allNodes) {
		let x = 200;
		let y = 100;
		const totalNodes = allNodes.length;
		allNodes.forEach((item, i) => {
			item.data = JSON.parse(JSON.stringify(item));
			if (totalNodes < 13 || i < 12) {
				if (i % 4 !== 0) {
					y += 240;
				} else if (i % 4 === 0) {
					x += 530;
					y = 240;
				}
			} else {
				if (i % 3 === 0) {
					x = 730;
					y += 240;
				} else if (i % 3 !== 0) {
					x += 530;
				}
			}

			item.offsetX = x;
			item.offsetY = y;
			item.offsetIndex = i;
			item.shape = {
				type: 'HTML',
				// content: renderNode(item),
			};
			item.id = `id_${item.employeeId}`;
		});
	}

	rendereComplete() {
		// console.log('compelte render', diagramInstance)
		if (diagramInstance) {
			diagramInstance.fitToPage({ mode: 'Width' });
		}
		if (!this.props.organisationFilterData.length) {
			this.forceUpdate();
		}
	}

	forceUpdateHandler() {
		console.log('rendeeeeeeeee');
		this.forceUpdate();
	}

	render() {
		let filteredData = JSON.parse(JSON.stringify(dynamicNodes));
		if (!connectors2.length && !dynamicNodes.length) {
			return <div>loading...</div>;
		} else {
			if (this.props.organisationFilterData && this.props.organisationFilterData.length) {
				filteredData = dynamicNodes.filter(
					(item) =>
						item.employeeId === this.props.userDetail.employeeId ||
						item.organisationId === this.props.organisationFilterData[0].organisationId
				);
				this.createLayout(filteredData);
				// console.log('dynamicNodes', connectors2, filteredData);
			} else {
				this.createLayout(filteredData);
				// console.log('dynamicNodes all', connectors2, filteredData);
			}
			return (
				<Box className='diagram-control-pane'>
					<Box className='control-panel'>
						<Box className='control-section'>
							<Box className='content-wrapper'>
								<ToolbarComponent
									id='toolbar_diagram'
									clicked={this.onItemClick}
									items={[
										{
											type: 'Button',
											//tooltipText: 'ZoomIn',
											text: 'Zoom In',
											//prefixIcon: 'e-diagram-icons e-diagram-zoomin',
										},
										{
											type: 'Button',
											//tooltipText: 'ZoomOut',
											text: 'Zoom Out',
											//prefixIcon: 'e-diagram-icons e-diagram-zoomout',
										},
										{
											type: 'Button',
											//tooltipText: 'Reset',
											text: 'Reset',
											//prefixIcon: 'e-diagram-icons e-diagram-reset',
										},
									]}
								/>
							</Box>
						</Box>
					</Box>
					<div className='control-pane'>
						<style>{SAMPLE_CSS}</style>
						<div className='control-section'>
							<div className='content-wrapper' style={{ width: '100%' }}>
								<DiagramComponent
									id='diagram'
									ref={(diagram) => (diagramInstance = diagram)}
									width={'100%'}
									// height={'calc(100vh - 265px)'}
									height={'1500px'}
									// tool={DiagramTools.ZoomPan}
									nodeTemplate={template.bind(this)}
									snapSettings={{ constraints: SnapConstraints.None }}
									constraints={DiagramConstraints.Default | DiagramConstraints.LineRouting}
									// nodes={nodes}
									nodes={filteredData}
									connectors={connectors2}
									getConnectorDefaults={getConnectorDefaults}
									getNodeDefaults={(node) => getNodeDefaults(node, this.props.organisationFilterData)}
								>
									<Inject services={[LineRouting]} />
								</DiagramComponent>
								<button onClick={this.forceUpdateHandler}>Click me</button>
							</div>
						</div>
					</div>
				</Box>
			);
		}
	}
}

function getNodeDefaults(node, filters) {
	node.height = 120;
	node.width = 200;
	if (node.id === 'parent') {
		node.width = 120;
		node.height = 120;
		// if (filters.length) {
		setTimeout(() => {
			node.offsetY = 652;
		}, 0);
		// }
		// else {
		// 	setTimeout(() => {
		// 		node.offsetY = 652;
		// 	}, 1000);
		// }
	}
	node.style = { strokeColor: 'transparent' };
	return node;
}

function getConnectorDefaults(connector) {
	connector.type = 'Orthogonal';
	// connector.cornerRadius = 5;
	connector.style = { strokeColor: '#5B708B', strokeWidth: 1.25 };
	connector.targetDecorator.style = {
		fill: '#5B708B',
		strokeColor: '#5B708B',
	};
	return connector;
}
