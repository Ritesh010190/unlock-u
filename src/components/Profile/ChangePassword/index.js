import React, { useState, Fragment } from 'react';
import { InputLabel, Input, InputAdornment, IconButton, Typography, Button, FormControl, FormHelperText } from '@material-ui/core';
import { Visibility, VisibilityOff } from '@material-ui/icons';
import './styles.scss';
import { useSnackbar } from 'notistack';
import AlertDialog from '../../Common/Dialog';

export default function ChangePassword(props) {
    const [showOldPassword, setShowOldPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const { enqueueSnackbar } = useSnackbar();
    const [isFormSubmit, setIsFormSubmit] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const initialData = {
        employeeId: 398,//employeeId,
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
        isOldPasswordValid: false,
        isNewPasswordValid: false,
        isConfirmPasswordValid: false,
        formValid: false,
    };
    const [formData, setFormData] = useState(initialData);


    const handleDrawerConfirmation = () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialData)) {
            setModalOpen(true);
        } else {
            props.setProfileOpen(false);
        }
    };

    const handleCloseModal = (e, type) => {
        e.preventDefault();
        if (type === 1) {
            props.setProfileOpen(false);
        }
        setModalOpen(false);
    };

    const handleChange = (event, prop) => {
        const value = event.target.value;
        if (prop === 'oldPassword') {
            setFormData({
                ...formData,
                oldPassword: value.trim(),
                formValid: value.trim() && formData.newPassword.trim() && formData.confirmPassword.trim()
                    && formData.isNewPasswordValid && formData.isNewPasswordValid === formData.isConfirmPasswordValid,
            });
        } else if (prop === 'newPassword') {
            let psdValid = value.match(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/) ? true : false;
            setFormData({
                ...formData,
                newPassword: value.trim(),
                isNewPasswordValid: psdValid,
                formValid: formData.oldPassword.trim() && value.trim() && formData.confirmPassword.trim()
                    && psdValid && formData.oldPassword === value.trim(),
            });
        } else if (prop === 'confirmPassword') {
            setFormData({
                ...formData,
                confirmPassword: value.trim(),
                isConfirmPasswordValid: formData.newPassword === value.trim(),
                formValid: formData.oldPassword.trim() && formData.newPassword.trim() && value.trim()
                    && formData.isNewPasswordValid && formData.newPassword === value.trim(),

            });
        } else {
            setFormData({ ...formData, [prop]: event.target.value });
        }
    };


    const submitRequest = async (e, type) => {
        e.preventDefault();
        setIsFormSubmit(true);
        if (formData.formValid) {
            let data = {
                employeeId: formData.employeeId,
                oldPassword: formData.oldPassword,
                newPassword: formData.newPassword,
            };
            props.setLoader(true);
            let resp = await props.updateProfilePassword(data);
            if (resp.data.status === 200) {
                props.setLoader(false);
                enqueueSnackbar(`Password updated successfully`, { variant: 'success', autoHideDuration: 5000 });
                props.setProfileOpen(false);
            } else {
                props.setLoader(false);
                const responseAPI = resp.data.messageList;
                const keys = Object.keys(responseAPI);
                const messages = keys.map((item) => responseAPI[item]);
                enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
            }
        }
    };

    return (
        <Fragment>
            <div className='password-wrapper'>
                <form>
                    <div className='title-wrapper'>
                        <Typography className='title' variant='h3'>
                            Reset Password
                        </Typography>
                        <Typography variant='body2'>
                            Phasellus commodo nisl eget est rhoncus, sed aliquet quam elementum.
                        </Typography>
                    </div>
                    <div className='input-group-wrapper'>
                        {/* <FormControl style={{ width: '100%' }}> */}
                        <InputLabel htmlFor='profile-oldpassword'>Old Password</InputLabel>
                        <Input
                            className={formData.newPassword === formData.oldPassword && formData.oldPassword ? 'valid' : formData.oldPassword ? 'invalid' : ''}
                            fullWidth={true}
                            id='profile-oldpassword'
                            type={showOldPassword ? 'text' : 'password'}
                            value={formData.oldPassword}
                            onChange={(e) => handleChange(e, 'oldPassword')}
                            endAdornment={
                                <InputAdornment position='end'>
                                    <IconButton
                                        aria-label='toggle password visibility'
                                        onClick={() => setShowOldPassword(!showOldPassword)}
                                    >
                                        {showOldPassword ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                        {/* </FormControl> */}

                        {/* <FormControl style={{ width: '100%' }}> */}
                        <InputLabel htmlFor='profile-newpassword'>New Password</InputLabel>
                        <Input
                            fullWidth={true}
                            id='profile-newpassword'
                            type={showNewPassword ? 'text' : 'password'}
                            value={formData.newPassword}
                            onChange={(e) => handleChange(e, 'newPassword')}
                            endAdornment={
                                <InputAdornment position='end'>
                                    <IconButton
                                        aria-label='toggle password visibility'
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                    >
                                        {showNewPassword ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                        {isFormSubmit && !formData.isNewPasswordValid && (
                            <FormHelperText>{`A strong password is at least 8 characters long and includes uppercase and lowercase letters, numbers, and symbols.`}</FormHelperText>
                        )}
                        {/* </FormControl> */}

                        {/* <FormControl style={{ width: '100%' }}> */}
                        <InputLabel htmlFor='profile-confirmpassword'>Confirm Password</InputLabel>
                        <Input
                            className={
                                formData.newPassword === formData.confirmPassword &&
                                    formData.newPassword &&
                                    formData.confirmPassword
                                    ? 'valid'
                                    : formData.newPassword && formData.confirmPassword &&
                                        formData.newPassword !== formData.confirmPassword
                                        ? 'invalid'
                                        : ''
                            }
                            fullWidth={true}
                            id='profile-confirmpassword'
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={formData.confirmPassword}
                            onChange={(e) => handleChange(e, 'confirmPassword')}
                            endAdornment={
                                <InputAdornment position='end'>
                                    <IconButton
                                        aria-label='toggle password visibility'
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    >
                                        {showConfirmPassword ? <Visibility /> : <VisibilityOff />}
                                    </IconButton>
                                </InputAdornment>
                            }
                        />
                        {isFormSubmit && !formData.isConfirmPasswordValid && (
                            <FormHelperText>{`Password and confirm password does not match`}</FormHelperText>
                        )}
                        {/* </FormControl> */}

                        <div className='okr-form-action'>
                            <Button
                                className='submitBtn btn1'
                                color='primary'
                                onClick={(e) => submitRequest(e, 2)}
                            >
                                {'Save & Exit'}
                            </Button>
                            <Button className='btn5' color='primary' onClick={handleDrawerConfirmation}>
                                {'Cancel'}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
            {modalOpen && (
                <AlertDialog
                    module='profile'
                    message={'You have unsaved items. Are you sure you want cancel it?'}
                    handleCloseModal={handleCloseModal}
                    modalOpen={modalOpen}
                />
            )}
        </Fragment>
    );
};
