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
import { getChatBot } from '../../action/common';
import { Enums } from '../../config/enums';
import { useDispatch } from 'react-redux';

export const ChatBot: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openChatBot, setOpenChatBot] = useState<boolean>(false);
	const [chatBot, setChatBot] = useState<any>({});
	const dispatch = useDispatch();

	const handleOpenChatBot = () => {
		setOpenChatBot(true);
	};
	const handleCloseChatBot = () => {
		setOpenChatBot(false);
	};
	const chatBotResponse = async () => {
		console.log('effdfd');
		let data = {
			input: chatBot,
            client_id: '4DHtfy5kE69gyB3cfMr5Q'
		};
		const resp: any = await dispatch(getChatBot(data));
		if (resp && resp.data.status === Enums.STATUS_SUCCESS) {
		}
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
							onChange={(e)=> {
								setChatBot(e.target.value); }}
						/>
						<OKRButton className='submit-btn' text='Submit' handleClick={chatBotResponse}/>
					</DialogContentText>
					<DialogActions>
						<OKRButton handleClick={handleCloseChatBot} text='close' />
					</DialogActions>
				</DialogContent>
			</Dialog>
		</>
	);
};
