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
	Select,
	Input,
	MenuItem,
	ListItemText,
} from '@material-ui/core';
import { useSnackbar } from 'notistack';
import GlobalSearch from '../../Common/GlobalSearch';
import { RightArrowIcon } from '../../../config/svg/NotificationSvg';
import LinearLoader from '../../Common/Loader';

export default function CreateChild(props) {
	const { enqueueSnackbar } = useSnackbar();
	const { createType, currentItem, closeSlider, header, addChild } = props;
	const [loader, setLoader] = useState(false);
	const [orgData, setOrgData] = useState({
		parentOrganisationId: currentItem.organisationId,
		organisationName: currentItem.organisationName,
		childName: '',
		description: '',
		leaderId: 0,
	});

	const submitRequest = async (e, type) => {
		// if (validRequest()) {
		// }
		console.log(orgData);
		try {
			setLoader(true);
			let data = orgData;
			let resp = addChild(data);
			console.log(resp);
			if (resp.status === 200 || resp.status === 204) {
				setLoader(false);

				enqueueSnackbar('Child added successfully', { variant: 'success', autoHideDuration: 5000 });
			} else {
				setLoader(false);

				enqueueSnackbar('Error ocurred while adding Child ', { variant: 'error', autoHideDuration: 5000 });
			}
		} catch (e) {
			setLoader(false);
			enqueueSnackbar('Error ocurred while adding Child ', { variant: 'error', autoHideDuration: 5000 });
		}
	};

	// will work on it later
	const validRequest = () => {};

	const handleChange = (e, name) => {
		const { target } = e;
		setOrgData({ ...orgData, [name]: target.value });
	};

	const onSelectedUser = (selected) => {
		if (selected.length > 0) {
			setOrgData({ ...orgData, leaderId: selected[0].employeeId });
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
											label='Name'
											placeholder='Type Name...'
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
											value={orgData.organisationName}
											onChange={(e) => handleChange(e, 'organisationName')}
										/>
									</div>
									<div className='objective-field'>
										<TextField
											className='objective-name'
											id='obj-child'
											label='Child Name'
											placeholder='Type Child Name...'
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
											value={orgData.childName}
											onChange={(e) => handleChange(e, 'childName')}
										/>
									</div>
									<div className='objective-field'>
										<TextField
											className='objective-name'
											id='obj-desc'
											label='Description'
											placeholder=''
											fullWidth
											InputLabelProps={{
												shrink: true,
											}}
											value={orgData.description}
											onChange={(e) => handleChange(e, 'description')}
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
											<InputLabel id='demo-mutiple-checkbox-label'>Add User(s)</InputLabel>
											<Select
												labelId='demo-mutiple-checkbox-label'
												id='demo-mutiple-checkbox'
												multiple
												value={[]}
												onChange={handleChange}
												input={<Input />}
												placeholder={'Select from list'}
												renderValue={(selected) => selected.join(', ')}
											>
												<MenuItem key={''} value={''}>
													<Checkbox />
													<ListItemText primary={'Select'} />
												</MenuItem>
												))}
											</Select>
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
