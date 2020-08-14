/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useEffect, useState } from 'react';
import { useSnackbar } from 'notistack';
import OrganizationChart from './OrganizationChart';
import { toTree } from '../../../config/utils';
import AlertDialog from '../../Common/Dialog';
import OrgHeader from './OrgHeader';

export default function OrganizationList(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { getOrgList, history, fetchOrgCompleted, fetchOrgFailed, setDrawerProps, callApi } = props;
	const [orgData, setOrgData] = useState([]);
	const [modalProps, setModalProps] = useState({ open: false, message: '' });

	const handleDeleteOrganization = (e, organisation) => {
		e.preventDefault();
		e.stopPropagation();

		let isCancel = false;
		let message = '';
		if (organisation.children && organisation.children.length > 0) {
			isCancel = true;
			message = 'You have child organization, you can not delete this organization. First Delete the child.';
		} else if (organisation.parentId !== 0 && organisation.employeeCount > 0) {
			message = 'If you will delete this Organization, All the users will be moved to parent organization';
		} else if (organisation.parentId === 0 && organisation.employeeCount > 0) {
			isCancel = true;
			message =
				'Go and change the organization of all the user aligned to this organization first otherwise all the user aligned to organization will be deleted on the deletion of this organization.';
		} else {
			message = `Are you sure you want to delete this organization? This action can not be undone!`;
		}

		setModalProps({
			open: true,
			message: message,
			organisation,
			isCancel,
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

	const filterSearchValue = (text) => {
		if (text === '') {
			fetchOrganization();
		} else {
			const filterData = orgData.filter((item) => item.organisationName.toLowerCase().includes(text.toLowerCase()));
			setOrgData(filterData);
		}
	};

	const handleCloseModal = async (e, type) => {
		if (type === 1 && !modalProps.isCancel) {
			try {
				const { organisation } = modalProps;
				const data = `organisationId=${organisation.organisationId}`;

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
			{orgData && orgData.length > 0 && (
				<OrgHeader
					{...props}
					drawerProps={props.drawerProps}
					openDrawer={props.openDrawer}
					filterSearchValue={filterSearchValue}
				/>
			)}
			<OrganizationChart
				handleDeleteOrganization={handleDeleteOrganization}
				dataSource={orgData}
				closeSlider={props.closeDrawer}
				openDrawer={props.openDrawer}
			/>
			{modalProps.open && (
				<AlertDialog
					module='organization'
					message={modalProps.message}
					handleCloseModal={handleCloseModal}
					modalOpen={modalProps.open}
					isCancel={modalProps.isCancel}
				/>
			)}{' '}
		</Fragment>
	);
}
