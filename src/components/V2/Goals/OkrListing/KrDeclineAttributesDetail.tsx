import React from 'react';
import { Avatar, Box, List, ListItem, TextField, Typography } from '@material-ui/core';
import DeclineImage from '../../../../images/decline-img.svg';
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
					<Box className='message-trail'>
						<Typography className='message-trail-label'>Message</Typography>
						<List className='message-trail-first-label' component='ul'>
							<ListItem className='first-label-row'>
								<Box className='user-message-info'>
									<Avatar alt='' src='test.jpg' className='user-img'>
										SG
									</Avatar>
									<Box className='user-info'>
										<Typography variant='h4'>Helen Jimmy</Typography>
										<Typography variant='body2'>Ethical Hacker Received on Jan 8</Typography>
									</Box>
								</Box>
								<Box className='user-message-description'>
									<Typography>
										Ac fermentum lectus mauris ultrices. Semper sit odio mi et. Malesuada elementum gravida diam et
										volutpat id. Urna sapien feugiat vestibulum amet.{' '}
									</Typography>
								</Box>
							</ListItem>
						</List>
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
