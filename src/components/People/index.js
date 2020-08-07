/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, Fragment, useRef, useState } from 'react';
import { Typography } from '@material-ui/core';
import { getLocalStorageItem } from '../../services/StorageService';
import MainHead from './MainHead';
import PeopleView from './PeopleView';
import Chart from '../Chart/People';
import '../../styles/people.scss';

export default function People(props) {
	const { getPeopleViewList, peopleViewStatus, peopleViewResult } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [createData, setCreateData] = useState([]);
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const orgchart = useRef();
	const ref = React.createRef();

	useEffect(() => {
		//
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}`;
		getPeopleViewList(data);
	}, []);

	useEffect(() => {
		if (peopleViewResult && peopleViewResult.employeeId) {
			const firstLevel = peopleViewResult.peopleAlignmentResponse.filter((item) => item.alignLevel === 1);
			const firstLevelChild = firstLevel.map((item) => {
				const child = peopleViewResult.peopleAlignmentResponse.filter(
					(emp) => emp.alignFromId === item.employeeId && emp.alignLevel === item.alignLevel
				);
				if (child && child.find((ele) => ele.alignFromId === item.employeeId)) {
					item.children = child;
				} else {
					item.children = [];
				}

				return item;
			});
			const currentUser = {
				parent: peopleViewResult.peopleAlignmentResponse.filter((item) => item.alignLevel === 0),
				...peopleViewResult,
				currentUser: true,
				children: firstLevelChild,
			};
			setCreateData({ ...currentUser });
		}
	}, [peopleViewResult]);

	return (
		<Fragment>
			<MainHead peopleViewResult={peopleViewResult} chartRef={ref} />
			<div className='people-wrapper'>
				<div className='people-map-area' ref={ref}>
					<div className='people-top-text'>
						<Typography>
							The people you are contributing to and all the people who are contributing to your Objectives
						</Typography>
					</div>
					{peopleViewStatus === 'success' && peopleViewResult && peopleViewResult.employeeId && (
						<div className='people-map'>
							<Chart
								ref={orgchart}
								datasource={createData}
								multipleSelect={false}
								NodeTemplate={PeopleView}
								isChildrenCollapsed={false}
								pan={true}
								zoom={true}
								{...props}
							/>
						</div>
					)}
				</div>
			</div>
		</Fragment>
	);
}
