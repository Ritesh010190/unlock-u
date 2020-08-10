/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import OrganizationChart from './OrganizationChart';
import { toTree } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';

export default function OrganizationList(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { getOrgList, history, fetchOrgCompleted, fetchOrgFailed, setDrawerProps, callApi } = props;
	const [orgData, setOrgData] = useState([]);
	const [modalProps, setModalProps] = useState({ open: false, message: '' });

	const handleDeleteOrganization = (e, organisationId) => {
		e.preventDefault();
		e.stopPropagation();
		setModalProps({
			open: true,
			message: `Are you sure you want to this organization?`,
			organisationId,
		});
	};

	useEffect(() => {
		fetchOrganization();
	}, [history.location]);

	useEffect(() => {
		if (callApi) {
			fetchOrganization();
			setDrawerProps({ createType: '', header: '' });
		}
	}, [callApi]);

	const handleCloseModal = async (e, type) => {
		if (type === 1) {
			try {
				const data = `organisationId=${modalProps.organisationId}`;

				setModalProps({ open: false, message: '' });
				const response = await props.deleteOrganization(data);
				if (response.data.status === 200) {
					fetchOrganization();
					enqueueSnackbar(`Organization deleted successfully`, { variant: 'success', autoHideDuration: 5000 });
				} else {
					enqueueSnackbar(`Problem while deleting Organization`, { variant: 'error', autoHideDuration: 5000 });
				}
			} catch (e) {
				enqueueSnackbar(`Some error ocurred`, { variant: 'error', autoHideDuration: 5000 });
			}
		}
		setModalProps({ open: false, message: '' });
	};

	const fetchOrganization = () => {
		getOrgList()
			.then((response) => {
				if (response.status === 200) {
					if (response.data && response.data.entityList) {
						fetchOrgCompleted(response.data.entityList);
						const data = [...response.data.entityList];
						const result = toTree(data);
						setOrgData(result);
					} else {
						fetchOrgFailed('error');
					}
				} else {
				}
			})
			.catch((error) => {
				fetchOrgFailed(error);
			});
	};

	return (
		<Fragment>
			<OrganizationChart
				handleDeleteOrganization={handleDeleteOrganization}
				dataSource={orgData}
				closeSlider={props.closeDrawer}
				openDrawer={props.openDrawer}
			/>
			;
			{modalProps.open && (
				<AlertDialog
					module='myGoal'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
				/>
			)}{' '}
		</Fragment>
	);
}
