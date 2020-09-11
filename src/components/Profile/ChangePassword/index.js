import React, { useState, Fragment } from 'react';
import { InputLabel, Input, InputAdornment, IconButton, Typography, Button, FormControl, FormHelperText } from '@material-ui/core';
import { Visibility, VisibilityOff } from '@material-ui/icons';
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
            props.setModalProps({ open: true, type: 'closeDrawer', message: 'You have unsaved items. Are you sure you want cancel it?', module: 'profile' });
        } else {
            props.setProfileOpen(false);
        }
    };

    const handleCloseModal = (e, type) => {
        e.preventDefault();
        if (type === 1) {
            submitRequest(e, 2);
        }
        setModalOpen(false);
    };

    const handleChange = (event, prop) => {
        const value = event.target.value;
        props.setFormDataUpdated(true);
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
                /*=== Logout User =====*/
                props.logoutAction();
                localStorage.clear();
                window.location.reload();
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
                        <InputLabel htmlFor='profile-oldpassword'>Old Password</InputLabel>
                        <Input
                            className={formData.oldPassword ? 'valid' : 'invalid'}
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

                        <InputLabel htmlFor='profile-newpassword'>New Password</InputLabel>
                        <Input
                            className={formData.newPassword ? 'valid' : 'invalid'}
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
                                onClick={() => setModalOpen(true)}
                            >
                                {'Save & Exit'}
                            </Button>
                            <Button className='cancel-btn btn2' color='primary' onClick={handleDrawerConfirmation}>
                                {'Cancel'}
                            </Button>
                        </div>
                    </div>
                </form>
            </div>
            {modalOpen && (
                <AlertDialog
                    module='changePassword'
                    message={'Upon updating your current password, you will be logged out of the application and will be re-directed to the login page. Would you like to proceed?'}
                    handleCloseModal={handleCloseModal}
                    modalOpen={modalOpen}
                />
            )}
        </Fragment>
    );
};
