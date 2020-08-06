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
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../../Common/GlobalSearch';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import LinearLoader from '../../Common/Loader';
import { MuiPickersUtilsProvider, KeyboardDatePicker } from '@material-ui/pickers';
import DateFnsUtils from '@date-io/date-fns';

export default function CreateOrganization(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { createType, currentItem, closeSlider, header, getOrganization } = props;
	const [loader, setLoader] = useState(false);
	const [orgData, setOrgData] = useState({
		organisationName: '',
		organisationLeader: '',
		imagePath: '',
		cycleStartDate: new Date(),
		cycleDuration: 0,
		isPrivate: true,
	});

	useEffect(() => {
		if (createType === 'editOrg') {
			console.log(currentItem);
		}
		return () => {
			setOrgData({});
		};
	}, [createType]);

	const submitRequest = async (e, type) => {
		// if (validRequest()) {
		// }
		console.log(orgData);
		try {
			setLoader(true);
			let data = orgData;

			data.cycleDuration = parseInt(data.cycleDuration);
			const message = '';
			let resp = '';
			if (createType === 'addOrg') {
				resp = props.addOrg(data);
			} else if (createType === 'addParent') {
				data.organisationId = 25;
				resp = props.addParent(data);
			}
			if (resp.status === 200) {
				setLoader(false);

				enqueueSnackbar('Organization added successfully', { variant: 'success', autoHideDuration: 5000 });
			} else {
				setLoader(false);

				enqueueSnackbar('Error ocurred while adding organization ', { variant: 'error', autoHideDuration: 5000 });
			}
		} catch (e) {
			setLoader(false);

			enqueueSnackbar('Error ocurred while adding organization ', { variant: 'error', autoHideDuration: 5000 });
		}
	};

	const validRequest = () => {};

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

	const toBase64 = (file) =>
		new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.readAsDataURL(file);
			reader.onload = () => resolve(reader.result);
			reader.onerror = (error) => reject(error);
		});

	const handleFileChange = async (e) => {
		const file = e.target.files;
		const base64 = await toBase64(file[0]);
		setOrgData({ ...orgData, imagePath: base64 });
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
				<div className='okr-drawer-area'>
					<div className='drawer-head'>
						<Typography variant='h4'>{header}</Typography>
					</div>
					{loader && <LinearLoader />}
					<div className='okr-drawer-content' id='custom-scroll'>
						<div className='okr-drawer-content-inner'>
							<div className='okr-drawer-form-area'>
								<form className='okr-form-fields' noValidate autoComplete='off'>
									<div className='objective-field'>
										<TextField
											className='objective-name'
											id='obj-name'
											label='Organization Name'
											placeholder='Type Organization Name...'
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
											value={orgData.organisationName}
											onChange={(e) => handleChange(e, 'organisationName')}
										/>
									</div>
									<div>
										<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
											<InputLabel shrink htmlFor='obj-cycle'>
												Leader
											</InputLabel>
											<GlobalSearch onSelectedUser={onSelectedUser} {...props} module='feedback' />
										</FormControl>
									</div>
									<div>
										<FormControl className='assign-contributor' variant='outlined' style={{ width: '100%' }}>
											<FormLabel>
												Upload Logo <input type='file' onChange={handleFileChange} />
											</FormLabel>
											<Typography>Note: File size should below 1 MB and .png/.jpg/.svg</Typography>
										</FormControl>
									</div>
									<div>
										<FormControl component='fieldset'>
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
										</FormControl>
									</div>
									<div>
										<FormControl component='fieldset'>
											<FormLabel>Cycle Duration</FormLabel>
											<RadioGroup
												row
												aria-label='cycleDuration'
												name='cycleDuration'
												value={orgData.cycleDuration}
												onChange={(e) => handleChange(e, 'cycleDuration')}
											>
												<FormControlLabel value={'1'} control={<Radio />} label='Quarterly' />
												<FormControlLabel value={'2'} control={<Radio />} label='Half Yearly' />
												<FormControlLabel value={'3'} control={<Radio />} label='Yearly' />
												<FormControlLabel value={'4'} control={<Radio />} label='3 Yearly' />
											</RadioGroup>
										</FormControl>
									</div>
									<div className=''>
										<FormControl component='fieldset'>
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
									</div>
									<Fragment>
										<Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 1)}>
											{'Save & Add Another'}
										</Button>
										<Button className='btn5' color='primary' onClick={(e) => submitRequest(e, 2)}>
											{'Save & Exit'}
										</Button>
									</Fragment>
								</form>
							</div>
						</div>
					</div>
				</div>
			</Drawer>
		</Fragment>
	);
}
