import React, { useState, Fragment } from 'react';
import { TextField, Typography, Button, Avatar, Chip, InputAdornment, InputLabel } from '@material-ui/core';
import { DeskPhone } from '../../../config/svg/DeskPhone';
import { TwitterIcon } from '../../../config/svg/TwitterIcon';
import { SkypeIcon } from '../../../config/svg/SkypeIcon';
import { LinkedInIcon } from '../../../config/svg/LinkedInIcon';
import { Pencil } from '../../../config/svg/Pencil';
import Camera from '../../../images/camera.svg';
import { getUserName } from '../../../config/utils';
import { useSnackbar } from 'notistack';

import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'

export default function UpdateProfile(props) {

    const { firstName, lastName, employeeCode, emailId, designation, countryStdCode, showImageEditor,
        phoneNumber, deskPhoneNumber, skypeUrl, twitterUrl, linkedInUrl, role,
        imagePath, department, objectives, keyResults, score, team, setProfileDetail,
    } = props;
    const { enqueueSnackbar } = useSnackbar();
    const [isReadOnlyMode, changeReadOnlyMode] = useState(true);
    const initialData = {
        phoneNumber: phoneNumber,
        deskPhoneNumber: deskPhoneNumber,
        skypeUrl: skypeUrl,
        twitterUrl: twitterUrl,
        linkedInUrl: linkedInUrl,
        countryStdCode: countryStdCode,
    };
    const [formData, setFormData] = useState(initialData);

    const handleDrawerConfirmation = () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialData)) {
            props.setModalProps({
                open: true,
                type: 'closeDrawer',
                message: 'You have unsaved items. Are you sure you want cancel it?',
                module: 'profile',
            });
        } else {
            props.setProfileOpen(false);
        }
    };

    const checkValidation = () => {
        return true;
    };

    const submitRequest = async (e, type) => {
        e.preventDefault();
        if (checkValidation()) {
            props.setLoader(true);
            let resp = await props.updateProfileDetail(formData);
            if (resp.data.status === 200) {
                props.getProfile('').then((response) => {
                    if (response && response.data && response.data.entity) {
                        setProfileDetail(response.data.entity);
                    }
                });
                props.setLoader(false);
                enqueueSnackbar(`Profile updated successfully`, { variant: 'success', autoHideDuration: 5000 });
                props.setProfileOpen(false);
            } else {
                props.setLoader(false);
                const responseAPI = resp.data.messageList;
                const keys = Object.keys(responseAPI);
                const messages = keys.map((item) => responseAPI[item]);
                enqueueSnackbar(`${messages}`, { variant: 'error', autoHideDuration: 5000 });
            }
        }
    };

    const changePhoneNumber = (value) => {
        if (value && value.length >= 15) {
            return false;
        } else {
            setFormData({ ...formData, ['phoneNumber']: value });
        }
        props.setFormDataUpdated(true);
    }
    const handleChange = (e, name) => {
        e.preventDefault();
        const { target } = e;
        if (name === 'deskPhoneNumber' && target.value.length >= 15) {
            return false;
        } else {
            setFormData({ ...formData, [name]: target.value });
        }
        props.setFormDataUpdated(true);
    };

    return (
        <Fragment>
            <form className='okr-form-fields'>
                <div className='profile-user-info'>
                    <div
                        className='profile-image-wrapper'
                        style={{ cursor: 'pointer' }}
                        onClick={(event) => showImageEditor(event, true)}
                    >
                        <Avatar
                            id='outImage'
                            src={imagePath ? imagePath : ''}
                            className='profile-avatar'
                            alt={`${firstName} ${lastName}`}
                        >
                            {imagePath ? '' : getUserName({ firstName, lastName })}
                        </Avatar>
                        <div className='camera-icon'>
                            <label htmlFor='file-input' className='upload-image-label'>
                                <img alt='camera' src={Camera} />
                            </label>
                            <input
                                className='upload-image-file-input'
                                accept='image/x-png,image/gif,image/jpeg'
                                type='file'
                                id='file-input'
                            ></input>
                        </div>
                    </div>
                    <div className='user-description'>
                        <Typography className='title' variant='h3'>
                            {`${firstName} ${lastName}`}
                        </Typography>
                        <Typography
                            className='user-role-subtitle'
                            variant='subtitle1'
                        >{`${designation} | ${department} | ${team}`}</Typography>
                        <div className='chip-wrapper'>
                            <Chip label={`${score}% Score`} />
                            <Chip label={`${objectives} Objectives`} />
                            <Chip label={`${keyResults} Key Results`} />
                        </div>
                    </div>
                </div>
                <div className='title-wrapper'>
                    <Typography variant='h3'>General Details</Typography>
                </div>
                <div className='users-fields'>
                    <TextField
                        className="users-fields-col2"
                        disabled={true}
                        label='First Name'
                        defaultValue={firstName}
                    />
                    <TextField
                        className="users-fields-col2"
                        disabled={true}
                        label='Last Name'
                        defaultValue={lastName}
                    />
                </div>
                <div className='users-fields'>
                    <TextField
                        className="users-fields-col2"
                        disabled={true}
                        label='Employee ID'
                        defaultValue={employeeCode}
                    />
                    <TextField
                        className="users-fields-col2"
                        disabled={true}
                        label='Email'
                        defaultValue={emailId}
                    />
                </div>
                <div className='users-fields'>
                    <TextField
                        className="users-fields-col2"
                        disabled={true}
                        label='Designation'
                        defaultValue={designation}
                    />
                    <TextField
                        className="users-fields-col2"
                        disabled={true}
                        label='Role'
                        defaultValue={role}
                    />
                </div>
                <div className='details-wrapper'>
                    <Typography className='title' variant='h3'>
                        Contact Details
                    </Typography>
                    <div onClick={() => changeReadOnlyMode(false)} className='edit-details-wrapper'>
                        <Pencil />
                        <span className='underlined-text'>Add/Edit Details</span>
                    </div>
                </div>
                <div className='users-fields'>
                    <div className='users-fields-col2'>
                        <InputLabel shrink>Phone Number</InputLabel>
                        <PhoneInput
                            international
                            limitMaxLength={true}
                            placeholder="Phone Number"
                            value={formData.phoneNumber}
                            onChange={(value) => changePhoneNumber(value)}
                            disabled={isReadOnlyMode}
                        />
                    </div>
                    <TextField
                        className='users-fields-col2'
                        type='text'
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position='start'>
                                    <DeskPhone />
                                </InputAdornment>
                            ),
                        }}
                        disabled={isReadOnlyMode}
                        placeholder='Add your number'
                        label='Desk Phone'
                        value={formData.deskPhoneNumber}
                        onChange={(e) => handleChange(e, 'deskPhoneNumber')}
                    />
                </div>
                <div className='users-fields'>
                    <TextField
                        className='users-fields-col2'
                        disabled={isReadOnlyMode}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position='start'>
                                    <SkypeIcon />
                                </InputAdornment>
                            ),
                        }}
                        placeholder='Paste your Skype login here'
                        label='Skype'
                        value={formData.skypeUrl}
                        onChange={(e) => handleChange(e, 'skypeUrl')}
                    />
                    <TextField
                        className='users-fields-col2'
                        disabled={isReadOnlyMode}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position='start'>
                                    <TwitterIcon />
                                </InputAdornment>
                            ),
                        }}
                        placeholder='Paste your URL here'
                        label='Twitter'
                        value={formData.twitterUrl}
                        onChange={(e) => handleChange(e, 'twitterUrl')}
                    />
                </div>
                <div className='users-fields'>
                    <TextField
                        className='users-fields-col2'
                        fullWidth={true}
                        disabled={isReadOnlyMode}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position='start'>
                                    <LinkedInIcon />
                                </InputAdornment>
                            ),
                        }}
                        placeholder='Paste your URL here'
                        label='LinkedIn'
                        value={formData.linkedInUrl}
                        onChange={(e) => handleChange(e, 'linkedInUrl')}
                    />
                </div>
                <div className='okr-form-action'>
                    <Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 2)}>
                        {'Save & Exit'}
                    </Button>
                    <Button className='cancel-btn btn2' color='primary' onClick={handleDrawerConfirmation}>
                        {'Cancel'}
                    </Button>
                </div>
            </form>
        </Fragment >
    );
}