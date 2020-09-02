import React, { Component } from 'react';
import { Button, FormControl, TextField, Paper, InputLabel, CircularProgress } from '@material-ui/core';
import { getLocalStorageItem, setLocalStorageItem } from '../../services/StorageService';
import './style.scss';
import CustomDomainLogin from './CustomDomainLogin';
import Login from './login';
import RecoverPassword from './RecoverPassword';
import CreatePassword from './CreatePassword';

class SignIn extends Component {
	constructor(props) {
		super(props);
		this.props = props;
		this.state = {
			username: '',
			password: '',
			isEmailValid: false,
			isPasswordValid: false,
			formValid: false,
			isLoading: false,
			messageList: {
				userName: '',
				password: '',
			},
		};
	}

	componentDidMount() {
		const userDetail = JSON.parse(getLocalStorageItem('userDetail'));
		if (userDetail) {
			if (userDetail.loggedInAs && userDetail.loggedInAs === 'Admin') {
				setLocalStorageItem('scale', 1);
				setLocalStorageItem('LoginAs', 'admin');
				this.props.history.push('/organization');
			} else {
				setLocalStorageItem('LoginAs', 'user');
				this.props.history.push('/unlock-me');
			}
		}
	}

	componentDidUpdate(prevProps) {
		if (this.props.pending !== prevProps.pending) {
			if (this.props.signInStatus === 200) {
				setLocalStorageItem('scale', 1);
				localStorage.setItem('signInStatus', this.props.signInStatus);
				localStorage.setItem('userDetail', JSON.stringify(this.props.entity));
				localStorage.setItem('tokenId', JSON.stringify(this.props.entity.tokenId));
				localStorage.setItem('isAbleToDesign', false);

				if (this.props.entity.loggedInAs && this.props.entity.loggedInAs === 'Admin') {
					setLocalStorageItem('LoginAs', 'admin');
					this.props.history.push('/organization');
				} else {
					setLocalStorageItem('LoginAs', 'user');
					this.props.history.push('/unlock-me');
				}
				window.location.reload();
				this.setState({
					isLoading: false,
				});
			} else if (this.props.signInStatus === 400) {
				this.setState({
					messageList: {
						userName: this.props.messageList.userName,
						password: this.props.messageList.password,
					},
					isLoading: false,
				});
			}
		}
	}

	submitForm = (e) => {
		e.preventDefault();

		this.setState({
			isLoading: true,
		});

		const data = {
			userName: this.state.username,
			password: this.state.password,
		};
		this.props.sigInAction(data);
	};

	handleValue = (e) => {
		const name = e.target.name;
		const value = e.target.value;
		switch (name) {
			case 'email':
				let emlValid = value.match(/^([\w.%+-]+)@([\w-]+\.)+([\w]{2,})$/i) ? true : false;
				this.setState({
					username: value.trim(),
					isEmailValid: emlValid,
					formValid: value.trim() && this.state.password.trim() && emlValid && this.state.isPasswordValid,
				});
				break;
			case 'password':
				let psdValid = value.length > 3 ? true : false;
				this.setState({
					password: value.trim(),
					isPasswordValid: psdValid,
					formValid: this.state.username.trim() && value.trim() && this.state.isEmailValid && psdValid,
				});
				break;
			default:
				break;
		}
	};

	render() {
		const { t } = this.props;

		return (
			<section className='sign-in-area'>
				{/* Jhumur Code Start Here */}
				<Login />
				{/* <RecoverPassword /> */}
				{/* <CreatePassword /> */}
				<Paper className='login-form'>
					<form onSubmit={this.submitForm}>
						<FormControl variant='outlined' style={{ width: '100%' }}>
							<InputLabel shrink>
								{t('emailPlaceholder')}
								<em>*</em>
							</InputLabel>
							<TextField
								value={this.state.username}
								id='email'
								style={{ width: '100%' }}
								required
								name='email'
								onChange={(e) => this.handleValue(e)}
							/>
							{this.state.username && !this.state.isEmailValid && <p className='textError'>{t('emailInvalid')}</p>}
							{this.state.username && this.state.isEmailValid && this.state.messageList.userName && (
								<p className='textError'>{this.state.messageList.userName}</p>
							)}
						</FormControl>
						<FormControl variant='outlined' style={{ width: '100%' }}>
							<InputLabel shrink>
								{t('passwordPlaceholder')}
								<em>*</em>
							</InputLabel>
							<TextField
								required
								id='password'
								style={{ width: '100%' }}
								name='password'
								type='password'
								onChange={(e) => this.handleValue(e)}
							/>
							{this.state.password && !this.state.isPasswordValid && (
								<p className='textError'>{t('passwordInvalid')}</p>
							)}
							{this.state.password && !this.state.isPasswordValid && this.state.messageList.password && (
								<p className='textError'>{this.state.messageList.password}</p>
							)}
						</FormControl>

						{this.state.isLoading && <CircularProgress />}
						{!this.state.isLoading && (
							<div className='sign-in-action'>
								<Button
									type='submit'
									variant='contained'
									color='primary'
									className='submitBtn'
									disabled={!this.state.formValid}
								>
									Sign In
								</Button>
							</div>
						)}
					</form>
				</Paper>
			</section>
		);
	}
}

export default SignIn;
