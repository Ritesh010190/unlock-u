/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import { Typography,  List, ListItem } from '@material-ui/core';
import { getQuarterStartEnd } from '../../../config/utils';
import { getLocalStorageItem } from '../../../services/StorageService';
import '../../../styles/mygoal.scss';
import MyOrgHead from './MyOrgHead';
import { ReactComponent as OrganizationImage } from '../../../images/my-org-bg.svg';
import AlertDialog from '../../Common/Dialog';
import _ from 'lodash';
import { useSnackbar } from 'notistack';

export default function Organization(props) {
	const { enqueueSnackbar } = useSnackbar();
	const {
		getOrgList,
		addOrg,
	} = props;
	const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
	const currentUser = getLocalStorageItem('currentUser') ? JSON.parse(getLocalStorageItem('currentUser')) : null;

	let { currentYear } = getQuarterStartEnd();
	const selectedYear = getLocalStorageItem('year') || currentYear;

	const [modalProps, setModalProps] = useState({ open: false, message: '' });
	const handleCloseModal = async (e, type) => {
		setModalProps({ open: false, message: '' });
	};

	useEffect(() => {
		fetchOrg();
	}, [props.history.location]);

	useEffect(() => {
		if (props.listOrgSuccess) {
			if (props.listOrgResult) {
				console.log('props.listOrgResult', props.listOrgResult);
			}
		}
	}, [props.listOrgSuccess]);

	const fetchOrg = () => {
		props.getOrgList('');
	}

	return (
		<Fragment>
			<MyOrgHead
				{...props}
			/>

			{props.listOrgResult && props.listOrgResult.length > 0  ? (
				props.listOrgResult.map((org) => (
					<div className='okr-listing-head'>
						<List component='ul'>
							<ListItem className='okr-col1'>
								<Typography>{org.organisationName}</Typography>
								<Typography>{org.organisationHead}</Typography>
								<Typography>{org.usersCount}</Typography>
							</ListItem>
						</List>
					</div>
				))
			) : props.listOrgSuccess ? (
				<div className='welcome-content'>
					<div align='center'>
						<OrganizationImage />
						<Typography variant='h2'>No Organization</Typography>
					</div>
				</div>
			) : (
				<Typography></Typography>
			)}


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
