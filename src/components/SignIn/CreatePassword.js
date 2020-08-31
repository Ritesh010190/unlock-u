import React from 'react';
import '../../styles/login.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, FormGroup, FormControlLabel, Checkbox, Button } from '@material-ui/core';
import LoginImage from '../../images/login-bg.svg';
import Logo from '../../images/okr-logo.svg';
import VisibilityOff from '../../images/hide-password-icon.svg';
import Visibility from '../../images/visible-password.svg';
import { Link } from 'react-router-dom';
import AlertIcon from '../../images/alert-icon.svg';
import DeleteIcon from '../../images/delete-red.png';
import CatWalkImage from '../../images/login5_catwalk.svg';


function CreatePassword() {
    const [values, setValues] = React.useState({
        amount: '',
        password: '',
        rePassword:'',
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
      const handleClickShowRePassword = () => {
        setValues({ ...values, showPassword: !values.showPassword });
      };
    
      const handleMouseDownPassword = (event) => {
        event.preventDefault();
      };
      const handleMouseDownRePassword = (event) => {
        event.preventDefault();
      };

    return (
        <section className='sign-in-area'>
            <div className='login-screen'>
                <div className='inner'>
                    <div className='img-inner-wrapper create-pass'>
                        <img src={CatWalkImage} className='cat-walk-img' />
                    </div>
                </div>
                <div className='inner login-screen'>
                    <div className='login-inner-wrapper reset-inner-form'>
                        <img src={Logo} className='logo' />
                        <Typography variant='h5'>Create password</Typography>
                        <Typography>Please enter a new password. </Typography>
                        <form className='login-inner-form reset-form'>
                            <FormControl variant='outlined' style={{ width: '100%' }} className='pass-txtbox'>
                                <Input
                                    id="standard-adornment-password"
                                    type={values.showPassword ? 'text' : 'password'}
                                    value={values.password}
                                    onChange={handleChange('password')}
                                    placeholder='Password'
                                    className='password'
                                    endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowPassword}
                                        onMouseDown={handleMouseDownPassword}
                                        >
                                        {values.showPassword ? <img src={Visibility} /> : <img src={VisibilityOff} />}
                                        </IconButton>
                                    </InputAdornment>
                                    }
                                />
                            </FormControl>
                            <FormControl variant='outlined' style={{ width: '100%' }} className='repass-txtbox'>
                                <Input
                                    id="standard-adornment-retype-password"
                                    type={values.rePassword ? 'text' : 'password'}
                                    value={values.repassword}
                                    onChange={handleChange('repassword')}
                                    placeholder='Retype Password'
                                    className='reset-pass'
                                    endAdornment={
                                    <InputAdornment position="end">
                                        <IconButton
                                        aria-label="toggle password visibility"
                                        onClick={handleClickShowRePassword}
                                        onMouseDown={handleMouseDownRePassword}
                                        >
                                        {values.rePassword ? <img src={Visibility} /> : <img src={VisibilityOff} />}
                                        </IconButton>
                                    </InputAdornment>
                                    }
                                />
                            </FormControl>
                            
                            <Link to='/create-password-error'><Button className='btn1 login-btn'>Create</Button></Link>
                        </form>
                        
                        <div className='footer-content'>
                            &copy; 2020 Infopro Learning, Inc. All rights reserved. | <Link>Privacy Policy</Link> 
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default CreatePassword
