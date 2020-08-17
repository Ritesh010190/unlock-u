import React from 'react';
import PropTypes from 'prop-types';
import TextField from '@material-ui/core/TextField';

const UpdateProfile = ({ name }) => {
	return (
		<>
			<TextField required id='standard-required' label='Required' defaultValue={name} />
		</>
	);
};

UpdateProfile.defaultProps = {
	name: '',
};

UpdateProfile.propTypes = {
	name: PropTypes.string,
};

export default UpdateProfile;
