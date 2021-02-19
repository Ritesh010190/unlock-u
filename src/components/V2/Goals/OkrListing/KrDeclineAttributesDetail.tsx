import React, { useState } from 'react';
import { Box, FormLabel, TextField } from '@material-ui/core';
import DeclineImage from '../../../../images/decline.svg';
export const KrDeclineAttributesDetail: React.FC<any> = (props) => {
	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-decline-form' noValidate autoComplete='off'>
					<Box className='decline-img-section'>
						<img src={DeclineImage} alt={'decline'} />
					</Box>

					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							multiline
							rows={2}
							label='Add Message'
							placeholder='Type your message...'
							InputProps={{ 'aria-label': 'key result', disableUnderline: true }}
							fullWidth
						/>
					</Box>
				</form>
			</Box>
		</Box>
	);
};
