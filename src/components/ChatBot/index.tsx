import React, { useState } from 'react';
import {
	Box,
	Dialog,
	DialogActions,
	DialogContent,
	DialogContentText,
	Slide,
	TextField,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';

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
			<OKRButton handleClick={handleOpenChatBot} text='Open ChatBot' />

			<Dialog
				className='chat-bot-modal'
				open={openChatBot}
				onClose={handleCloseChatBot}
				aria-labelledby='chatbot-dialog'
				TransitionComponent={Slide}
				transitionDuration={{ enter: 500, exit: 800 }}
				PaperProps={{
					style: {
						transform: openChatBot ? 'translateX(0)' : 'translateX(100%)',
					},
				}}
			>
				<DialogContent>
					<DialogContentText>
						<TextField
							className='user-chat-field'
							id='user-chat-field'
							placeholder={t('Type your query')}
							fullWidth
							inputProps={{
								'aria-label': 'Chat',
							}}
						/>
						<OKRButton className='submit-btn' text='Submit' />
					</DialogContentText>
					<DialogActions>
						<OKRButton handleClick={handleCloseChatBot} text='close' />
					</DialogActions>
				</DialogContent>
			</Dialog>
		</>
	);
};
