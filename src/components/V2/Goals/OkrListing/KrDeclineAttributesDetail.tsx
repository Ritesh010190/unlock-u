import React from 'react';
import { Box, TextField } from '@material-ui/core';
import DeclineImage from '../../../../images/decline.svg';
import { AnimatedIcon } from '../../../Common/AnimatedIcon';
export const KrDeclineAttributesDetail: React.FC<any> = (props) => {
	const { declineMessage, setDeclineMessage } = props;
	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-decline-form' noValidate autoComplete='off'>
					<Box className='decline-img-section'>
						<AnimatedIcon className='' width='358' type='image/svg+xml' alt='Decline' imagePath={DeclineImage} />
					</Box>
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value={declineMessage}
							multiline
							rows={2}
							label='Add Message'
							placeholder='Type your message...'
							InputProps={{ 'aria-label': 'Type your message...', disableUnderline: true }}
							onChange={(event: any) => setDeclineMessage(event?.target?.value)}
							fullWidth
						/>
					</Box>
				</form>
			</Box>
		</Box>
	);
};
