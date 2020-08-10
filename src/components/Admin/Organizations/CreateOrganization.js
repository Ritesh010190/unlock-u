/* eslint-disable react-hooks/exhaustive-deps */
import React, { Fragment, useState, useEffect } from 'react';
import {
	Button,
	FormControl,
	Drawer,
	IconButton,
	Typography,
	TextField,
	InputLabel,
	FormControlLabel,
	Checkbox,
	Radio,
	RadioGroup,
	FormLabel,
	List,
	ListItem
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../../Common/GlobalSearch';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import LinearLoader from '../../Common/Loader';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';
import { CancelIcon } from '../../../config/svg/MyGoalSvg';

export default function CreateOrganization(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { createType, currentItem, closeSlider, header, getOrganization, uploadLogo, updateOrganization } = props;
	const defaultValue = {
		organisationName: '',
		organisationLeader: '',
		imagePath: '',
		cycleStartDate: new Date(),
		cycleDuration: 0,
		isPrivate: false,
		parentName: '',
		cycleDurationId: 0,
		leaderId: 0,
		leaderName: '',
	};
	const [loader, setLoader] = useState(false);
	const [orgData, setOrgData] = useState(defaultValue);
	const [formError, setFormError] = useState({});

	useEffect(() => {
		if (createType === 'editOrg') {
			const data = `organisationId=${currentItem.organisationId}`;
			getOrganization(data)
				.then((response) => {
					if (response && response.data && response.data.entity) {
						const {
							organisationName,
							organisationLeader,
							organisationLogo,
							cycleStartDate,
							cycleDurationId,
							isPrivate,
							leaderName,
						} = response.data.entity;
						setOrgData({
							organisationName,
							organisationLeader,
							imagePath: organisationLogo,
							cycleStartDate: new Date(cycleStartDate),
							cycleDuration: cycleDurationId,
							isPrivate,
							leaderName,
						});
					}
				})
				.catch((error) => console.log(error));
		}
		return () => {
			setOrgData({});
		};
	}, [createType]);

	const submitRequest = async (e, type) => {
		if (validRequest()) {
			try {
				setLoader(true);
				const logoDetails = await uploadLogoHandler();
				let data = orgData;
				data.cycleDuration = parseInt(data.cycleDuration);
				data.imagePath = logoDetails;
				let resp = '';
				if (createType === 'addOrg') {
					resp = await props.addOrg(data);
				} else if (createType === 'addParent') {
					data.organisationId = currentItem.organisationId;
					data.parentName = data.organisationName;
					data.leaderId = data.organisationLeader ? parseInt(data.organisationLeader) : 0;
					resp = await props.addParent(data);
				} else if (createType === 'editOrg') {
					data.organisationId = currentItem.organisationId;
					resp = await updateOrganization(data);
				}

				if (type === 1) {
					setOrgData(defaultValue);
				} else if (type === 2) {
					setOrgData(defaultValue);
					closeSlider();
				}

				if (resp.status === 200) {
					setLoader(false);
					let message = 'Organization added successfully';
					if (resp.data.status === 400) {
						const responseAPI = resp.data.messageList;
						const keys = Object.keys(responseAPI);
						const messages = keys.map((item) => responseAPI[item]);
						enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
					} else {
						if (createType === 'addOrg') {
							enqueueSnackbar(`${message} `, { variant: 'success', autoHideDuration: 5000 });
						} else if (createType === 'addParent') {
							message = 'Parent added successfully';
							enqueueSnackbar(`${message} `, { variant: 'success', autoHideDuration: 5000 });
						} else if (createType === 'editOrg') {
							message = 'Organization updated successfully';
							enqueueSnackbar(`${message} `, { variant: 'success', autoHideDuration: 5000 });
						}
					}
				} else {
					setLoader(false);
					enqueueSnackbar('Error ocurred while adding organization ', { variant: 'error', autoHideDuration: 5000 });
				}
			} catch (e) {
				setLoader(false);

				enqueueSnackbar('Error ocurred while adding organization ', { variant: 'error', autoHideDuration: 5000 });
			}
		} else {
			setLoader(false);
			enqueueSnackbar('Please fill mandatory details ', { variant: 'error', autoHideDuration: 5000 });
		}
	};

	const validRequest = () => {
		setFormError({});
		if (orgData) {
			if (!orgData.organisationName) {
				setFormError({
					organisationName: true,
				});
				return false;
			}
			if (!orgData.imagePath) {
				setFormError({
					imagePath: true,
				});
				return false;
			}
			if (!orgData.cycleStartDate) {
				setFormError({
					cycleStartDate: true,
				});
				return false;
			}
			if (!orgData.cycleDuration) {
				setFormError({
					cycleDuration: true,
				});
				return false;
			}
		}
		return true;
	};

	const handleChange = (e, name) => {
		const { target } = e;
		if (name === 'isPrivate') {
			setOrgData({ ...orgData, isPrivate: target.checked });
		} else {
			setOrgData({ ...orgData, [name]: target.value });
		}
	};
	const handleDateChange = (date) => {
		setOrgData({ ...orgData, cycleStartDate: date });
	};

	const uploadLogoHandler = async () => {
		if (orgData.imagePath) {
			const formData = new FormData();
			formData.append('file', orgData.imagePath);
			const response = await uploadLogo(formData);
			if (Boolean(response) && response.data && response.data.entity) {
				setOrgData({ ...orgData, imagePath: response.data.entity });
				return response.data.entity;
			}
		}
	};

	const handleFileChange = async (e) => {
		const file = e.target.files;
		setOrgData({ ...orgData, imagePath: file[0] });
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setOrgData({ ...orgData, organisationLeader: selected[0].employeeCode });
		}
	};

	return (
		<Fragment>
			<Drawer className='okr-drawer' anchor='right' open={true}>
				<IconButton className='drawer-close-btn' onClick={props.closeSlider}>
					<RightArrowIcon />
				</IconButton>
				<div className='okr-drawer-area create-org-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{header}</Typography>
					</div>
					{loader && <LinearLoader />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<TextField
										className='org-name'
										id='org-name'
										label='Organization Name'
										placeholder='Type Organization Name...'
										fullWidth
										InputLabelProps={{
											shrink: true,
										}}
										error={formError.organisationName}
										helperText={formError.organisationName && `Please enter Organization Name.`}
										value={orgData.organisationName}
										onChange={(e) => handleChange(e, 'organisationName')}
									/>
									<FormControl variant='outlined' style={{ width: '100%' }}>
										<InputLabel shrink htmlFor='obj-cycle'>
											Leader
											</InputLabel>
										<GlobalSearch
											onSelectedUser={onSelectedUser}
											{...props}
											module='feedback'
											defaultValue={createType === 'editOrg' ? orgData.organisationLeader : ''}
										/>
									</FormControl>
									<FormControl className="upload-wrapper" variant='outlined' style={{ width: '100%' }}>
										<FormLabel>Upload Logo</FormLabel>
										<div className="upload-logo">
											<button class="file-btn">Choose Files</button>
											<input type='file' onChange={handleFileChange} />
											<List className="file-path-wrapper">
												<ListItem>
													<Typography variant="body2">IPL_logo_2020_06_24.jpg</Typography>
													<Button className='cancel-btn'><CancelIcon /></Button>
												</ListItem>
											</List>
										</div>
										<Typography variant="body2">Note: File size should below 1mb and .png/.jpg/.svg</Typography>
										{formError.imagePath && (
											<Typography color='error' variant='body2' style={{ color: 'red' }}>
												Please upload logo.
											</Typography>
										)}
									</FormControl>
									<div className='due-date'>
										<FormLabel>When does your cycle starts?</FormLabel>
										<MuiPickersUtilsProvider utils={DateFnsUtils}>
											<KeyboardDatePicker
												disableToolbar
												autoOk
												variant='inline'
												format='MMMM d, yyyy'
												id='start-date'
												label='Start Date'
												KeyboardButtonProps={{
													'aria-label': 'change date',
												}}
												value={orgData.cycleStartDate}
												onChange={(e) => handleDateChange(e, 'cycleStartDate')}
												inputProps={{ readOnly: true }}
											/>
										</MuiPickersUtilsProvider>
										{formError.cycleStartDate && (
											<Typography color='error' variant='body1' style={{ color: 'red' }}>
												Please enter Start Date.
											</Typography>
										)}
									</div>
									<FormControl variant='outlined' style={{ width: '100%' }}>
										<FormLabel>Cycle Duration</FormLabel>
										<RadioGroup
											row
											aria-label='cycleDuration'
											name='cycleDuration'
											value={`${orgData.cycleDuration}`}
											onChange={(e) => handleChange(e, 'cycleDuration')}
										>
											<FormControlLabel value={'1'} control={<Radio />} label='Quarterly' />
											<FormControlLabel value={'2'} control={<Radio />} label='Half Yearly' />
											<FormControlLabel value={'3'} control={<Radio />} label='Yearly' />
											<FormControlLabel value={'4'} control={<Radio />} label='3 Yearly' />
										</RadioGroup>
										{formError.cycleDuration && (
											<Typography color='error' variant='body1' style={{ color: 'red' }}>
												Please select Cycle Duration.
											</Typography>
										)}
									</FormControl>
									<FormControl variant='outlined' style={{ width: '100%' }}>
										<FormLabel>Objective Type</FormLabel>
										<FormControlLabel
											control={
												<Checkbox
													id='private'
													checked={orgData.isPrivate ? true : false}
													color='primary'
													onChange={(e) => handleChange(e, 'isPrivate')}
												/>
											}
											label='Private'
										/>
										<Typography variant='body2'>Select if you don't want this obj. to be visible to all.</Typography>
									</FormControl>
									<div class="okr-form-action">
										{createType !== 'editOrg' && (
											<Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 1)}>
												{'Save & Add Another'}
											</Button>
										)}
										<Button className='btn5' color='primary' onClick={(e) => submitRequest(e, 2)}>
											{'Save & Exit'}
										</Button>
										{createType === 'editOrg' && (
											<Button className='submitBtn btn1' color='primary' onClick={(e) => closeSlider()}>
												{'Cancel'}
											</Button>
										)}
									</div>
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>
		</Fragment >
	);
}
