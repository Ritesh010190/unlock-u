/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, Fragment } from 'react';
import { Typography } from '@material-ui/core';
import { getLocalStorageItem } from '../../services/StorageService';

export default function People(props) {
	console.log(props);
	const { getPeopleViewList, peopleViewStatus, peopleViewResult } = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const cycleId = getLocalStorageItem('cycleId') || 0;

	useEffect(() => {
		const data = `empId=${userDetail.employeeId}&cycle=${cycleId}`;
		getPeopleViewList(data);
	}, []);

	const PeopleView = () => {
		return <div>Hii</div>;
	};

	return (
		<Fragment>
			<div className='top-heading-area'>
				<Typography variant='h2'>People</Typography>
			</div>
			{peopleViewStatus === 'success' && peopleViewResult && peopleViewResult.length > 0 && <PeopleView />}
		</Fragment>
	);
}
