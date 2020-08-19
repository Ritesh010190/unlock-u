import React from 'react';
import PropTypes from 'prop-types';
import { TextField, Typography, Button } from '@material-ui/core';
import './styles.scss';

const UpdateProfile = ({ firstName, lastName, id, email, designation, role }) => {
	return (
		<div className='update-profile-wrapper'>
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
					<TextField required label='Phone Number' defaultValue={firstName} />
					<TextField label='Desk Phone' defaultValue={lastName} />
				</div>
				<div>
					<TextField label='Skype' defaultValue={id} />
					<TextField label='Twitter' defaultValue={email} />
				</div>
				<div>
					<TextField label='LinkedIn' defaultValue={designation} />
				</div>
			</div>
			<div>
				<Button className='submitBtn btn1' color='primary'>
					{'Save & Exit'}
				</Button>
				<button className='underlined-button'>{'Cancel'}</button>
			</div>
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
	firstName: PropTypes.string.isRequired,
	lastName: PropTypes.string.isRequired,
	id: PropTypes.string,
	email: PropTypes.string,
	designation: PropTypes.string,
	role: PropTypes.string,
};

export default UpdateProfile;
