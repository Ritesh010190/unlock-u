import React from 'react';

const AskPersonalFeedback = (props) => {
	const { type, tabValue } = props;

	return (
		<form className='okr-form-fields' noValidate autoComplete='off'>
			<div className='objective-attribute'>
				{type}= {tabValue}
			</div>
		</form>
	);
};

export default AskPersonalFeedback;
