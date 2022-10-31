import React from 'react';
// import { BrowserRouter, Route } from 'react-router-dom';
import './index.css';
import { tree, tree1, tree2, tree3, tree4 } from './Tree';
import avatarPersonnel from './assets/avatar-personnel.svg';
import { init } from './orgChart/chart';
import OrgChart from './orgChart/react/org-chart';
import { Box, Typography } from '@material-ui/core';

export default class OrganizationChart extends React.Component {
	constructor(props) {
		super(props);

		this.state = {
			tree: tree,
			downloadingChart: false,
			config: {},
			highlightPostNumbers: [1],
		};
		// OrgChart.init = init;
	}

	getChild = (id) => {
		switch (id) {
			case 100:
				return tree1;
			case 36:
				return tree2;
			case 56:
				return tree3;
			case 25:
				return tree4;
			default:
				return console.log('no children');
		}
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
			<Box>
				<Box display='flex' justifyContent={'center'}>
					<Typography variant='h4'>New Org Chart!!!</Typography>
				</Box>
				<Box height={1200}>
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
							const childrenData = this.getChild(d.id);
							return childrenData;
						}}
					/>
				</Box>
			</Box>
		);
		// return (
		// 	<BrowserRouter basename='/admin/react-org-chart'>
		// 		<Route exact path='/'>
		// 			<React.Fragment>
		// 				<div className='zoom-buttons'>
		// 					<button className='btn btn-outline-primary zoom-button' id='zoom-in'>
		// 						+
		// 					</button>
		// 					<button className='btn btn-outline-primary zoom-button' id='zoom-out'>
		// 						-
		// 					</button>
		// 				</div>
		// 				<div className='download-buttons'>
		// 					<button className='btn btn-outline-primary' id='download-image'>
		// 						Download as image
		// 					</button>
		// 					<button className='btn btn-outline-primary' id='download-pdf'>
		// 						Download as PDF
		// 					</button>
		// 					<a className='github-link' href='https://github.com/unicef/react-org-chart'>
		// 						Github
		// 					</a>
		// 					{downloadingChart && <div>Downloading chart</div>}
		// 				</div>
		// 				<OrgChart
		// 					tree={tree}
		// 					downloadImageId={downloadImageId}
		// 					downloadPdfId={downloadPdfId}
		// 					onConfigChange={(config) => {
		// 						this.handleOnChangeConfig(config);
		// 					}}
		// 					loadConfig={(d) => {
		// 						let configuration = this.handleLoadConfig(d);
		// 						if (configuration) {
		// 							return configuration;
		// 						}
		// 					}}
		// 					downlowdedOrgChart={(d) => {
		// 						this.handleDownload();
		// 					}}
		// 					loadImage={(d) => {
		// 						return Promise.resolve(avatarPersonnel);
		// 					}}
		// 					loadParent={(d) => {
		// 						const parentData = this.getParent(d);
		// 						return parentData;
		// 					}}
		// 					loadChildren={(d) => {
		// 						const childrenData = this.getChild(d.id);
		// 						return childrenData;
		// 					}}
		// 				/>
		// 			</React.Fragment>
		// 		</Route>
		// 	</BrowserRouter>
		// );
	}
}
