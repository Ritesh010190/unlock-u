import React from 'react';

const GivePersonalFeedback = (props) => {
	const { type } = props;

	return (
		<form className='okr-form-fields' noValidate autoComplete='off'>
			<div className='objective-attribute'>{type}</div>
		</form>
	);
};

export default GivePersonalFeedback;
