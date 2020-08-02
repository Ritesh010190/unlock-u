/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, Fragment, useRef, useState } from 'react';
import { Typography } from '@material-ui/core';
import { getLocalStorageItem } from '../../services/StorageService';
import MainHead from './MainHead';
import PeopleView from './PeopleView';
import Chart from '../Chart/People';

export default function People(props) {
	console.log(props);
	const { getPeopleViewList, peopleViewStatus, peopleViewResult } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const [createData, setCreateData] = useState([]);
	const cycleId = getLocalStorageItem('cycleId') || 0;
	const orgchart = useRef();

	useEffect(() => {
		// ${userDetail.employeeCode}
		const data = `empId=14328&cycle=${cycleId}`;
		getPeopleViewList(data);
	}, []);

	useEffect(() => {
		if (peopleViewResult && peopleViewResult.length > 0) {
			const firstLevel = [...peopleViewResult].filter((item) => item.alignLevel === 1);
			const firstLevelChild = firstLevel.map((item) => {
				const child = [...peopleViewResult].filter((emp) => emp.alignFromId === item.employeeId);
				if (child && child.find((ele) => ele.alignFromId === item.employeeId)) {
					item.children = child;
				} else {
					item.children = [];
				}

				return item;
			});
			const currentUser = {
				parent: [...peopleViewResult].filter((item) => item.alignLevel === 0),
				alignFromId: 10773,
				alignLevel: -1,
				alignToId: 10773,
				department: 'Department',
				designation: 'Designation',
				employeeId: userDetail.employeeId,
				firstName: userDetail.firstName,
				imagePath: userDetail.imagePath,
				keyResultCount: 1,
				lastName: userDetail.lastName,
				objectiveCount: 1,
				currentUser: true,
				children: firstLevelChild,
			};
			setCreateData({ ...currentUser });
		}
	}, [peopleViewResult]);

	return (
		<Fragment>
			<div className='top-heading-area'>
				<MainHead />
				<div className='main-content'>
					<Typography className='objective-info'>
						The people you are contributing to and all the people who are contributing to your Objectives
					</Typography>
				</div>
				{peopleViewStatus === 'success' && peopleViewResult && peopleViewResult.length > 0 && (
					<div>
						<Chart
							ref={orgchart}
							datasource={createData}
							multipleSelect={false}
							NodeTemplate={PeopleView}
							isChildrenCollapsed={false}
							pan={true}
							zoom={true}
						/>
					</div>
				)}
			</div>
		</Fragment>
	);
}
