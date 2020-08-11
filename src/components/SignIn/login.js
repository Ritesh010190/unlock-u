import React from 'react';
import '../../styles/login.scss';
import { Typography } from '@material-ui/core';
// import LoginImage from '.../../../images/login-img.svg';
import LoginImage from '../../images/login-img.svg';

function Login() {
    return (
        <div className='login-screen'>
            <div className='inner'>
                <div className='img-inner-wrapper'>
                    <img src={LoginImage} className='img1' />
                </div>
            </div>
            <div className='inner login-screen'>
                <div className='login-inner-wrapper'>
                    <Typography>Pqr</Typography>
                    <Typography>Pqr</Typography>
                    <Typography>Pqr</Typography>
                </div>
            </div>
        </div>
    )
}

export default Login
