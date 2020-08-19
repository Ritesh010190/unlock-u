import React from 'react';
import PropTypes from 'prop-types';
import { TextField, Typography, Button } from '@material-ui/core';
import './styles.scss';

const UpdateProfile = ({
	setProfileOpen,
	firstName,
	lastName,
	id,
	email,
	designation,
	role,
	phoneNumber,
	deskPhone,
	skype,
	twitter,
	linkedIn,
}) => {
	return (
		<div className='update-profile-wrapper'>
			<form>
				<div className='title-wrapper'>
					<Typography className='title' variant='h3'>
						General Details
					</Typography>
					<Typography className='subtitle' variant='subtitle2'>
						This is a prefeiled section and cannot be modified. See an error here, click here!
					</Typography>
				</div>
				<div className='update-profile-details'>
					<div>
						<TextField required label='First Name' defaultValue={firstName} />
						<TextField required label='Last Name' defaultValue={lastName} />
					</div>
					<div>
						<TextField label='Employee ID' defaultValue={id} />
						<TextField label='Email' defaultValue={email} />
					</div>
					<div>
						<TextField label='Designation' defaultValue={designation} />
						<TextField label='Role' defaultValue={role} />
					</div>
				</div>
				<div className='title-wrapper'>
					<Typography className='title' variant='h3'>
						Contact Details
					</Typography>
				</div>
				<div className='update-profile-details'>
					<div>
						<TextField required label='Phone Number' defaultValue={phoneNumber} />
						<TextField label='Desk Phone' defaultValue={deskPhone} />
					</div>
					<div>
						<TextField label='Skype' defaultValue={skype} />
						<TextField label='Twitter' defaultValue={twitter} />
					</div>
					<div>
						<TextField label='LinkedIn' defaultValue={linkedIn} />
					</div>
				</div>
				<div>
					<Button onClick={() => setProfileOpen(false)} className='submitBtn btn1' color='primary'>
						{'Save & Exit'}
					</Button>
					<button type='reset' className='underlined-button'>
						{'Cancel'}
					</button>
				</div>
			</form>
		</div>
	);
};

UpdateProfile.defaultProps = {
	id: null,
	email: '',
	designation: '',
	role: '',
};

UpdateProfile.propTypes = {
	setProfileOpen: PropTypes.func.isRequired,
	firstName: PropTypes.string.isRequired,
	lastName: PropTypes.string.isRequired,
	id: PropTypes.string,
	email: PropTypes.string,
	designation: PropTypes.string,
	role: PropTypes.string,
	phoneNumber: PropTypes.string.isRequired,
	deskPhone: PropTypes.string.isRequired,
	skype: PropTypes.string.isRequired,
	twitter: PropTypes.string.isRequired,
	linkedIn: PropTypes.string.isRequired,
};

export default UpdateProfile;
