import React from 'react';
import PropTypes from 'prop-types';
import { TextField, Typography } from '@material-ui/core';
import './styles.scss';

const UpdateProfile = ({ firstName, lastName, id, email, designation, role }) => {
	return (
		<div className='update-profile-wrapper'>
			<div>
				<Typography className='title' variant='h3'>General Details</Typography>
				<Typography className='subtitle' variant='subtitle2'>
					This is a prefeiled section and cannot be modified. See an error here, click here!
				</Typography>
			</div>
			<div className='update-profile-general-details'>
				<div>
					<TextField required label='First Name' defaultValue={firstName} />
					<TextField required label='Last Name' defaultValue={lastName} />
				</div>
				<div>
					<TextField required label='Employee ID' defaultValue={id} />
					<TextField required label='Email' defaultValue={email} />
				</div>
				<div>
					<TextField required label='Designation' defaultValue={designation} />
					<TextField required label='Role' defaultValue={role} />
				</div>
			</div>
			<div>
				<Typography className='title' variant='h3'>Contact Details</Typography>
			</div>
		</div>
	);
};

UpdateProfile.defaultProps = {
	firstName: '',
	lastName: '',
	id: null,
	email: '',
	designation: '',
	role: '',
};

UpdateProfile.propTypes = {
	firstName: PropTypes.string,
	lastName: PropTypes.string,
	id: PropTypes.string,
	email: PropTypes.string,
	designation: PropTypes.string,
	role: PropTypes.string,
};

export default UpdateProfile;
