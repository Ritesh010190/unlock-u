import React, { useState } from 'react';
import { Box, Dialog, DialogActions, DialogContent, Avatar, Slide, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { AddIconBlue } from '../../config/svg/CommonSvgIcon';
import ChatBotIcon from '../../images/chatbot_blink.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { CancelIcon } from '../../config/svg/Action';
import '../../styles/components/_chatBot.scss';

export const ChatBot: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openChatBot, setOpenChatBot] = useState<boolean>(false);

	const handleOpenChatBot = () => {
		setOpenChatBot(true);
	};
	const handleCloseChatBot = () => {
		setOpenChatBot(false);
	};
	return (
		<>
			<OKRButton
				className='chat-bot-btn'
				handleClick={handleOpenChatBot}
				title='Open ChatBot'
				icon={
					<AnimatedIcon
						className='chat-bot-img'
						width='24'
						type='image/svg+xml'
						alt='No user'
						imagePath={ChatBotIcon}
					/>
				}
			/>
			<Dialog
				className='chat-bot-modal'
				open={true}
				onClose={handleCloseChatBot}
				aria-labelledby='chatbot-dialog'
				TransitionComponent={Slide}
				transitionDuration={{ enter: 500, exit: 800 }}
				// PaperProps={{
				// 	style: {
				// 		transform: openChatBot ? 'translateX(0)' : 'translateX(100%)',
				// 	},
				// }}
			>
				<DialogContent>
					<OKRButton className='btn-link' text='New Chat' icon={<AddIconBlue />} />
					<Box className='chat-bot-modal-content'>
						<Box className='asked-query-info'>
							<Box className='asked-query-content'>
								Please come up with the example of questions while first interaction with the client before the project
								start.
							</Box>
							<Box className='asked-user-avatar'>
								<Avatar />
							</Box>
						</Box>
						<Box className='generated-response-box'>
							<AnimatedIcon
								className='chat-bot-img'
								width='24'
								type='image/svg+xml'
								alt='No user'
								imagePath={ChatBotIcon}
							/>
							<Box className='generated-response-content'>
								Certainly! When interacting with a client for the first time before starting a project, it's essential
								to gather as much information as possible to understand their needs, goals, and expectations. Here are
								some example questions you can ask:
							</Box>
						</Box>
						<Box className='chat-bot-query-sec'>
							<TextField
								className='user-chat-field'
								id='user-chat-field'
								placeholder={t('Tell me what you want')}
								fullWidth
								inputProps={{
									'aria-label': 'Chat',
								}}
							/>
							<OKRButton className='submit-btn' text='Submit' />
						</Box>
					</Box>
					<DialogActions>
						<OKRButton handleClick={handleCloseChatBot} title='Close' icon={<CancelIcon />} />
					</DialogActions>
				</DialogContent>
			</Dialog>
		</>
	);
};
