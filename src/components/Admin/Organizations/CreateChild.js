import React, { Fragment, useState, useEffect } from 'react';
import {
	Button,
	FormControl,
	Drawer,
	IconButton,
	Typography,
	TextField,
	InputLabel,
	Checkbox,
	Select,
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

	useEffect(() => {
		fetchUsers();
	}, []);

	const fetchUsers = () => {
		props.getUsersList('');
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

	const renderUserList = () => {
		const { records } = listUsersResult;
		const activeUser = records ? records.filter((user) => user.isActive) : [];
		return (
			activeUser &&
			activeUser.length > 0 &&
			activeUser.map((item) => (
				<MenuItem key={item.employeeId} value={item}>
					<Checkbox checked={orgData.employeeList.indexOf(item) > -1} />
					<ListItemText primary={`${item.firstName} ${item.lastName}`} />
				</MenuItem>
			))
		);
	};

	const handleDrawerConfirmation = () => {
		if (JSON.stringify(orgData) !== JSON.stringify(defaultValue)) {
			setModalOpen(true);
		} else {
			closeSlider();
		}
	};

<<<<<<< HEAD
  return (
    <Fragment>
      <Drawer className="okr-drawer" anchor="right" open={true}>
        <IconButton className="drawer-close-btn" onClick={props.closeSlider}>
          <RightArrowIcon />
        </IconButton>
        <div className="okr-drawer-area">
          <div className="drawer-head">
            <Typography variant="h4">{header}</Typography>
          </div>
          {loader && <LinearLoader />}
          <div className="okr-drawer-content" id="custom-scroll">
            <div className="okr-drawer-content-inner">
              <div className="okr-drawer-form-area">
                <form className="okr-form-fields" noValidate autoComplete="off">
                  <TextField
                    className="objective-name"
                    id="obj-name"
                    label="Name"
                    placeholder="Type Name..."
                    fullWidth
                    disabled
                    InputLabelProps={{
                      shrink: true,
                    }}
                    value={orgData.organisationName}
                    onChange={(e) => handleChange(e, 'organisationName')}
                  />
                  <TextField
                    className="objective-name"
                    id="obj-child"
                    label="Child Name"
                    placeholder="Type Child Name..."
                    fullWidth
                    InputLabelProps={{
                      shrink: true,
                    }}
                    value={orgData.childOrganisationName}
                    error={formError.childOrganisationName}
                    helperText={
                      formError.childOrganisationName &&
                      `Please enter Child Name.`
                    }
                    onChange={(e) => handleChange(e, 'childOrganisationName')}
                  />
                  <TextField
                    className="objective-name"
                    id="obj-desc"
                    label="Description"
                    placeholder=""
                    fullWidth
                    InputLabelProps={{
                      shrink: true,
                    }}
                    value={orgData.description}
                    onChange={(e) => handleChange(e, 'description')}
                  />
                  <FormControl
                    className="assign-contributor"
                    variant="outlined"
                    style={{ width: '100%' }}
                  >
                    <InputLabel shrink htmlFor="obj-cycle">
                      Leader
                      </InputLabel>
                    <GlobalSearch
                      onSelectedUser={onSelectedUser}
                      {...props}
                      module="feedback"
                    />
                  </FormControl>
                  <FormControl
                    className="assign-contributor"
                    variant="outlined"
                    style={{ width: '100%' }}
                  >
                    <InputLabel id="demo-mutiple-checkbox-label">
                      Add User(s)
                      </InputLabel>
                    <Select
                      labelId="demo-mutiple-checkbox-label"
                      id="demo-mutiple-checkbox"
                      multiple
                      value={orgData.employeeList}
                      onChange={(e) => handleChange(e, 'employeeList')}
                      input={<Input />}
                      placeholder={'Select from list'}
                      renderValue={(selected) =>
                        selected &&
                        selected.length &&
                        selected
                          .map((item) => `${item.firstName} ${item.lastName}`)
                          .join(', ')
                      }
                    >
                      {renderUserList()}
                    </Select>
                  </FormControl>
                  <div class="okr-form-action">
                    <Button
                      className="submitBtn btn1"
                      color="primary"
                      onClick={(e) => submitRequest(e, 1)}
                    >
                      {'Save & Add Another'}
                    </Button>
                    <Button
                      className="btn5"
                      color="primary"
                      onClick={(e) => submitRequest(e, 2)}
                    >
                      {'Save & Exit'}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Drawer>
    </Fragment>
  );
=======
	const handleCloseModal = (e, type) => {
		e.preventDefault();
		if (type === 1) {
			closeSlider();
		}
		setModalOpen(false);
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
									<div className='objective-field'>
										<TextField
											className='parent-name-name'
											id='parent-name'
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
									</div>
									<div className='child-name-field'>
										<TextField
											className='child-name'
											id='obj-child'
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
									</div>
									<div className='description-field'>
										<TextField
											className='description'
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
										<FormControl className='leader' variant='outlined' style={{ width: '100%' }}>
											<InputLabel shrink htmlFor='obj-cycle'>
												Leader
											</InputLabel>
											<GlobalSearch onSelectedUser={onSelectedUser} {...props} module='feedback' />
										</FormControl>
									</div>
									<div>
										<FormControl className='user-list' variant='outlined' style={{ width: '100%' }}>
											<InputLabel id='demo-mutiple-checkbox-label'>Add User(s)</InputLabel>
											<Select
												labelId='demo-mutiple-checkbox-label'
												id='demo-mutiple-checkbox'
												multiple
												value={orgData.employeeList}
												onChange={(e) => handleChange(e, 'employeeList')}
												input={<Input />}
												placeholder={'Select from list'}
												renderValue={(selected) =>
													selected &&
													selected.length &&
													selected.map((item) => `${item.firstName} ${item.lastName}`).join(', ')
												}
											>
												{renderUserList()}
											</Select>
										</FormControl>
									</div>
									<div class='okr-form-action'>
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
>>>>>>> 2ae753de2c55974568d22d3b09b2913d36976bdc
}
