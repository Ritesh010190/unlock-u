/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, Fragment } from 'react';
import { Typography } from '@material-ui/core';
import { getLocalStorageItem } from '../../services/StorageService';
import MainHead from './MainHead';
import PeopleView from './PeopleView';

export default function People(props) {
	console.log(props);
	const { getPeopleViewList, peopleViewStatus, peopleViewResult } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}`;
		getPeopleViewList(data);
	}, []);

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
					<PeopleView {...props} data={peopleViewResult} />
				)}
			</div>
		</Fragment>
	);
}
