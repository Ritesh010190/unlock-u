import React, { useEffect, useState } from 'react';
import {
	Avatar,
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
import { getUserDetails, getUserName } from '../../config/utils';

export const ChatBot: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openChatBot, setOpenChatBot] = useState<boolean>(false);
	const [chatBot, setChatBot] = useState<any>('');
	const dispatch = useDispatch();
	const [chatData, setChatData] = useState<any[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const userDetails = getUserDetails();

	useEffect(() => {
		setChatBot('');
		setChatData([]);
	}, [openChatBot]);

	const handleOpenChatBot = () => {
		setOpenChatBot(true);
	};
	const handleCloseChatBot = () => {
		setOpenChatBot(false);
	};
	const chatBotResponse = async () => {
		if (chatBot !== '') {
			let chatDataCopy = chatData.map((element: any) => element);
			chatDataCopy.push(
				{
					query: chatBot,
					response: ''
				}
			);
			setChatData(chatDataCopy);
			setLoading(true);
			let data = {
				input: chatBot,
				client_id: '4DHtfy5kE69gyB3cfMr5Q'
			};
			const resp: any = await dispatch(getChatBot(data));
			if (chatDataCopy[chatDataCopy.length - 1]) {
				chatDataCopy[chatDataCopy.length - 1].response = resp.data.response;
			}
			setLoading(false);
			setChatData(chatDataCopy);
			setChatBot('');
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
							value={chatBot}
							inputProps={{
								'aria-label': 'Chat',
							}}
							onChange={(e) => {
								setChatBot(e.target.value);
							}}
							onKeyDown={(e: any) => {
								if (e.key === 'Enter') {
									chatBotResponse();
								}
							}}
						/>
						<OKRButton className='submit-btn' text='Submit' handleClick={chatBotResponse} />
					</DialogContentText>
					<DialogActions>
						<OKRButton handleClick={handleCloseChatBot} text='close' />
					</DialogActions>
					{chatData.length === 0 ? <>welcome</> :
						chatData.map((chat: any) => {
							return <Box className='chat-box-container'>
								<Box className='rightAlign'>{chat.query} {userDetails &&
									(userDetails.imagePath || userDetails.image ? (
										<Avatar
											className='contributor-owner'
											key={`user-icon-${userDetails.employeeId}`}
											alt={`${userDetails.firstName} ${userDetails.lastName}`}
											src={userDetails.imagePath || userDetails.image || ''}
										/>
									) : (
										<Avatar className='contributor-owner' key={`user-icon-${userDetails.employeeId}`}>
											{getUserName({
												firstName: userDetails.firstName || '',
												lastName: userDetails.lastName || '',
												fullName: userDetails.fullName || '',
											})}
										</Avatar>
									))}</Box>
								{chat.response && <Box className='leftAlign'>{chat.response}</Box>}
							</Box>
						})
					}
					{loading && '...Loading'}
				</DialogContent>
			</Dialog>
		</>
	);
};

export default ChatBot;