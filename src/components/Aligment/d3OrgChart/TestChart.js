import React from 'react';
import './index.css';
// import { tree, tree1, tree2, tree3, tree4 } from './Tree';
import { Box, Typography } from '@material-ui/core';
import { getLevelOneData, getRootNodeChild } from '../../../config/utils';
import avatarPersonnel from './assets/avatar-personnel.svg';
import { init } from './orgChart/chart';
import OrgChart from './orgChart/react/org-chart';

export default class TestChart extends React.Component {
	constructor(props) {
		super(props);

		this.props = props;
		console.log(props.organizationList);
		this.state = {
			tree: getLevelOneData(props.organizationList, null, props.openAll),
			downloadingChart: false,
			config: {},
			highlightPostNumbers: [1],
			completeChartData: props.organizationList,
			fullChartData: props.completeChartData,
			type: props.type,
		};
		// OrgChart.init = init;
	}
	componentDidUpdate(prevProps, prevState) {
		return true;
	}
	getChild = (d) => {
		return getLevelOneData(this.state.completeChartData, d);
	};

	getParent = (d, kr) => {
		const data = kr.parent;
		data.tileType = 3;
		data.type = 'onlyKr';
		data.hasChild = true;
		data.hasParent = false;
		data.children = [d];
		data.children[0].hasParent = true;
		data.children[0].parentId = data.id;
		data.children[0].children = [kr.child];
		data.children[0].children[0].tileType = 5;
		data.children[0].children[0].type = 'onlyKr';
		console.log(data);
		return data;
	};

	getOkr = (d) => {
		this.setState({ ...this.state, type: 2 });
		d.type = 2;
		return d;
	};

	handleDownload = () => {
		this.setState({ downloadingChart: false });
	};

	handleOnChangeConfig = (config) => {
		this.setState({ config: config });
	};

	handleLoadConfig = () => {
		const { config } = this.state;
		return config;
	};

	resetOrgChart = () => {
		this.setState = {
			tree: getLevelOneData(this.props.organizationList),
		};
	};

	render() {
		OrgChart.init = init;
		const { tree, type } = this.state; // , downloadingChart
		const { handleViewOrganization, isOrgChart } = this.props;
		//For downloading org chart as image or pdf based on id
		const downloadImageId = 'download-image';
		const downloadPdfId = 'download-pdf';
		return (
			<Box height={'100vh'} className={`org-chart-wrapper ${isOrgChart ? 'org-chart-dashboard' : ''}`}>
				<Box className='org-chart-head'>
					<Typography variant='h2'>POC 1 Chart Structure</Typography>
				</Box>

				<OrgChart
					id={'orgChart-root'}
					tree={tree}
					downloadImageId={downloadImageId}
					downloadPdfId={downloadPdfId}
					isOrgChart={isOrgChart}
					handleViewOrganization={handleViewOrganization}
					lineType={'angle' || 'curve'}
					resetOrgChart={() => {
						this.resetOrgChart();
					}}
					onConfigChange={(config) => {
						this.handleOnChangeConfig(config);
					}}
					loadConfig={(d) => {
						let configuration = this.handleLoadConfig(d);
						if (configuration) {
							return configuration;
						}
					}}
					downlowdedOrgChart={(d) => {
						this.handleDownload();
					}}
					loadImage={(d) => {
						return Promise.resolve(avatarPersonnel);
					}}
					loadOKR={(d) => {
						const parentData = this.getOkr(d);
						return parentData;
					}}
					loadParent={(d, kr) => {
						const parentData = this.getParent(d, kr);
						return parentData;
					}}
					loadChildren={(d) => {
						const childrenData = this.getChild(d);
						return childrenData;
					}}
					type={type}
				/>
			</Box>
		);
	}
}
