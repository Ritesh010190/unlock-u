import React, { Fragment, useState, useEffect } from 'react';
import Select, { components } from 'react-select';
import {
	Button,
	FormControl,
	Drawer,
	IconButton,
	Typography,
	TextField,
	InputLabel,
	Checkbox,
	Input,
	MenuItem,
	ListItemText,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../../Common/GlobalSearch';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import LinearLoader from '../../Common/Loader';
import AlertDialog from '../../Common/Dialog';

export default function CreateChild(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { currentItem, closeSlider, header, addChild, listUsersResult } = props;
	const defaultValue = {
		parentOrganisationId: currentItem.organisationId,
		organisationName: currentItem.organisationName,
		childOrganisationName: '',
		description: '',
		leaderId: 0,
		employeeList: [],
		employeeCodes: [],
	};
	const [loader, setLoader] = useState(false);
	const [orgData, setOrgData] = useState(defaultValue);
	const [formError, setFormError] = useState({});
	const [modalOpen, setModalOpen] = useState(false);
	const [userList, setUserList] = useState([]);

	useEffect(() => {
		fetchUsers();
	}, []);

	const fetchUsers = () => {
		const data = `pageIndex=0&pageSize=999`;
		props
			.getAllUsers(data)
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
			.catch((error) => {
				console.log(error);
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
							? orgData.employeeList.map((item) => item.employeeId)
							: [0],
				};
				const resp = await addChild(requestData);
				if (type === 1) {
					setOrgData(defaultValue);
				} else if (type === 2) {
					setOrgData(defaultValue);
					closeSlider();
				}
				if (resp.status === 200 || resp.status === 204) {
					setLoader(false);
					if (resp.data && resp.data.status === 400) {
						const responseAPI = resp.data.messageList;
						const keys = Object.keys(responseAPI);
						const messages = keys.map((item) => responseAPI[item]);
						enqueueSnackbar(`${messages} `, {
							variant: 'error',
							autoHideDuration: 5000,
						});
					} else {
						enqueueSnackbar('Child added successfully', {
							variant: 'success',
							autoHideDuration: 5000,
						});
					}
				} else {
					setLoader(false);
					enqueueSnackbar('Error ocurred while adding Child ', {
						variant: 'error',
						autoHideDuration: 5000,
					});
				}
			} catch (e) {
				setLoader(false);
				enqueueSnackbar('Error ocurred while adding Child ', {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		} else {
			setLoader(false);
			enqueueSnackbar('Please fill mandatory details ', {
				variant: 'error',
				autoHideDuration: 5000,
			});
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
			setOrgData({
				...orgData,
				leaderId: selected[0].employeeId ? parseInt(selected[0].employeeId) : 0,
			});
		}
	};

	const RenderUserList = (props) => {
		console.log(props, '------------------>');
		return (
			<components.MenuList {...props}>
				<components.Menu {...props}>
					<Checkbox />
					<ListItemText primary={props.children} />
				</components.Menu>
			</components.MenuList>
		);
	};

	const handleDrawerConfirmation = () => {
		if (JSON.stringify(orgData) !== JSON.stringify(defaultValue)) {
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

	const Option = (props) => {
		console.log(props);
		return (
			<div>
				{' '}
				<components.Option {...props}>
					{' '}
					<Checkbox type='checkbox' checked={props.isSelected} onChange={() => null} /> <label>{props.label}</label>{' '}
				</components.Option>{' '}
			</div>
		);
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
				<IconButton className='drawer-close-btn' onClick={handleDrawerConfirmation}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{header}</Typography>
					</div>
					{loader && <LinearLoader />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<TextField
										className='add-child-name'
										id='add-child-name'
										label='Name'
										placeholder='Type Name...'
										fullWidth
										disabled
										InputLabelProps={{
											shrink: true,
										}}
										value={orgData.organisationName}
										onChange={(e) => handleChange(e, 'organisationName')}
									/>
									<TextField
										className='child-name'
										id='child-name'
										label='Child Name'
										placeholder='Type Child Name...'
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										value={orgData.childOrganisationName}
										error={formError.childOrganisationName}
										helperText={formError.childOrganisationName && `Please enter Child Name.`}
										onChange={(e) => handleChange(e, 'childOrganisationName')}
									/>
									<TextField
										className='child-desc'
										id='child-desc'
										label='Description'
										placeholder=''
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										value={orgData.description}
										onChange={(e) => handleChange(e, 'description')}
									/>
									<FormControl variant='outlined' style={{ width: '100%' }}>
										<InputLabel shrink htmlFor='obj-cycle'>
											Leader
										</InputLabel>
										<GlobalSearch onSelectedUser={onSelectedUser} {...props} module='feedback' />
									</FormControl>
									<div className='users-fields'>
										<FormControl variant='outlined' style={{ width: '100%' }}>
											<InputLabel id='add-user-label'>Add User(s)</InputLabel>
											<Select
												isMulti
												closeMenuOnSelect={false}
												options={userList}
												components={{ Option }}
												placeholder={'Select from the list'}
											/>
										</FormControl>
									</div>
									<div className='okr-form-action'>
										<Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 1)}>
											{'Save & Add Another'}
										</Button>
										<Button className='btn5' color='primary' onClick={(e) => submitRequest(e, 2)}>
											{'Save & Exit'}
										</Button>
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>

			{modalOpen && (
				<AlertDialog
					module='organization'
					message={'You have unsaved items. Are you sure you want cancel it?'}
					handleCloseModal={handleCloseModal}
					modalOpen={modalOpen}
				/>
			)}
		</Fragment>
	);
}
