import React from 'react';
import '../../styles/login.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, FormGroup, FormControlLabel, Checkbox, Button } from '@material-ui/core';
import LoginImage from '../../images/login-bg.svg';
import Logo from '../../images/okr-logo.svg';
import UserIcon from '../../images/user-icon2.svg';
import GreenDelete from '../../images/green-delete.svg';
import GreenThumbsUp from '../../images/green-thumbs-up.svg';
import RecoverImg from '../../images/recover-pass-img.svg';
import { Link } from 'react-router-dom';

function RecoverPassword() {
    const [values, setValues] = React.useState({
        amount: '',
        password: '',
        weight: '',
        weightRange: '',
        showPassword: false,
      });
      const handleChange = (prop) => (event) => {
        setValues({ ...values, [prop]: event.target.value });
      };
    
      const handleClickShowPassword = () => {
        setValues({ ...values, showPassword: !values.showPassword });
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };

    return (
        <section className='sign-in-area'>
            <div className='login-screen'>
                <div className='inner'>
                    <div className='img-inner-wrapper'>
                        <img src={RecoverImg} className='img1' />
                    </div>
                </div>
                <div className='inner login-screen'>
                    <div className='login-inner-wrapper '>
                        <img src={Logo} className='logo' />
                        <Typography variant='h5'>Recover your password</Typography>
                        <Typography>Please enter your email address and we'll send you a reset link in your registerd email id</Typography>
                        <form className='login-inner-form recover-form'>
                            <FormControl >
                                <Input
                                id="input-with-icon-adornment" 
                                placeholder="Email Id"
                                endAdornment={
                                    <InputAdornment position="end">
                                    <img src={UserIcon} />
                                    </InputAdornment>
                                }
                                />
                            </FormControl>
                            
                            <Link to='/create-password'><Button className='btn1 login-btn'>Send</Button></Link>
                        </form>
                        <div className='signup-content reset-link'>
                            <Typography>Or Back to <Link to='/login'>Login</Link> </Typography>
                        </div>
                        
                        <div className='footer-content'>
                            &copy; 2020 Infopro Learning, Inc. All rights reserved. | <Link>Privacy Policy</Link> 
                        </div>
                    </div>
                </div>
                <div className='alert-box recover-msg'>
                    <div className='inner-box success'>
                        <img src={GreenThumbsUp} className='alertIcon' />
                        <Typography>  An email with password reset instructions has been sent to your email address, if it exists on our system.</Typography>
                        <Button className='delete-icon'>
                                <img src={GreenDelete} />
                        </Button>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default RecoverPassword
