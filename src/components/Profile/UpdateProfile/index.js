import React, { useState, Fragment } from 'react';
import { TextField, Typography, Button, Avatar, Chip, InputAdornment, FormHelperText } from '@material-ui/core';
import { DeskPhone } from '../../../config/svg/DeskPhone';
import { TwitterIcon } from '../../../config/svg/TwitterIcon';
import { SkypeIcon } from '../../../config/svg/SkypeIcon';
import { LinkedInIcon } from '../../../config/svg/LinkedInIcon';
import { Pencil } from '../../../config/svg/Pencil';
import Camera from '../../../images/camera.svg';
import { getUserName } from '../../../config/utils';
import { useSnackbar } from 'notistack';
import { setLocalStorageItem } from '../../../services/StorageService';

import 'react-phone-number-input/style.css'
import PhoneInput, { isValidPhoneNumber } from 'react-phone-number-input'

export default function UpdateProfile(props) {
    const userDetail = JSON.parse(localStorage.getItem('userDetail'));
    const {
        firstName, lastName, employeeCode, emailId, designation,
        phoneNumber, deskPhoneNumber, skypeUrl, twitterUrl, linkedInUrl, role,
        imagePath, department, objectives, keyResults, score, team, setProfileDetail,
    } = props;
    const [isImageUploaded, setImageUploaded] = useState(imagePath || false);
    const { enqueueSnackbar } = useSnackbar();
    const [isFormSubmit, setIsFormSubmit] = useState(false);
    const [isReadOnlyMode, changeReadOnlyMode] = useState(true);
    const initialData = {
        phoneNumber: phoneNumber,
        deskPhoneNumber: deskPhoneNumber,
        skypeUrl: skypeUrl,
        twitterUrl: twitterUrl,
        linkedInUrl: linkedInUrl
    };
    const [formData, setFormData] = useState(initialData);

    const handleDrawerConfirmation = () => {
        if (JSON.stringify(formData) !== JSON.stringify(initialData)) {
            props.setModalProps({ open: true, type: 'closeDrawer', message: 'You have unsaved items. Are you sure you want cancel it?', module: 'profile' });
        } else {
            props.setProfileOpen(false);
        }
    };

    const checkValidation = () => {
        if (formData.phoneNumber === '' || !isValidPhoneNumber(formData.phoneNumber)) {
            return false;
        }
        return true;
    };

    const submitRequest = async (e, type) => {
        e.preventDefault();
        setIsFormSubmit(true);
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

    const setPhoneNumber = (value) => {
        setFormData({ ...formData, ['phoneNumber']: value });
    }

    const handleChange = (e, name) => {
        e.preventDefault();
        const { target } = e;

        props.setFormDataUpdated(true);
        setFormData({ ...formData, [name]: target.value });
    };

    const uploadImage = async (file) => {
        const formData = new FormData();
        formData.append('file', file);

        let resp = await props.updateProfilePic(formData);
        if (resp.data.status === 200) {
            props.getProfile('').then((response) => {
                if (response && response.data && response.data.entity) {
                    setProfileDetail(response.data.entity);
                    const UserDetailUpdate = {
                        ...userDetail,
                        imagePath: response.data.entity.imagePath
                    }
                    localStorage.setItem("userDetail", JSON.stringify(UserDetailUpdate));
                }
            });
            enqueueSnackbar(`Profile image updated successfully`, { variant: 'success', autoHideDuration: 5000 });
        } else {
            const responseAPI = resp.data.messageList;
            const keys = Object.keys(responseAPI);
            const messages = keys.map((item) => responseAPI[item]);
            enqueueSnackbar(`${messages}`, { variant: 'error', autoHideDuration: 5000 });
        }
    }

    const onImageLoad = async (e) => {
        setImageUploaded(true);
        let file = document.getElementById('file-input').files[0];
        let reader = new FileReader();
        reader.onload = function (e) {
            let image = document.getElementById('outImage').getElementsByTagName('img')[0];
            image.src = e.target.result;
            console.log('e.target', e.target)
            document.getElementById('outImage').appendChild(image);

            uploadImage(file);//, file.name
        };
        reader.readAsDataURL(file);
    }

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
                                {imagePath ? '' : isImageUploaded ? '' : getUserName({ firstName, lastName })}
                                {isImageUploaded && <img src='' className='MuiAvatar-img' />}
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
                                    onChange={(e) => onImageLoad(e)}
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
                        {/* <Typography variant='body2'>
							This is a prefeiled section and cannot be modified. See an error here, click here!
						</Typography> */}
                    </div>
                    <div className='update-profile-details'>
                        <div className='input-wrapper'>
                            <TextField
                                disabled={true}
                                fullWidth={true}
                                label='First Name'
                                defaultValue={firstName}
                            />
                            <TextField
                                fullWidth={true}
                                disabled={true}
                                label='Last Name'
                                defaultValue={lastName}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
                                disabled={true}
                                label='Employee ID'
                                defaultValue={employeeCode}
                            />
                            <TextField
                                fullWidth={true}
                                disabled={true}
                                label='Email'
                                defaultValue={emailId}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
                                disabled={true}
                                label='Designation'
                                defaultValue={designation}
                            />
                            <TextField
                                fullWidth={true}
                                disabled={true}
                                label='Role'
                                defaultValue={role}
                            />
                        </div>
                    </div>
                    <div className='details-wrapper'>
                        <Typography className='title' variant='h3'>
                            Contact Details
						</Typography>
                        {/* {isReadOnlyMode && ( */}
                        <div onClick={() => changeReadOnlyMode(false)} className='edit-details-wrapper'>
                            <Pencil />
                            <span className='underlined-text'>Edit Details</span>
                        </div>
                        {/* )} */}
                    </div>
                    <div className='update-profile-details'>
                        <div className='input-wrapper'>

                            <PhoneInput
                                international
                                placeholder="Phone Number"
                                value={phoneNumber}
                                onChange={setPhoneNumber}
                                disabled={isReadOnlyMode}
                            />
                            {isFormSubmit && !isValidPhoneNumber(formData.phoneNumber) &&
                                <FormHelperText>Phone number is invalid</FormHelperText>
                            }
                            {/* <TextField
								type='text'
								fullWidth={true}
								disabled={isReadOnlyMode}
								label='Phone Number'
								defaultValue={phoneNumber}
								onChange={(e) => handleChange(e, 'phoneNumber')}
							/> */}


                            <TextField
                                type='text'
                                fullWidth={true}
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
                                defaultValue={deskPhoneNumber}
                                onChange={(e) => handleChange(e, 'deskPhoneNumber')}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                fullWidth={true}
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
                                defaultValue={skypeUrl}
                                onChange={(e) => handleChange(e, 'skypeUrl')}
                            />
                            <TextField
                                fullWidth={true}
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
                                defaultValue={twitterUrl}
                                onChange={(e) => handleChange(e, 'twitterUrl')}
                            />
                        </div>
                        <div className='input-wrapper'>
                            <TextField
                                className='one-description-input'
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
                                defaultValue={linkedInUrl}
                                onChange={(e) => handleChange(e, 'linkedInUrl')}
                            />
                        </div>
                    </div>
                    <div className='okr-form-action'>
                        <Button className='submitBtn btn1' color='primary' onClick={(e) => submitRequest(e, 2)}>
                            {'Save & Exit'}
                        </Button>
                        <Button className='btn5' color='primary' onClick={handleDrawerConfirmation}>
                            {'Cancel'}
                        </Button>
                    </div>
                </form>
            </div>
        </Fragment>
    );
}
