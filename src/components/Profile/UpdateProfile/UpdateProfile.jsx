import React from 'react';
import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';
import './styles.scss';

const UpdateProfile = ({ firstName, lastName, id, email, designation, role }) => {
	return (
		<div className='update-profile-wrapper'>
			<div className='update-profile-general-details'>
				<TextField required label='First Name' defaultValue={firstName} />
				<TextField required label='Last Name' defaultValue={lastName} />
				<TextField required label='Employee ID' defaultValue={id} />
				<TextField required label='Email' defaultValue={email} />
				<TextField required label='Designation' defaultValue={designation} />
				<TextField required label='Role' defaultValue={role} />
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
