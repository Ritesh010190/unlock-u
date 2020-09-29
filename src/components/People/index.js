/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, Fragment, useRef, useState } from 'react';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import MainHead from './MainHead';
import PeopleView from './PeopleView';
// import Chart from '../Chart/People';
import PeopleTree from '../ChartD3/PeopleTree';
import '../../styles/people.scss';
import { Typography } from '@material-ui/core';

export default function People(props) {
	const { getPeopleViewList, peopleViewStatus, peopleViewResult } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [createData, setCreateData] = useState({});
	const [isLoading, setIsLoading] = useState(true);
	const [translate, setTranslate] = useState({ x: 0, y: 0 });
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const treeRef = useRef();
	const ref = React.createRef();

	useEffect(() => {
		//
		removeLocalStorageItem('people_scale');
		if (cycleId !== 0) {
			const data = `empId=${userDetail.employeeId}&cycle=${cycleId}`;
			getPeopleViewList(data);
		}
		return () => {
			setCreateData({});
			removeLocalStorageItem('people_scale');
		};
	}, []);

	useEffect(() => {
		if (peopleViewResult && peopleViewResult.employeeId) {
			setIsLoading(false);
			const currentUser = drawRelationShip(peopleViewResult);
			setCreateData({ ...currentUser });
			const dimensions = treeRef?.current?.getBoundingClientRect();
			setTranslate({
				x: dimensions && dimensions.width ? dimensions.width / 2 - 150 : 500,
				y: -500,
			});
		}
	}, [peopleViewResult]);

	const drawRelationShip = (peopleResult) => {
		const peopleData = { ...peopleResult };
		const noParentLevel = peopleData.peopleAlignmentResponse.filter((item) => item.alignLevel !== 0);
		const result = [];
		noParentLevel.forEach((node) => {
			if (node.alignFromId === peopleResult.employeeId) return result.push(node);
			const parentIndex = noParentLevel.findIndex(
				(el) => el.employeeId === node.alignFromId && node.alignLevel === el.alignLevel + 1
			);
			if (noParentLevel[parentIndex] && !noParentLevel[parentIndex].children) {
				return (noParentLevel[parentIndex].children = [node]);
			}

			noParentLevel[parentIndex] && noParentLevel[parentIndex].children.push(node);
		});

		const currentUser = {
			...peopleData,
			currentUser: true,
			parent: peopleData.peopleAlignmentResponse.filter((item) => item.alignLevel === 0),
			children: [...result],
		};
		return currentUser;
	};
	console.log(createData);
	return (
		<Fragment>
			{!isLoading && (
				<Fragment>
					<MainHead peopleViewResult={peopleViewResult} chartRef={ref} />
					<div className='people-map-area' ref={ref}>
						{/* <div className='people-top-text'>
						<Typography>
							The people you are contributing to and all the people who are contributing to your Objectives
						</Typography>
					</div> */}
						{peopleViewStatus === 'success' && peopleViewResult && peopleViewResult.employeeId && (
							<div className='people-map'>
								{/* <Chart
									ref={orgchart}
									datasource={createData}
									multipleSelect={false}
									NodeTemplate={PeopleView}
									isChildrenCollapsed={false}
									pan={true}
									zoom={true}
									{...props}
								/> */}
								<PeopleTree
									useCollapseData={true}
									data={[{ id: 1, name: 'parent', children: [createData] }]}
									allowForeignObjects
									nodeLabelComponent={{
										render: <PeopleView className='edit-chart-wrapper' />,
									}}
									translate={translate}
									orientation={'vertical'}
									nodeSvgShape={{
										shape: 'none',
									}}
									nodeSize={{ x: 300, y: 300 }}
									separation={{ siblings: 1.1, nonSiblings: 1.1 }}
									styles={{
										links: {
											stroke: '#39A3FA',
											strokeWidth: 2,
										},
									}}
									transitionDuration={700}
									{...props}
								/>
							</div>
						)}
						<div className='scroll-drag-info'>
							<Typography variant='body2'>Scroll to zoom In/Out</Typography>
							<Typography variant='body2'>Drag to move view Left/Right</Typography>
						</div>
					</div>
				</Fragment>
			)}
		</Fragment>
	);
}
