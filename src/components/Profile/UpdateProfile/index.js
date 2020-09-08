import React, { useState, Fragment } from 'react';
import { TextField, Typography, Button, Avatar, Chip, InputAdornment } from '@material-ui/core';
import { DeskPhone } from '../../../config/svg/DeskPhone';
import { TwitterIcon } from '../../../config/svg/TwitterIcon';
import { SkypeIcon } from '../../../config/svg/SkypeIcon';
import { LinkedInIcon } from '../../../config/svg/LinkedInIcon';
import { Pencil } from '../../../config/svg/Pencil';
import Camera from '../../../images/camera.svg';
import './styles.scss';
import { getUserName } from '../../../config/utils';
import { useSnackbar } from 'notistack';
import AlertDialog from '../../Common/Dialog';
import { setLocalStorageItem } from '../../../services/StorageService';

export default function UpdateProfile(props) {
    const {
        firstName, lastName, employeeCode, emailId, designation, phoneNumber,
        deskPhone, skype, twitter, linkedIn, role, imagePath, organisationName,
        objectives, keyResults, score, employeeId,
    } = props;
    const { enqueueSnackbar } = useSnackbar();
    const [isFormSubmit, setIsFormSubmit] = useState(false);
    const [isReadOnlyMode, changeReadOnlyMode] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const initialData = {
        employeeId: 398,//employeeId,
        phoneNumber: phoneNumber,
        deskPhone: deskPhone,
        skype: skype,
        twitter: twitter,
        linkedIn: linkedIn,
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

    const checkValidation = () => {
        return true;
    };

    const submitRequest = async (e, type) => {
        e.preventDefault();
        setIsFormSubmit(true);
        if (checkValidation()) {
            props.setLoader(true);
            let resp = await props.updateProfileDetail(formData);
            if (resp.data.status === 200) {
                let data = `employeeId=${formData.employeeId}`;
                props.getProfile(data)
                    .then((response) => {
                        if (response && response.data && response.data.entity) {
                            setLocalStorageItem('profileDetail', JSON.stringify(response.data.entity));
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
                enqueueSnackbar(`${messages} `, { variant: 'error', autoHideDuration: 5000 });
            }
        }
    };

    const handleChange = (e, name) => {
        e.preventDefault();
        const { target } = e;

        setFormData({ ...formData, [name]: target.value });
    };

    return (
        <Fragment>
            <div className='update-profile-wrapper'>
                <form className='update-profile-form'>
                    <div className='profile-user-info'>
                        <div className='profile-image-wrapper'>
                            <Avatar
                                id='outImage'
                                src={imagePath ? imagePath : ''}
                                className='profile-avatar'
                                alt={`${firstName} ${lastName}`}
                            >
                                {imagePath ? <img src='' className='MuiAvatar-img' /> : getUserName({ firstName, lastName })}
                            </Avatar>
                            <div className='camera-icon'>
                                <label for='file-input' className='upload-image-label'>
                                    <img alt='camera' src={Camera} />
                                </label>
                                <input
                                    className='upload-image-file-input'
                                    accept='image/x-png,image/gif,image/jpeg'
                                    type='file'
                                    id='file-input'
                                    onChange={(evt) => {
                                        let file = document.getElementById('file-input').files[0];
                                        let reader = new FileReader();
                                        reader.onload = function (e) {
                                            let image = document.getElementById('outImage').getElementsByTagName('img')[0];
                                            image.src = e.target.result;
                                            document.getElementById('outImage').appendChild(image);
                                        };
                                        reader.readAsDataURL(file);
                                    }}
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
                            >{`${designation} | ${organisationName}`}</Typography>
                            <div className='chip-wrapper'>
                                <Chip label={`${score}% Score`} />
                                <Chip label={`${objectives} Objectives`} />
                                <Chip label={`${keyResults} Key Results`} />
                            </div>
                        </div>
                    </div>
                    <div className='title-wrapper'>
                        <Typography variant='h3'>
                            General Details
                        </Typography>
                        <Typography variant='body2'>
                            This is a prefeiled section and cannot be modified. See an error here, click here!
                        </Typography>
                    </div>
                    <div className='update-profile-details'>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: true,
                                }}
                                label='First Name'
                                defaultValue={firstName}
                            />
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: true,
                                }}
                                label='Last Name'
                                defaultValue={lastName}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: true,
                                }}
                                label='Employee ID'
                                defaultValue={employeeCode}
                            />
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: true,
                                }}
                                label='Email'
                                defaultValue={emailId}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: true,
                                }}
                                label='Designation'
                                defaultValue={designation}
                            />
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: true,
                                }}
                                label='Role'
                                defaultValue={role}
                            />
                        </div>
                    </div>
                    <div className='details-wrapper'>
                        <Typography className='title' variant='h3'>
                            Contact Details
                        </Typography>
                        {isReadOnlyMode &&
                            <div onClick={() => changeReadOnlyMode(false)} className='edit-details-wrapper'>
                                <Pencil />
                                <span className='underlined-text'>Edit Deatils</span>
                            </div>
                        }
                    </div>
                    <div className='update-profile-details'>
                        <div className='input-wrapper'>
                            <TextField
                                type='number'
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: isReadOnlyMode,
                                }}
                                label='Phone Number'
                                defaultValue={phoneNumber}
                                onChange={(e) => handleChange(e, 'phoneNumber')}
                            />
                            <TextField
                                type='number'
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: isReadOnlyMode,
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <DeskPhone />
                                        </InputAdornment>
                                    ),
                                }}
                                placeholder='Add your number'
                                label='Desk Phone'
                                defaultValue={deskPhone}
                                onChange={(e) => handleChange(e, 'deskPhone')}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: isReadOnlyMode,
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <SkypeIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                placeholder='Paste your Skype login here'
                                label='Skype'
                                defaultValue={skype}
                                onChange={(e) => handleChange(e, 'skype')}
                            />
                            <TextField
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: isReadOnlyMode,
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <TwitterIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                placeholder='Paste your URL here'
                                label='Twitter'
                                defaultValue={twitter}
                                onChange={(e) => handleChange(e, 'twitter')}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                className='one-description-input'
                                fullWidth={true}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{
                                    readOnly: isReadOnlyMode,
                                    startAdornment: (
                                        <InputAdornment position='start'>
                                            <LinkedInIcon />
                                        </InputAdornment>
                                    ),
                                }}
                                placeholder='Paste your URL here'
                                label='LinkedIn'
                                defaultValue={linkedIn}
                                onChange={(e) => handleChange(e, 'linkedIn')}
                            />
                        </div>
                    </div>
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

                        {/* <Button
                            onClick={() => {
                                changeReadOnlyMode(true);
                                setProfileOpen(false);
                            }}
                            className='submitBtn btn1'
                            color='primary'
                        >
                            {'Save & Exit'}
                        </Button>
                        <button type='reset' className='underlined-button'>
                            {'Cancel'}
                        </button> */}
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
}