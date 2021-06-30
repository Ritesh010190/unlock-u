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
			offsetY: 200,
			// offsetY: 650,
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
			/* if (totalNodes < 13 || i < 12) {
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
			} */

			if (i % 3 !== 0) {
				x += 530;
			} else if (i % 3 === 0) {
				x = 610;
				y += 240;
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
									height={'calc(100vh - 221px)'}
									//height={'1500px'}
									tool={DiagramTools.ZoomPan}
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
								{/*<button onClick={this.forceUpdateHandler}>Click me</button>*/}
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
			// node.offsetY = 652;
			node.offsetX = 202;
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
