import React, { useState, useEffect } from 'react';
import {
	Box,
	Dialog,
	DialogActions,
	DialogContent,
	Avatar,
	Slide,
	TextField,
	Typography,
	Tooltip,
	List,
	ListItem,
	ListItemText,
	ListItemIcon,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { DownloadIcon, SendIcon } from '../../config/svg/CommonSvgIcon';
import ChatBotIcon from '../../images/chatbot_blink.svg';
import ChatBotResponseLoader from '../../images/chatbot-response-loader.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { CancelIcon } from '../../config/svg/Action';
import '../../styles/components/_chatBot.scss';
import unlockAiChatbotLogo from '../../images/AI-chatbot-logo.svg';

import { getChatBot } from '../../action/common';
import { Enums } from '../../config/enums';
import { useDispatch } from 'react-redux';
import { getUserDetails, getUserName } from '../../config/utils';
import AddUserImg from '../../images/add-user-img.svg';
import { getLocalStorageItem } from '../../services/StorageService';
import { CommentIcon } from '../../config/svg/CommonSvg';
import { downloadFile } from '../../action/myGoal';

export const ChatBot: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [openChatBot, setOpenChatBot] = useState<boolean>(false);
	const [chatBot, setChatBot] = useState<any>('');
	const dispatch = useDispatch();
	const [chatData, setChatData] = useState<any[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const userDetails = getUserDetails();
	const tenantData = JSON.parse(getLocalStorageItem('TenantData') || '{}');
	const boxArray: string[] = [
		'Improve sale revenue give me 5 case studies',
		'Find the case study of Rolls Royce export control process',
		'Examples of most important KPIs for product team',
	];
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
	const defaultQuery = (queryString: string) => {
		chatBotResponse(queryString);
	};
	const chatBotResponse = async (queryString = '') => {
		setChatBot('');
		scrollTo('chatbot-scroll');
		let chatString = queryString ? queryString : chatBot;
		if (chatString !== '') {
			let chatDataCopy = chatData.map((element: any) => element);
			chatDataCopy.push({
				query: chatString,
				response: '',
				files: [],
			});
			setChatData(chatDataCopy);
			setLoading(true);
			let data = {
				input: chatString,
				client_id: 'UzKobEkelgKT6PuWqGg',
			};
			const resp: any = await dispatch(getChatBot(data));
			if (chatDataCopy[chatDataCopy.length - 1]) {
				let responseText = resp.data.data.response;
				if (responseText.startsWith('\n')) {
					responseText = responseText.replace(/\n/, '');
				}
				chatDataCopy[chatDataCopy.length - 1].response = responseText.replace(/\n/g, '<br />');
				chatDataCopy[chatDataCopy.length - 1].files = resp.data.data.filename ? resp.data.data.filename : [];
			}
			setLoading(false);
			setChatData(chatDataCopy);
		}
	};
	const scrollTo = (elementId: string) => {
		setTimeout(function () {
			let element = document.getElementById(elementId);
			let topPos = element?.offsetTop;
			topPos = topPos ? topPos - 50 : 0;
			if (element) {
				element.scrollIntoView({ behavior: 'smooth' });
				//window.scroll({ top: topPos, behavior: 'smooth' });
			}
		}, 300);
	};

	const handleDownloadChatBotFile = async (fileData: any) => {
		try {
			const response: any = await dispatch(downloadFile(fileData.filepath));
			if (response) {
				const defaultName = fileData.filename;
				const url = window.URL.createObjectURL(new Blob([response.data]));
				const link = document.createElement('a');
				link.href = url;
				const filenameRegex = /filename[^;=\n]*=((['"]).*?\2|[^;\n]*)/;
				const matches = filenameRegex.exec(response.headers['content-disposition']);
				link.setAttribute('download', matches && matches.length > 0 ? matches[1] : defaultName);
				document.body.appendChild(link);
				link.click();
				document.body.removeChild(link);
			}
		} catch (error) {
			console.error(error);
		}
	};

	return (
		<>
			{tenantData?.isChatBotAllowed && (
				<>
					{!openChatBot && (
						<Box className='chat-bot-btn-box'>
							<Tooltip title='Hello, how can I help you?' placement='left' arrow>
								<span className='chat-bot-btn-layer' onClick={handleOpenChatBot}></span>
							</Tooltip>
							<OKRButton
								className='chat-bot-btn'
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
						</Box>
					)}
					<Dialog
						className='chat-bot-modal'
						open={openChatBot}
						onClose={handleCloseChatBot}
						aria-labelledby='chatbot-dialog'
						TransitionComponent={Slide}
						transitionDuration={{ enter: 500, exit: 800 }}
					>
						<DialogContent>
							<Box className='chat-bot-modal-content'>
								<Box className='chat-bot-modal-content-left'>
									<Box className='chat-bot-response-area'>
										{chatData.length === 0 ? (
											<Box className='welcome-content'>
												<Box className='welcome-content-top'>
													<AnimatedIcon
														className='chat-bot-img'
														width='170'
														type='image/svg+xml'
														alt='No user'
														imagePath={unlockAiChatbotLogo}
													/>
													<Typography variant='h2' component='h2'>
														{t(
															'Hello ' + userDetails.firstName + ' I am Ubot, the assistant. How can I help you today?'
														)}
													</Typography>
												</Box>
												<Box className='welcome-content-bottom'>
													{boxArray.map((data) => {
														return (
															<Box
																className='hint-box'
																onClick={(e) => {
																	defaultQuery(data);
																}}
															>
																<Typography>{data}</Typography>
															</Box>
														);
													})}
												</Box>
											</Box>
										) : (
											chatData.map((chat: any) => {
												return (
													<>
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
														<Box className='generated-response-box'>
															<AnimatedIcon
																className='chat-bot-img'
																width='24'
																type='image/svg+xml'
																alt='No user'
																imagePath={ChatBotIcon}
															/>
															{chat.response ? (
																<Box>
																	<Box
																		className='generated-response-content'
																		dangerouslySetInnerHTML={{ __html: chat.response }}
																	></Box>
																	{chat.files && chat.files.length > 0 && (
																		<Box className='generated-response-reference'>
																			<Typography variant='h6'>References ({chat.files.length})</Typography>
																			<List component='ul' className='reference-list' disablePadding>
																				{chat.files.map((fileData: any, index: number) => {
																					return (
																						<ListItem>
																							<ListItemText>
																								<span className='ref-num'>{index + 1}</span> {fileData.filename}
																							</ListItemText>
																							<ListItemIcon
																								onClick={() => {
																									handleDownloadChatBotFile(fileData);
																								}}
																							>
																								<DownloadIcon />
																							</ListItemIcon>
																						</ListItem>
																					);
																				})}
																			</List>
																		</Box>
																	)}
																</Box>
															) : loading ? (
																<Box className='response-loader-img'>
																	<AnimatedIcon
																		className='chat-bot-response-loader'
																		width='50'
																		type='image/svg+xml'
																		alt='Loading Response'
																		imagePath={ChatBotResponseLoader}
																	/>
																</Box>
															) : (
																''
															)}
														</Box>
													</>
												);
											})
										)}
										<div id='chatbot-scroll'></div>
									</Box>
									<Box className='chat-bot-query-sec'>
										<TextField
											className='user-chat-field'
											id='user-chat-field'
											placeholder={t('Tell me what you want?')}
											value={chatBot}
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
										<OKRButton
											className='submit-btn'
											title='Submit'
											handleClick={() => {
												chatBotResponse();
											}}
											icon={<SendIcon />}
										/>
									</Box>
								</Box>
								<Box className='chat-bot-modal-content-right'>
									<Box className='chat-bot-history-sec'>
										<Typography variant='h2'>History</Typography>
										<Box className='chat-bot-history-block'>
											<Box className='chat-bot-history-list'>
												<Typography variant='h5'>Today</Typography>
												<List component='ul' disablePadding>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 1 Test 1 Test 1 Test 1 Test 1 Test 1'>
															<ListItemText>Test 1 Test 1 Test 1 Test 1 Test 1 Test 1</ListItemText>
														</Tooltip>
													</ListItem>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 2'>
															<ListItemText>Test 2</ListItemText>
														</Tooltip>
													</ListItem>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 3'>
															<ListItemText>Test 3</ListItemText>
														</Tooltip>
													</ListItem>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 4'>
															<ListItemText>Test 4</ListItemText>
														</Tooltip>
													</ListItem>
												</List>
											</Box>
											<Box className='chat-bot-history-list'>
												<Typography variant='h5'>Past 7 days</Typography>
												<List component='ul' disablePadding>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 1 Test 1 Test 1 Test 1 Test 1 Test 1'>
															<ListItemText>Test 1 Test 1 Test 1 Test 1 Test 1 Test 1</ListItemText>
														</Tooltip>
													</ListItem>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 2'>
															<ListItemText>Test 2</ListItemText>
														</Tooltip>
													</ListItem>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 3'>
															<ListItemText>Test 3</ListItemText>
														</Tooltip>
													</ListItem>
													<ListItem>
														<ListItemIcon>
															<CommentIcon />
														</ListItemIcon>
														<Tooltip arrow title='Test 4'>
															<ListItemText>Test 4</ListItemText>
														</Tooltip>
													</ListItem>
												</List>
											</Box>
										</Box>
									</Box>
								</Box>
							</Box>
						</DialogContent>
						<DialogActions>
							<OKRButton handleClick={handleCloseChatBot} title='Close' icon={<CancelIcon />} />
						</DialogActions>
					</Dialog>{' '}
				</>
			)}
		</>
	);
};

export default ChatBot;
