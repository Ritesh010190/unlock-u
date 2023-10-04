import React, { useState, useEffect } from 'react';
import { Box, Dialog, DialogActions, DialogContent, Avatar, Slide, TextField, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { AddIconBlue } from '../../config/svg/CommonSvgIcon';
import ChatBotIcon from '../../images/chatbot_blink.svg';
import ChatBotResponseLoader from '../../images/chatbot-response-loader.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { CancelIcon } from '../../config/svg/Action';
import '../../styles/components/_chatBot.scss';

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
			chatDataCopy.push({
				query: chatBot,
				response: '',
			});
			setChatData(chatDataCopy);
			setLoading(true);
			let data = {
				input: chatBot,
				client_id: '4DHtfy5kE69gyB3cfMr5Q',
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
					{/* <OKRButton className='btn-link' text='New Chat' icon={<AddIconBlue />} /> */}
					<Box className='chat-bot-modal-content'>
						{chatData.length === 0 ? (
							<>Welcome</>
						) : (
							chatData.map((chat: any) => {
								return (
									<Box>
										<Box className='asked-query-info'>
											<Box className='asked-query-content'>{chat.query}</Box>
											<Box className='asked-user-avatar'>
												{userDetails &&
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
													))}
											</Box>
										</Box>
										{loading ? (
											<Box className='response-loader-box'>
												<AnimatedIcon
													className='chat-bot-img'
													width='24'
													type='image/svg+xml'
													alt='No user'
													imagePath={ChatBotIcon}
												/>
												<Box className='response-loader-img'>
													<AnimatedIcon
														className='chat-bot-response-loader'
														width='50'
														type='image/svg+xml'
														alt='Loading Response'
														imagePath={ChatBotResponseLoader}
													/>
												</Box>
											</Box>
										) : (
											<Box className='generated-response-box'>
												<AnimatedIcon
													className='chat-bot-img'
													width='24'
													type='image/svg+xml'
													alt='No user'
													imagePath={ChatBotIcon}
												/>
												{chat.response && <Box className='generated-response-content'>{chat.response}</Box>}
											</Box>
										)}
									</Box>
								);
							})
						)}
						<Box className='chat-bot-query-sec'>
							<TextField
								className='user-chat-field'
								id='user-chat-field'
								placeholder={t('Tell me what you want')}
								fullWidth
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
						</Box>
					</Box>
				</DialogContent>
				<DialogActions>
					<OKRButton handleClick={handleCloseChatBot} title='Close' icon={<CancelIcon />} />
				</DialogActions>
				{/* {chatData.length === 0 ? (
					<>welcome</>
				) : (
					chatData.map((chat: any) => {
						return (
							<Box className='chat-box-container'>
								<Box className='rightAlign'>
									{chat.query}{' '}
									{userDetails &&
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
										))}
								</Box>
								{chat.response && <Box className='leftAlign'>{chat.response}</Box>}
							</Box>
						);
					})
				)} */}
			</Dialog>
		</>
	);
};

export default ChatBot;
