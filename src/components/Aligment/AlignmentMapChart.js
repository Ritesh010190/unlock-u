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
	ClickAwayListener,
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
import noRecordFound from '../../images/search-placeholder.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import AlignmentImage from '../../images/alignment-bg.svg';

const styles = {
	orgChart: {
		height: 'calc(100vh - 150px)',
		//backgroundColor: '#eaeaea',
	},
};

const AlignmentMapChart = (props) => {
	const { completeData, organisations, loadTeamData } = props;
	const d3Container = useRef(null);
	const { t } = useTranslation();
	const [cardShow, setCardShow] = useState(false);
	const [virtualLink, setVirtualLink] = useState(false);
	const defaultDataValue = { data: [], expand: false, nodeId: 0, screenLevel: 1, treeType: 'top', isVirtual: false };
	const [treeData, setTreeData] = useState({ ...defaultDataValue });
	const [tabValue, setTabValue] = useState(0);
	const [openCFR, setOpenCFR] = useState(false);
	const [open, setOpen] = useState(false);

	let chart;

	useEffect(() => {
		renderTree();
	}, [treeData]);

	useEffect(() => {
		if (completeData.length > 0) {
			chart = new OrgChart();
			setTreeData({ data: [...completeData], expand: false, nodeId: 0, screenLevel: 1, treeType: 'top' });
		}
	}, [completeData]);

	const handleShow = () => setCardShow(true);
	const handleClose = () => setCardShow(false);

	useEffect(() => {
		if (props.tabMainValue === 7) {
			const myElement = document.getElementById('okr-app');
			myElement.classList.add('alignment-map-main');
			return () => {
				myElement.classList.remove('alignment-map-main');
			};
		}
	}, [props.tabMainValue]);

	const renderTree = () => {
		if (treeData.data && treeData.data.length > 0 && d3Container.current) {
			//if (!chart) {
			chart = null;
			chart = new OrgChart();
			//}
			treeData.data.forEach((item, index) => {
				item._expanded = true;
				item.isVirtual = treeData.isVirtual;
				if (index === 0) {
					//item._centered = true
				}
			});

			chart
				.container(d3Container.current)
				.expandLevel(10)
				.setActiveNodeCentered(true)
				.layout(treeData.treeType || 'top')
				.showLinks(treeData.screenLevel !== 1)
				.activeNode(treeData.data[0].id)
				.data(treeData.data)
				.nodeWidth((d) => 340)
				.nodeHeight((d) => 150)
				.compactMarginBetween((d) => 50)
				.nodeContent((d) => {
					return (
						<CustomNodeContent
							{...d}
							virtualLink={virtualLink}
							loadOkr={toggleDetailsCard}
							loadKRList={toggleKrDetailsCard}
						/>
					);
				})
				.render(treeData.expand, treeData.screenLevel === 1);
			treeData.expand && chart.expandAll();
			if (treeData.nodeId) {
				//chart.setCentered(treeData.nodeId);
			}
		}
	};
	const toggleDetailsCard = (nodeId) => {
		const data = completeData && completeData.length ? completeData.filter((item) => item.id === nodeId) : [];
		const copy = data.map((item) => ({ ...item }));
		let treeData = [];
		if (data.length > 0) {
			treeData = Object.assign([], [...copy]);
			treeData[0].parentId = '';
			treeData[0].type = 2;
		}
		if (virtualLink) {
			console.log('virtualLink');
		}

		//chart.data(treeData).updateNodesState().setCentered(treeData[0].id);;
		setTreeData({
			data: treeData,
			expand: false,
			nodeId: treeData.length > 0 ? treeData[0].id : 0,
			screenLevel: 2,
			treeType: 'top',
		});
	};
	const toggleKrDetailsCard = (nodeId, kr, nodeData) => {
		const dataKr = completeData && completeData.length ? completeData.filter((item) => item.id === nodeId) : [];
		const data1 = dataKr.map((item) => ({ ...item }));
		if (data1.length > 0 && nodeData.type === 2) {
			let newChartData = [];
			let treeD = { ...data1[0] };
			const data = kr.parent;
			data.tileType = 3;
			data.okrViewKeyResults = kr.parent.parentChildContributors;
			if (kr.parent.parentChildContributors.length === 0) {
				data.isNoParent = true;
				data.isNoParentType = 'parent';
			}
			data.parentId = '';
			data.type = 3;
			data.id = 'parent_' + kr.goalKeyId;
			newChartData.push(data);
			treeD.type = 2;
			treeD.parentId = data.id;
			newChartData.push(treeD);

			kr.child.parentId = treeD.id;
			kr.child.okrViewKeyResults = kr.child.parentChildContributors;
			kr.child.type = 4;
			kr.child.id = 'child_' + kr.goalKeyId;
			if (kr.child.parentChildContributors.length === 0) {
				kr.child.isNoParent = true;
				kr.child.isNoParentType = 'child';
			}
			newChartData.push(kr.child);
			setTreeData({ data: newChartData, expand: true, nodeId: treeD.id, screenLevel: 3, treeType: 'left' });
		} else if (0 && nodeData.type === 4) {
			let dataT = [...treeData.data];

			kr.child.parentId = dataT[dataT.length - 1].id;
			kr.child.okrViewKeyResults = kr.child.parentChildContributors || [];
			kr.child.type = 5;
			kr.child.id = 'child_' + kr.goalKeyId;
			if (!kr.child.parentChildContributors || kr.child.parentChildContributors.length === 0) {
				kr.child.isNoParent = true;
				kr.child.isNoParentType = 'child';
			}
			dataT.push(kr.child);
			setTreeData({ ...treeData, data: dataT, nodeId: dataT[0].id });
		}
	};
	const handleTabChange = (event, newValue) => {
		setTabValue(newValue);
		if (newValue === 0) {
			loadTeamData({ teamId: 0 });
		}
	};
	const handleAlignmentDrOpen = (event) => {
		setOpenCFR(true);
	};
	const handleAlignmentDrDrawerClose = (event) => {
		setOpenCFR(false);
	};

	const handleClickAway = () => {
		setOpen(false);
	};
	return (
		<>
			<Box className='alignment-chart-head'>
				<Box className='col-left'>
					<AlignmentMapTabs
						{...props}
						loadTeamData={loadTeamData}
						organisations={organisations}
						handleTabChange={handleTabChange}
						tabValue={tabValue}
					/>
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
									onChange={(e) => {
										let isChecked = e.target.checked ? true : false;
										setVirtualLink(isChecked);
										setTreeData({ ...treeData, isVirtual: isChecked });
									}}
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
					<ClickAwayListener onClickAway={handleClickAway}>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('searchPeopleText')}
								fullWidth
								autoComplete='off'
								//value={searchValue}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
								inputProps={{ onClick: () => setOpen((prev) => !prev) }}
							/>
							{open && (
								<Box className='recent-src-dropdown rbt-menu dropdown-menu'>
									<List>
										<ListItem>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar className='avatar-default' key={`user-icon-`}>
														SG
													</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>Smrita Gupta</Typography>
													<Typography variant='subtitle2'>{'smrita.gupta@unclockokr.com'}</Typography>
												</Box>
											</Box>
										</ListItem>
										<ListItem>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar className='avatar-default' key={`user-icon-`}>
														SG
													</Avatar>
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>Smrita Gupta</Typography>
													<Typography variant='subtitle2'>{'smrita.gupta@unclockokr.com'}</Typography>
												</Box>
											</Box>
										</ListItem>
									</List>
									<Box className='search-find'>
										<Typography>Searching....</Typography>
									</Box>
									<Box className='search-no-record-global'>
										<Box className='no-record-message'>
											<Typography variant='h2' component='h2'>
												{t('CommonOOPS')}
											</Typography>
											<Typography variant='h6' className='no-sentence-case'>
												{t('globalSearchNoRecord')}
											</Typography>

											<AnimatedIcon
												className=''
												width='230'
												type='image/svg+xml'
												alt={t('globalSearchNoRecord')}
												imagePath={noRecordFound}
											/>
										</Box>
									</Box>
								</Box>
							)}
						</Box>
					</ClickAwayListener>
					<Box className='al-map-direct-rpt'>
						<OKRButton
							icon={<TeamIcon />}
							className={`blue-filled-btn`}
							handleClick={handleAlignmentDrOpen}
							title={t(`View other's Alignment Map`)}
							// tooltipPlacement={`${open ? 'top' : 'right'}`}
							tooltipClassName={'tooltip-layout10'}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='alignment-chart-content'>
				<AlignmentMapTabPanel value={tabValue} index={0}>
					{treeData.screenLevel !== 1 && (
						<Box className='alignment-logged-in-profile'>
							<OKRButton
								className='view-all-okr'
								handleClick={(e) => {
									setTreeData({ data: [...completeData], expand: false, nodeId: 0, screenLevel: 1, treeType: 'top' });
								}}
								icon={<BackArrow />}
								text={'View all OKRs'}
							/>
							<Avatar>SG</Avatar>
						</Box>
					)}
					<div style={styles.orgChart} ref={d3Container}></div>
					{/* panding status */}
					{/* <Box className='welcome-content'>
						<Box textAlign='center'>
							<Typography>{t('loading')}</Typography>
						</Box>
					</Box> */}
					{/* //else pa */}
					{/* <Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='440'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							{prevCycleMsg ? (
								<>
									<Typography variant='h2'>{t('NoRecord')}</Typography>
									<Typography className='no-record-max'>{t('pastCycleNotFoundText')}</Typography>
								</>
							) : (
								<>
									<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
									<Typography>{t('myGoalNoDataMsg2')}</Typography>
								</>
							)}
						</Box>
					</Box> */}
				</AlignmentMapTabPanel>
				<AlignmentMapTabPanel value={tabValue} index={1}>
					{treeData.screenLevel !== 1 && (
						<Box className='alignment-logged-in-profile'>
							<OKRButton
								className='view-all-okr'
								handleClick={(e) => {
									setTreeData({ data: [...completeData], expand: false, nodeId: 0, screenLevel: 1, treeType: 'top' });
								}}
								icon={<BackArrow />}
								text={'View all OKRs'}
							/>
							<Avatar>SG</Avatar>
						</Box>
					)}
					<div style={styles.orgChart} ref={d3Container}></div>
					{/* panding status */}
					{/* <Box className='welcome-content'>
						<Box textAlign='center'>
							<Typography>{t('loading')}</Typography>
						</Box>
					</Box> */}
					{/* //else pa */}
					{/* <Box className='welcome-content'>
						<Box textAlign='center'>
							<AnimatedIcon
								className=''
								width='440'
								type='image/svg+xml'
								alt='WelcomeImage'
								imagePath={AlignmentImage}
							/>
							{prevCycleMsg ? (
								<>
									<Typography variant='h2'>{t('NoRecord')}</Typography>
									<Typography className='no-record-max'>{t('pastCycleNotFoundText')}</Typography>
								</>
							) : (
								<>
									<Typography variant='h2'>{t('myGoalNoDataMsg1')}</Typography>
									<Typography>{t('myGoalNoDataMsg2')}</Typography>
								</>
							)}
						</Box>
					</Box> */}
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
				headerTitle={t(`View other's Alignment Map`)}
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
