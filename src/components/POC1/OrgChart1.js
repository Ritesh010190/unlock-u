import React, { useState, useRef, useEffect, useLayoutEffect } from 'react';
import { OrgChart } from './TreeC10';

import { Checkbox } from '@material-ui/core';
import CustomNodeContent from './customNodeContent';
import CustomExpandButton from './customExpandButton';
import { CheckedIcon, BorderCheckboxIcon } from '../../config/svg/formElementIcons';

const styles = {
	orgChart: {
		height: 'calc(100vh - 60px)',
		backgroundColor: '#eaeaea',
	},
};

const OrganizationalChart = (props) => {
	const d3Container = useRef(null);
	const [cardShow, setCardShow] = useState(false);
	const [virtualLink, setVirtualLink] = useState(false);
	const [treeType, setTreeType] = useState('top');
	const [treeData, setTreeData] = useState([]);
	let chart;
	useEffect(() => {
		setTreeData(props.data);
	}, [props.data]);
	const handleShow = () => setCardShow(true);
	const handleClose = () => setCardShow(false);

	useEffect(() => {
		chart = new OrgChart();
		console.log('sdfsdfsd');
		renderTree(props.data);
	}, [props.data]);

	const renderTree = (data, renderOrientation = 'top', expandAll = false, nodeId = 0) => {
		if (props.data && d3Container.current) {
			console.log('K1');
			chart
				.container(d3Container.current)
				.expandLevel(10)
				.setActiveNodeCentered(false)
				.layout(renderOrientation)
				.data(data)
				.nodeWidth((d) => 300)
				.nodeHeight((d) => 150)
				.compactMarginBetween((d) => 80)
				.nodeContent((d) => {
					return <CustomNodeContent {...d} loadOkr={toggleDetailsCard} loadKRList={toggleKrDetailsCard} />;
				})
				.render(expandAll);
			expandAll && chart.expandAll();
			if (nodeId) {
				chart.setCentered(nodeId);
			}
		}
	};
	const toggleDetailsCard = (nodeId) => {
		console.log('in', nodeId);
		const rootNode = [...props.data];
		const data = rootNode && rootNode.length ? rootNode.filter((item) => item.id === nodeId) : [];
		if (data.length > 0) {
			data[0].parentId = '';
			data[0].type = 2;
		}
		if (virtualLink) {
			console.log('virtualLink');
		}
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
			renderTree(newChartData, 'left', true, treeD.id);
		}
	};
	return (
		<>
			<Checkbox
				checkedIcon={<CheckedIcon />}
				icon={<BorderCheckboxIcon />}
				checked={virtualLink}
				onChange={(e) => {
					const { checked } = e?.target;
					setVirtualLink(checked || false);
				}}
			/>
			<div style={styles.orgChart} ref={d3Container}></div>
		</>
	);
};

export default OrganizationalChart;
