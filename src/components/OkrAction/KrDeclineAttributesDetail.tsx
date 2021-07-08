import React, { useCallback, useEffect, useState } from 'react';
import { Avatar, Box, List, ListItem, TextField, Typography } from '@material-ui/core';
import DeclineImage from '../../images/decline-img.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { getFullName, getMonthDate, getRandomBackgroundColor, getRandomColor, getUserName } from '../../config/utils';

export const KrDeclineAttributesDetail: React.FC<any> = (props) => {
	const { declineMessage, setDeclineMessage, okr, kr } = props;
	const [sourceContributor, setSourceContributor] = useState<any>();

	useEffect(() => {
		const { contributors } = kr;
		if (contributors) {
			const sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			setSourceContributor(sourceData);
		} else {
			const { contributors } = okr;
			const sourceData = contributors && contributors.length > 0 && contributors.find((item: any) => item.isSource);
			setSourceContributor(sourceData);
		}
	}, [okr, kr]);

	const callbackRef = useCallback((inputElement) => {
		setTimeout(() => {
			if (inputElement) {
				inputElement.value = '';
				inputElement.focus();
			}
		}, 100);
	}, []);

	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>
				<form className='okr-attributes-form kr-decline-form' noValidate autoComplete='off'>
					<Box className='decline-img-section'>
						<AnimatedIcon className='' width='358' type='image/svg+xml' alt='Decline' imagePath={DeclineImage} />
					</Box>
					{sourceContributor && sourceContributor?.krAssignerMessage && (
						<Box className='message-trail'>
							<Typography className='message-trail-label'>Message</Typography>
							<List className='message-trail-first-label' component='ul'>
								<ListItem className='first-label-row'>
									<Box className='user-message-info'>
										{sourceContributor?.imagePath ? (
											<Avatar
												alt={getFullName(sourceContributor)}
												src={sourceContributor?.imagePath}
												className='user-img'
											/>
										) : (
											<Avatar
												className='user-img'
												style={{
													backgroundColor: getRandomBackgroundColor(sourceContributor?.backGroundColorCode),
													color: getRandomColor(sourceContributor?.colorCode),
												}}
											>
												{getUserName(sourceContributor)}
											</Avatar>
										)}
										<Box className='user-info'>
											<Typography variant='h4'>{getFullName(sourceContributor)}</Typography>
											<Typography variant='body2'>{`${sourceContributor?.designation}`}</Typography>
											<Typography variant='body2'>{`Received on ${getMonthDate(
												sourceContributor?.createdOnAssigner || new Date()
											)}`}</Typography>
										</Box>
									</Box>
									<Box className='user-message-description'>
										<Typography>{sourceContributor?.krAssignerMessage}</Typography>
									</Box>
								</ListItem>
							</List>
						</Box>
					)}
					<Box className='kr-field-row'>
						<TextField
							className='kr-text-field'
							value={declineMessage}
							multiline
							rows={2}
							inputRef={callbackRef}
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
