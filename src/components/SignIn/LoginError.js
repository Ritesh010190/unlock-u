import React from 'react';
import '../../styles/login.scss';
import { Typography, FormControl, Input, InputAdornment, IconButton, FormGroup, FormControlLabel, Checkbox, Button } from '@material-ui/core';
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



function LoginError() {
    // const classes = useStyles();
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
                        <img src={LoginImage} className='img1' />
                    </div>
                </div>
                <div className='inner login-screen'>
                    <div className='login-inner-wrapper'>
                        <img src={Logo} className='logo' />
                        <Typography variant='h5'>Welcome</Typography>
                        <Typography>Praesent odio orci morbi massa</Typography>
                        <form className='login-inner-form'>
                            <FormControl >
                                <Input
                                id="input-with-icon-adornment" className='error'
                                endAdornment={
                                    <InputAdornment position="end">
                                    <img src={UserIcon} />
                                    </InputAdornment>
                                }
                                />
                            </FormControl>
                            <FormControl variant='outlined' style={{ width: '100%' }} className='pass-txtbox'>
                                <Input
                                    id="standard-adornment-password"
                                    type={values.showPassword ? 'text' : 'password'}
                                    value={values.password}
                                    className='error'
                                    onChange={handleChange('password')}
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
                            <FormControlLabel
                                value="remember_me"
                                control={<Checkbox color="primary" />}
                                label="Remember Me"
                                labelPlacement="end"
                                className='rememberMe_box'
                                />
                            
                            <Link to='/login'><Button className='btn1 login-btn'>Log In</Button></Link>
                        </form>
                        <div className='forget-pass'>
                            <Link to='/recover-password'>Forget Password?</Link>
                            <Link to='/custom-domain'>Use Custom Domain</Link>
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
        </section>
    )
}

export default LoginError
