/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography,  List, ListItem, ListItemText, Collapse, Tooltip } from '@material-ui/core';
import { getQuarterStartEnd, getMonthDate } from '../../config/utils';
import { getLocalStorageItem, removeLocalStorageItem } from '../../services/StorageService';
import '../../styles/mygoal.scss';
import MyOrgHead from './MyOrgHead';
import { SortIcon } from '../../config/svg/MyGoalSvg';
import AlertDialog from '../Common/Dialog';
import _ from 'lodash';
import NoDataFound from '../Common/NoDataFound';

export default function Organization(props) {

	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;

	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	return (
		<Fragment>
			<MyOrgHead
				{...props}
			/>
			
		
			<div className='okr-listing-head'>
				<List component='ul'>
					<ListItem className='okr-col1'>
						<Typography>Objective(s)</Typography>
					</ListItem>
					<ListItem className='okr-col2'>
						<Typography>
							Contributor(s)
							<SortIcon />
						</Typography>
					</ListItem>
					<ListItem className='okr-col3'>
						<Typography>
							Due date
							<SortIcon />
						</Typography>
					</ListItem>
					<ListItem className='okr-col4'>
						<Typography>
							Progress
							<SortIcon />
						</Typography>
					</ListItem>
				</List>
			</div>
			
			
			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
