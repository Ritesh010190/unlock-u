import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import {
	Box,
	FormControlLabel,
	Typography,
	TextField,
	InputAdornment,
	Avatar,
	List,
	ListItem,
} from '@material-ui/core';
import { OrgChart } from './TreeC10';
import { Checkbox } from '@material-ui/core';
import CustomNodeContent from './customNodeContent';
import CustomExpandButton from './customExpandButton';
import { CheckedIcon, BorderCheckboxIcon } from '../../config/svg/formElementIcons';
import { AlignmentMapTabPanel, AlignmentMapTabs } from './AlignmentMapTabs';
import { useTranslation } from 'react-i18next';
import '../../styles/pages/alignmentmap-chart/alignmentmap-chart.scss';
import { SearchIcon } from '../../config/svg/CommonSvg';
import { Visibility } from '../../config/svg/ProfileSvg';
import { OKRButton } from '../Common/OKRButton';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { TeamIcon } from '../../config/svg/MyGoalSvg';
import { OKRDrawer } from '../Common/OKRDrawer';
import { DirectReportDrawer } from './DirectReportDrawer';

const styles = {
	orgChart: {
		height: 'calc(100vh - 150px)',
		//backgroundColor: '#eaeaea',
	},
};

const AlignmentMapChart = (props) => {
	const d3Container = useRef(null);
	const { t } = useTranslation();
	const [cardShow, setCardShow] = useState(false);
	const [virtualLink, setVirtualLink] = useState(false);
	const [treeType, setTreeType] = useState('top');
	const [treeData, setTreeData] = useState([]);
	const [tabValue, setTabValue] = useState(0);
	const [screenLevel, setScreenLevel] = useState(1);
	const [openCFR, setOpenCFR] = useState(false);
	let chart;
	useEffect(() => {
		setTreeData([...props.data]);
	}, [props.data]);
	const handleShow = () => setCardShow(true);
	const handleClose = () => setCardShow(false);

	useEffect(() => {
		chart = new OrgChart();
		renderTree(props.data);
	}, [props.data]);
	useEffect(() => {
		if (props.tabValue === 7) {
			const myElement = document.getElementById('okr-app');
			myElement.classList.add('alignment-map-main');
			return () => {
				myElement.classList.remove('alignment-map-main');
			};
		}
	}, [props.tabValue]);
	const renderTree = (data, renderOrientation = 'top', expandAll = false, nodeId = 0) => {
		if (props.data && d3Container.current) {
			chart
				.container(d3Container.current)
				.expandLevel(10)
				.setActiveNodeCentered(false)
				.layout(renderOrientation)
				.showLinks(screenLevel !== 1)
				.data(data)
				.nodeWidth((d) => 340)
				.nodeHeight((d) => 150)
				.compactMarginBetween((d) => 50)
				.nodeContent((d) => {
					return <CustomNodeContent {...d} loadOkr={toggleDetailsCard} loadKRList={toggleKrDetailsCard} />;
				})
				.render(expandAll, screenLevel === 1);
			expandAll && chart.expandAll();
			if (nodeId) {
				chart.setCentered(nodeId);
			}
		}
	};
	const toggleDetailsCard = (nodeId) => {
		const rootNode = [...props.data];
		const data = rootNode && rootNode.length ? rootNode.filter((item) => item.id === nodeId) : [];
		if (data.length > 0) {
			data[0].parentId = '';
			data[0].type = 2;
		}
		if (virtualLink) {
			console.log('virtualLink');
		}
		setScreenLevel(2);
		//chart.data(data);
		setTreeData(data);
		renderTree(data);
	};
	const toggleKrDetailsCard = (nodeId, kr) => {
		console.log('in', nodeId);
		const rootNode = [...props.data];
		const data1 = rootNode && rootNode.length ? rootNode.filter((item) => item.id === nodeId) : [];
		if (data1.length > 0) {
			let treeD = { ...data1[0] };
			let newChartData = [];
			const data = kr.parent;
			data.tileType = 3;
			data.parentId = '';
			data.type = 3;
			newChartData.push(data);
			treeD.type = 2;
			treeD.parentId = data.id;
			newChartData.push(treeD);
			kr.child.parentId = treeD.id;
			kr.child.type = 4;
			newChartData.push(kr.child);
			console.log(newChartData);
			setTreeType('left');
			//chart.data(newChartData);
			setTreeData(newChartData);
			setScreenLevel(3);
			renderTree(newChartData, 'left', true, treeD.id);
		}
	};
	const handleTabChange = (event, newValue) => {
		setTabValue(newValue);
	};
	const handleAlignmentDrOpen = (event) => {
		setOpenCFR(true);
	};
	const handleAlignmentDrDrawerClose = (event) => {
		setOpenCFR(false);
	};
	return (
		<>
			<Box className='alignment-chart-head'>
				<Box className='col-left'>
					<AlignmentMapTabs {...props} handleTabChange={handleTabChange} tabValue={tabValue} />
				</Box>
				<Box className='col-right'>
					<Box className='visible-link-filter'>
						<Typography className='label-txt'>
							<Visibility /> {t('visibleLabel')}:
						</Typography>
						<FormControlLabel
							control={
								<Checkbox
									name='isVirtualLink'
									icon={<BorderCheckboxIcon />}
									checkedIcon={<CheckedIcon />}
									id={'is-virtual-link'}
								/>
							}
							label={t('virtualLinksLabel')}
						/>
						<FormControlLabel
							control={
								<Checkbox name='isTeam' icon={<BorderCheckboxIcon />} checkedIcon={<CheckedIcon />} id={'is-team'} />
							}
							label={t('teamLabel')}
						/>
					</Box>
					<Box className='user-search'>
						<TextField
							className='search-text-field'
							id='user-src-field'
							placeholder={t('searchPeopleText')}
							fullWidth
							//value={searchValue}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<SearchIcon />
									</InputAdornment>
								),
							}}
						/>
					</Box>
					<Box className='al-map-direct-rpt'>
						<OKRButton
							icon={<TeamIcon />}
							className={`blue-filled-btn`}
							handleClick={handleAlignmentDrOpen}
							title={t(`View Other's Alignment Map`)}
							// tooltipPlacement={`${open ? 'top' : 'right'}`}
							tooltipClassName={'tooltip-layout10'}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='alignment-chart-content'>
				<AlignmentMapTabPanel value={tabValue} index={0}>
					{screenLevel !== 1 && (
						<Box className='alignment-logged-in-profile'>
							<OKRButton
								className='view-all-okr'
								handleClick={(e) => {
									setTreeData([...props.data]);
									setScreenLevel(1);
								}}
								icon={<BackArrow />}
								text={'View all OKRs'}
							/>
							<Avatar>SG</Avatar>
						</Box>
					)}
					<div style={styles.orgChart} ref={d3Container}></div>
				</AlignmentMapTabPanel>
				<AlignmentMapTabPanel value={tabValue} index={1}>
					Team OKR
				</AlignmentMapTabPanel>
			</Box>
			<Box class='scroll-drag-info alignment-map-scroll-info'>
				<Typography variant='body2'>Click the key result to view</Typography>
				<Typography variant='body2'>parent/contributor</Typography>
			</Box>

			<OKRDrawer
				open={openCFR}
				drawerClassName={'main-drawer-panel drawer-no-footer alignment-dr-drawer'}
				transitionDuration={{ enter: 500, exit: 1000 }}
				headerTitle={t(`View Other's Alignment Map`)}
				drawerHead={true}
				children={<DirectReportDrawer {...props} />}
				moreButton={false}
				handleDrawerClose={(event) => handleAlignmentDrDrawerClose(event)}
				handleSaveClick={(event) => handleAlignmentDrDrawerClose(event)}
				handleCancelClick={(event) => handleAlignmentDrDrawerClose(event)}
				hideDefaultButton={true}
			/>
		</>
	);
};

export default AlignmentMapChart;
