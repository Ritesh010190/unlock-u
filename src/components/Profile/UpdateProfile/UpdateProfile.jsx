import React from 'react';
import TextField from '@material-ui/core/TextField';

const UpdateProfile = () => {
	return (
		<>
			<TextField required id='standard-required' label='Required' defaultValue='Hello World' />
		</>
	);
};

export default UpdateProfile;
