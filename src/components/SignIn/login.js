import React, { useState, useEffect } from 'react';
import '../../styles/login.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, FormGroup, 
    FormControlLabel, Checkbox, Button, FormHelperText } from '@material-ui/core';
import LoginImage from '../../images/login-bg.svg';
import Logo from '../../images/okr-logo.svg';
import UserIcon from '../../images/user-icon2.svg';
import VisibilityOff from '../../images/hide-password-icon.svg';
import Google from '../../images/Google.svg';
import Microsoft from '../../images/Microsoft.svg';
import Visibility from '../../images/visible-password.svg';
import { Link } from 'react-router-dom';
import AlertIcon from '../../images/alert-icon.svg';
import DeleteIcon from '../../images/delete-red.png';
import BlueDelete from '../../images/blue-delete.svg';
import BlueTick from '../../images/blue-tick-icon.svg';
import GreenDelete from '../../images/green-delete.svg';
import GreenThumbsUp from '../../images/green-thumbs-up.svg';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';

export default function Login(props) {
    // const classes = useStyles();
    const [loader, setLoader] = useState('false');
    const [formData, setFormData] = React.useState({
        userName: '',
        password: '',
        showPassword: false,
        formValid: false,
        isEmailValid: false,
        isPasswordValid: false,
        messageList: {}
    });

    const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
    if (userDetail) {
        if (userDetail.loggedInAs && userDetail.loggedInAs === 'Admin') {
            setLocalStorageItem('LoginAs', 'admin');
            props.history.push('/organization');
        } else {
            setLocalStorageItem('LoginAs', 'user');
            props.history.push('/unlock-me');
        }
    }
        
    const handleChange = (prop) => (event) => {
        const value = event.target.value;
        if (prop === "userName") {
            let emlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
            let psdValid = formData.password.length > 3 ? true : false;
            setFormData({ ...formData,
                userName: value.trim(),
                isEmailValid: emlValid,
                isPasswordValid: psdValid,
                formValid: value.trim() && formData.password.trim() && emlValid && psdValid,
            });
        } else if (prop = 'password') {
            let emlValid = formData.userName.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
            let psdValid = value.length > 3 ? true : false;
            setFormData({ ...formData,
                password: value.trim(),
                isEmailValid: emlValid,
                isPasswordValid: psdValid,
                formValid: formData.userName.trim() && value.trim() && emlValid && psdValid,
            });
        } else {
            setFormData({ ...formData, [prop]: event.target.value });
        }
    };

    const handleClickShowPassword = () => {
        setFormData({ ...formData, showPassword: !formData.showPassword });
    };

    const handleMouseDownPassword = (event) => {
        event.preventDefault();
    };

    useEffect(() => {
        if (props.signInStatus === 200) {
            localStorage.setItem('signInStatus', props.signInStatus);
            localStorage.setItem('userDetail', JSON.stringify(props.entity));
            localStorage.setItem('tokenId', JSON.stringify(props.entity.tokenId));
            localStorage.setItem('isAbleToDesign', false);

            if (props.entity.loggedInAs && props.entity.loggedInAs === 'Admin') {
                setLocalStorageItem('LoginAs', 'admin');
                props.history.push('/organization');
            } else {
                setLocalStorageItem('LoginAs', 'user');
                props.history.push('/unlock-me');
            }
            window.location.reload();
            setLoader(false);
        } else if (props.signInStatus === 400) {
            setFormData({ ...formData,
                messageList: {
                    userName: props.messageList.userName,
                    password: props.messageList.password,
                },
            });
            setLoader(false);
        }
        
    }, [props.signInStatus])
    const submitForm = (e) => {
		e.preventDefault();
		setLoader(true);
        if (formData.formValid){
            const data = {
                userName: formData.userName,
                password: formData.password,
            };
            props.sigInAction(data);
        }
    };
    

    return (
        <div className='login-screen'>
            <div className='inner'>
                <div className='img-inner-wrapper'>
                    <img src={LoginImage} className='img1' />
                </div>
            </div>
            <div className='inner login-screen'>
                <div className='login-inner-wrapper'>
                    <img src={Logo} className='logo' />
                    <Typography variant='h5'>Welcome</Typography>
                    <Typography>Praesent odio orci morbi massa</Typography>
                    <form className='login-inner-form' onSubmit={submitForm}>
                        <FormControl >
                            <Input
                                id="input-with-icon-adornment" className='error'
                                value={formData.userName}
                                onChange={handleChange('userName')}
                            endAdornment={
                                <InputAdornment position="end">
                                <img src={UserIcon} />
                                </InputAdornment>
                            }
                            />

                            {formData.userName && !formData.isEmailValid && 
                                <FormHelperText>{`Email is not valid`}</FormHelperText>
                            }
							{formData.username && formData.isEmailValid && formData.messageList.userName && (
								<FormHelperText>{formData.messageList.userName}</FormHelperText>
							)}
                        </FormControl>
                        <FormControl variant='outlined' style={{ width: '100%' }} className='pass-txtbox'>
                            <Input
                                id="standard-adornment-password"
                                type={formData.showPassword ? 'text' : 'password'}
                                value={formData.password}
                                onChange={handleChange('password')}
                                endAdornment={
                                <InputAdornment position="end">
                                    <IconButton
                                    aria-label="toggle password visibility"
                                    onClick={handleClickShowPassword}
                                    onMouseDown={handleMouseDownPassword}
                                    >
                                    {formData.showPassword ? <img src={Visibility} /> : <img src={VisibilityOff} />}
                                    </IconButton>
                                </InputAdornment>
                                }
                            />
                            {formData.password && !formData.isPasswordValid && (
                                <FormHelperText>{`Password is not valid`}</FormHelperText>
							)}
							{formData.password && !formData.isPasswordValid && formData.messageList.password && (
								<FormHelperText>{formData.messageList.password}</FormHelperText>
							)}
						</FormControl>
                        <FormControlLabel
                            value="remember_me"
                            control={<Checkbox color="primary" />}
                            label="Remember Me"
                            labelPlacement="end"
                            className='rememberMe_box'
                            />
                        
                        <Button type="submit" 
                            disabled={!formData.formValid}
                            className='btn1 login-btn'>Log In</Button>
                    </form>
                    <div className='forget-pass'>
                        <Link>Forget Password?</Link>
                        <Link>Use Custom Domain</Link>
                    </div>
                    <div className='signup-content'>
                        <Typography>Or Sign-Up with</Typography>
                        <div className='social-btn'>
                            <Button className='google-btn'>
                                <img src={Google}  />
                            </Button>
                            <Button>
                                <img src={Microsoft} />
                            </Button>
                        </div>
                    </div>
                    <div className='footer-content'>
                        &copy; 2020 Infopro Learning, Inc. All rights reserved. | <Link>Privacy Policy</Link> 
                    </div>
                </div>
            </div>
            
            <div className='alert-box'>
                <div className='inner-box danger'>
                    <img src={AlertIcon} className='alertIcon' />
                    <Typography>  Invalid user ID or password. For security, you’ll have one more attempt before your account is locked</Typography>
                    <Button className='delete-icon'>
                            <img src={DeleteIcon} />
                    </Button>
                </div>
            </div>
        </div>
    )
}
