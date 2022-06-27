/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import Select from 'react-select';
import {
	Button,
	FormControl,
	Drawer,
	IconButton,
	Typography,
	TextField,
	InputLabel,
	Collapse,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../../Common/GlobalSearch';
import { RightArrowIcon } from '../../../config/svg/ArrowSvg';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';
import Tree from '../../ChartD3/Tree';
import { useTranslation } from 'react-i18next';

const customStyles = {
	option: (provided, state) => ({
		...provided,
		borderBottom: '1px solid rgba(161, 171, 185, 0.2)',
		padding: 10,
	}),
	control: () => ({
		// none of react-select's styles are passed to <Control />
		display: 'flex',
		flex: 1,
		width: '100%',
		borderTop: 'none',
		borderLeft: 'none',
		borderRight: 'none',
		borderBottom: '1px solid rgba(161, 171, 185, 0.2)',
	}),
	menu: () => ({
		margin: 0,
		background: '#FFFFFF',
		borderRadius: '6px',
		boxShadow: '0px 4px 12px rgba(174, 174, 174, 0.2)',
	}),
	singleValue: (provided, state) => {
		const opacity = state.isDisabled ? 0.5 : 1;
		const transition = 'opacity 300ms';

		return { ...provided, opacity, transition };
	},
	indicatorSeparator: () => ({
		display: 'none',
	}),
};
export default function CreateChild(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { t } = useTranslation();
	const {
		currentItem,
		closeSlider,
		header,
		addChild,
		createType,
		getOrganization,
		changeUsersOrganization,
		open,
	} = props;
	const defaultValue = {
		childOrganisationId: 0,
		parentOrganisationId: currentItem && currentItem.organisationId,
		organisationName: currentItem && currentItem.organisationName,
		childOrganisationName: '',
		description: '',
		organisationHead: currentItem && currentItem.organisationHead,
		leaderId: 0,
		logoImage: '',
		logoName: '',
		employeeList: [],
		employeeCodes: [],
		headParentId: 0,
	};
	const [loader, setLoader] = useState(false);
	const [orgData, setOrgData] = useState(defaultValue);
	const [formError, setFormError] = useState({});
	const [modalOpen, setModalOpen] = useState(false);
	const [userList, setUserList] = useState([]);
	const [allUserList, setAllUserList] = useState([]);
	const [updateData, setUpdateData] = useState(defaultValue);
	const [isUpdate, setIsUpdate] = useState(false);

	const [leaderId, setLeaderId] = useState(0);
	const [modalProps, setModalProps] = useState({
		open: false,
		data: null,
		message: '',
	});
	const [updateValue, setUpdateValue] = useState(false);

	useEffect(() => {
		fetchUsers();
	}, []);

	useEffect(() => {
		if (createType === 'editChild') {
			setLoader(true);
			const data = `organisationId=${currentItem.organisationId}`;
			getOrganization(data)
				.then((response) => {
					setLoader(false);
					if (response && response.data && response.data.entity) {
						const resp = response.data.entity;
						setUpdateData(response.data.entity);
						const updatedList = resp.employeeList
							? resp.employeeList.map((item) => {
									return { label: `${item.firstName} ${item.lastName}`, value: item.employeeId };
							  })
							: [];
						setOrgData({
							childOrganisationId: resp.organisationId,
							parentOrganisationId: resp.parentOrganisationId,
							organisationName: resp.parentName,
							childOrganisationName: resp.organisationName,
							description: resp.description ? resp.description : '',
							leaderId: resp.organisationLeader,
							organisationHead: resp.leaderName,
							logoImage: '',
							employeeList: updatedList,
							headParentId: resp.headParentId,
						});
						setLeaderId(resp.organisationLeader);
						const userIds = [...updatedList].map((ids) => ids.value);
						setAllUserList([...userIds]);
					}
				})
				.catch((err) => {
					setLoader(false);
					enqueueSnackbar(t('fetchOrganizationFail'), {
						variant: 'error',
						autoHideDuration: 5000,
						TransitionComponent: Collapse,
					});
				});
		}
		return () => {
			setOrgData({});
		};
	}, [createType]);

	const fetchUsers = () => {
		const data = `pageIndex=0&pageSize=999`;
		props
			.getAllUsersList(data)
			.then((response) => {
				if (
					response &&
					response.data &&
					response.data.entity &&
					response.data.entity.records &&
					response.data.entity.records.length > 0
				) {
					const { records } = response.data.entity;
					const activeUser = records.filter((user) => user.isActive);
					const updatedList = activeUser.map((item) => {
						return { label: `${item.firstName} ${item.lastName}`, value: item.employeeId };
					});
					setUserList(updatedList);
				}
			})
			.catch((err) => {});
	};

	const handleCloseModal1 = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			setIsUpdate(true);
			setOrgData({ ...orgData, leaderId: modalProps.data[0].employeeId });
			setLeaderId(modalProps.data[0].employeeId ? parseInt(modalProps.data[0].employeeId) : 0);
		} else {
			setIsUpdate(true);
			setOrgData({ ...orgData, leaderId: leaderId });
			setUpdateValue(true);
		}
		setModalProps({
			...modalProps,
			open: false,
		});
	};

	const submitRequest = async (e, type) => {
		if (validRequest()) {
			try {
				setLoader(true);
				const requestData = {
					parentOrganisationId: orgData.parentOrganisationId,
					childOrganisationName: orgData.childOrganisationName,
					description: orgData.description,
					leaderId: orgData.leaderId,
					logoImage: '',
					employeeList:
						orgData.employeeList && orgData.employeeList.length > 0
							? orgData.employeeList.map((item) => item.value)
							: [],
				};

				if (createType === 'editChild') {
					requestData.childOrganisationId = currentItem.organisationId;
					try {
						const removeList = allUserList.filter((el) => !requestData.employeeList.includes(el));
						if (removeList && removeList.length > 0) {
							const dataToSave = {
								newOrganisationId: orgData.headParentId,
								employeeIds: [...removeList],
							};
							await changeUsersOrganization(dataToSave);
						}
					} catch (err) {}
				}
				const resp = await addChild(requestData, createType);
				if (type === 1) {
					setOrgData(defaultValue);
				} else if (type === 2) {
					setOrgData(defaultValue);
					closeSlider();
				}
				if (resp.status === 200 || resp.status === 204) {
					Tree.updateData(props);
					setLoader(false);
					if (resp.data && resp.data.status === 400) {
						const responseAPI = resp.data.messageList;
						const keys = Object.keys(responseAPI);
						const messages = keys.map((item) => responseAPI[item]);
						enqueueSnackbar(`${messages} `, {
							variant: 'error',
							autoHideDuration: 5000,
							TransitionComponent: Collapse,
						});
					} else {
						enqueueSnackbar(createType === 'editChild' ? t('childUpdatedSuccess') : t('childAddedSuccess'), {
							variant: 'success',
							autoHideDuration: 5000,
							TransitionComponent: Collapse,
						});
					}
				} else {
					setLoader(false);
					enqueueSnackbar(t('saveChildFail'), {
						variant: 'error',
						autoHideDuration: 5000,
						TransitionComponent: Collapse,
					});
				}
			} catch (err) {
				setLoader(false);
				enqueueSnackbar(t('saveChildFail'), {
					variant: 'error',
					autoHideDuration: 5000,
					TransitionComponent: Collapse,
				});
			}
		} else {
			setLoader(false);
		}
	};

	const validRequest = () => {
		setFormError({});
		if (orgData) {
			if (!orgData.childOrganisationName) {
				setFormError({
					childOrganisationName: true,
				});
				return false;
			}
		}
		return true;
	};

	const handleChange = (e, name) => {
		const { target } = e;
		setOrgData({ ...orgData, [name]: target.value });
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			if (leaderId !== 0 && leaderId !== parseInt(selected[0].employeeId)) {
				setModalProps({
					open: true,
					message: t('changeOrgLeader', {
						teamName: orgData.childOrganisationName,
					}),
					data: selected,
				});
			} else {
				setIsUpdate(true);
				setOrgData({ ...orgData, leaderId: selected[0].employeeId });
			}
		} else {
			setIsUpdate(true);
			setOrgData({
				...orgData,
				leaderId: 0,
			});
		}
	};

	const handleDrawerConfirmation = () => {
		if (JSON.stringify(orgData) !== JSON.stringify(defaultValue) && !checkForUpdate()) {
			setModalOpen(true);
		} else {
			closeSlider();
		}
	};

	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			closeSlider();
		}
		setModalOpen(false);
	};

	const onChange = (selectedOptions) => {
		setIsUpdate(true);
		setOrgData({ ...orgData, employeeList: selectedOptions });
	};

	const checkForUpdate = () => {
		const { organisationName, description, organisationLeader, employeeList } = updateData;
		if (
			organisationName !== orgData.childOrganisationName ||
			description !== orgData.description ||
			organisationLeader !== orgData.leaderId ||
			(employeeList && employeeList.length !== (orgData.employeeList && orgData.employeeList.length)) ||
			isUpdate
		) {
			return false;
		}

		return true;
	};

	return (
		<Fragment>
			<Drawer
				className='okr-drawer'
				anchor='right'
				open={open}
				onEscapeKeyDown={handleDrawerConfirmation}
				onBackdropClick={handleDrawerConfirmation}
			>
				<IconButton className='drawer-close-btn' id='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h3'>{header}</Typography>
					</div>
					{loader && <LinearLoader />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<TextField
										className='add-child-name'
										id='add-child-name'
										label={t('nameLabel')}
										placeholder={t('namePlaceholder')}
										fullWidth
										disabled
										InputLabelProps={{
											shrink: true,
										}}
										value={orgData.organisationName}
										onChange={(e) => handleChange(e, 'organisationName')}
									/>
									<TextField
										required
										className='child-name'
										id='child-name'
										label={t('childNameLabel')}
										placeholder={t('childNamePlaceholder')}
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										value={orgData.childOrganisationName}
										error={formError.childOrganisationName}
										helperText={formError.childOrganisationName && t('childNameRequired')}
										onChange={(e) => handleChange(e, 'childOrganisationName')}
									/>
									<TextField
										className='child-desc'
										id='child-desc'
										label={t('descriptionLabel')}
										placeholder=''
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										value={orgData.description}
										onChange={(e) => handleChange(e, 'description')}
									/>
									<FormControl className='rbt-input-single-icon' variant='outlined' style={{ width: '100%' }}>
										<InputLabel shrink htmlFor='obj-cycle'>
											Leader
										</InputLabel>
										<GlobalSearch
											onSelectedUser={onSelectedUser}
											{...props}
											module='organization'
											defaultValue={createType === 'editChild' ? orgData.leaderId : ''}
											updateValue={updateValue}
											setUpdateValue={setUpdateValue}
											customId={'org-src'}
										/>
									</FormControl>
									<div className='users-fields'>
										<FormControl variant='outlined' style={{ width: '100%' }}>
											<InputLabel id='add-user-label'>{t('addUsers')}</InputLabel>
											<Select
												isMulti
												closeMenuOnSelect={false}
												options={userList}
												value={orgData.employeeList}
												placeholder={t('selectFromList')}
												onChange={onChange}
												styles={customStyles}
											/>
										</FormControl>
									</div>
									{createType === 'editChild' ? (
										<div class='okr-form-action'>
											<Button className='button-blue-border' color='primary' onClick={handleDrawerConfirmation}>
												{t('cancelBtn')}
											</Button>
											<Button
												disabled={checkForUpdate()}
												className='submitBtn btn-primary'
												color='primary'
												onClick={(e) => submitRequest(e, 2)}
											>
												{t('saveAndExitBtn')}
											</Button>
										</div>
									) : (
										<div class='okr-form-action'>
											<Button className='button-blue-border' color='primary' onClick={(e) => submitRequest(e, 2)}>
												{t('saveAndExitBtn')}
											</Button>
											<Button className='submitBtn btn-primary' color='primary' onClick={(e) => submitRequest(e, 1)}>
												{t('saveAndAddBtn')}
											</Button>
										</div>
									)}
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>

			{modalOpen && (
				<AlertDialog
					module='organization'
					message={t('unSavedItemAlert')}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
			{modalProps && modalProps.open && (
				<AlertDialog
					module='organization'
					message={modalProps.message}
					handleCloseModal={handleCloseModal1}
					modalOpen={modalProps.open}
				/>
			)}
		</Fragment>
	);
}
