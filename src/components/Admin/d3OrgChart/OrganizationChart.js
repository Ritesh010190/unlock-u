import React from 'react';
// import { BrowserRouter, Route } from 'react-router-dom';
import './index.css';
// import { tree, tree1, tree2, tree3, tree4 } from './Tree';
import avatarPersonnel from './assets/avatar-personnel.svg';
import { init } from './orgChart/chart';
import OrgChart from './orgChart/react/org-chart';
import { Box, Tooltip, Typography } from '@material-ui/core';
import { getLevelOneData } from '../../../config/utils';
import { AddIconSvg, DashIcon } from '../../../config/svg/CommonSvg';
import { ResetTypeIcon } from '../../../config/svg/CommonSvgIcon';

export default class OrganizationChart extends React.Component {
	constructor(props) {
		super(props);

		this.state = {
			tree: getLevelOneData(props.organizationList),
			downloadingChart: false,
			config: {},
			highlightPostNumbers: [1],
			completeChartData: props.organizationList,
		};
		// OrgChart.init = init;
	}

	getChild = (d) => {
		// return getLevelOneData(apiStaticData, d);
		return getLevelOneData(this.state.completeChartData, d);
	};

	getParent = (d) => {
		if (d.id === 100) {
			return {
				id: 500,
				person: {
					id: 500,
					avatar: avatarPersonnel,
					department: '',
					name: 'Pascal ruth',
					title: 'Member',
					totalReports: 1,
				},
				hasChild: false,
				hasParent: true,
				children: [d],
			};
		} else if (d.id === 500) {
			return {
				id: 1,
				person: {
					id: 1,
					avatar: avatarPersonnel,
					department: '',
					name: 'Bryce joe',
					title: 'Director',
					totalReports: 1,
				},
				hasChild: false,
				hasParent: false,
				children: [d],
			};
		} else {
			return d;
		}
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

	render() {
		OrgChart.init = init;
		const { tree } = this.state; // , downloadingChart

		//For downloading org chart as image or pdf based on id
		const downloadImageId = 'download-image';
		const downloadPdfId = 'download-pdf';

		return (
			<Box height={'100vh'} className='org-chart-wrapper'>
				<Box className='org-chart-head'>
					<Typography variant='h2'>Organization Structure</Typography>
					{/* <Box className='chart-zoom-buttons'>
						<Tooltip arrow title={this.props.t('zoomInLabel')} placement={'left-end'}>
							<button className='zoom-button' id='zoom-in'>
								<AddIconSvg />
							</button>
						</Tooltip>
						<Tooltip arrow title={this.props.t('zoomOutLabel')} placement={'left-end'}>
							<button className='zoom-button' id='zoom-out'>
								<DashIcon />
							</button>
						</Tooltip>
						<Tooltip arrow title={this.props.t('resetLabel')} placement={'left-end'}>
							<button className='zoom-button reset-btn' id='zoom-extent'>
								<ResetTypeIcon />
							</button>
						</Tooltip>
					</Box> */}
				</Box>

				<OrgChart
					id={'orgChart-root'}
					tree={tree}
					downloadImageId={downloadImageId}
					downloadPdfId={downloadPdfId}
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
					loadParent={(d) => {
						const parentData = this.getParent(d);
						return parentData;
					}}
					loadChildren={(d) => {
						const childrenData = this.getChild(d);
						return childrenData;
					}}
				/>
			</Box>
		);
	}
}
