import React, { useState, useEffect } from 'react';
import { Box, Typography, Tooltip, List, ListItem, ListItemText, ListItemIcon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../styles/components/_chatBot.scss';
import { CommentIcon } from '../../config/svg/CommonSvg';
import { dateDifferenceInDays, getDueDays, getUserDetails } from '../../config/utils';
import moment from 'moment';
import NoHistoryImg from '../../images/add-user-img.svg';
import { AnimatedIcon } from '../Common/AnimatedIcon';
import { useDispatch } from 'react-redux';
import { getHistoryChatBot } from '../../action/common';
import { DefaultOrigin } from '../../config/constant';

export const ChatBotHistory: React.FC<any> = (props) => {
	const { showHistoryPrompt, historyToAdd, setHistoryToAdd } = props;
	const { t } = useTranslation();
	const [chatHistoryData, setChatHistoryData] = useState<any[]>([]);
	const dispatch = useDispatch();
	const [chatHistoryListData, setChatHistoryListData] = useState<any[]>([]);
	const userDetails = getUserDetails();

	useEffect(() => {
		chatBotResponse();
	}, []);
	useEffect(() => {
		if (historyToAdd) {
			let sortData: any = chatHistoryListData.map((element: any) => element);
			if (!sortData[0]) {
				sortData[0] = {};
				sortData[0].data = [];
			}
			sortData[0].data = [historyToAdd].concat(sortData[0].data);
			setChatHistoryListData(sortData);
			setHistoryToAdd(null);
		}
	}, [historyToAdd]);
	const sortHistoryData = (data: any[]) => {
		let sortData: any = [];
		const today = moment().startOf('day');
		data.forEach((element) => {
			const inputDate = moment(element.CreatedOn).startOf('day');
			let arrIndex = '1';
			if (inputDate.isSame(today, 'day')) {
				arrIndex = '0';
			}
			if (!sortData[arrIndex]) {
				sortData[arrIndex] = {};
				sortData[arrIndex].data = [];
			}
			sortData[arrIndex].data.push(element);
		});
		setChatHistoryListData(sortData);
	};
	const chatBotResponse = async () => {
		let data: any = {
			tenantid: 'UzKobEkelgKT6PuWqGg',
			subdomain: window.location.origin.indexOf('localhost') >= 0 ? DefaultOrigin : window.location.origin,
			useremailid: userDetails.emailId,
		};
		const response: any = await dispatch(getHistoryChatBot(data));
		console.log(response);
		if (response.status === 200) {
			sortHistoryData(response.data);
		}
	};
	const addToUI = (historyData: any) => {
		if (historyData.Chat) {
			let jsonData = JSON.parse(historyData.Chat);
			showHistoryPrompt({ ...historyData, chatData: jsonData });
		}
	};
	return (
		<Box className='chat-bot-history-sec'>
			<Typography variant='h2'>{t('historyLabel')}</Typography>
			<Box className='chat-bot-history-block'>
				{chatHistoryListData.length > 0 ? (
					chatHistoryListData.map((historyData: any, index: number) => {
						return (
							<Box className='chat-bot-history-list'>
								<Typography variant='h5'>{index === 0 ? 'Today' : 'Past 7 days'}</Typography>
								<List component='ul' disablePadding>
									{historyData?.data.map((history: any) => {
										return (
											<ListItem
												onClick={() => {
													addToUI(history);
												}}
											>
												<ListItemIcon>
													<CommentIcon />
												</ListItemIcon>
												<Tooltip arrow title={history.ChatTitle}>
													<ListItemText>{history.ChatTitle}</ListItemText>
												</Tooltip>
											</ListItem>
										);
									})}
								</List>
							</Box>
						);
					})
				) : (
					<Box className='no-history-area'>
						<Typography variant='h4'>{t('noHistory')}</Typography>
						<Typography variant='body2'>{t('conversationHistoryMsg')}</Typography>
						<AnimatedIcon
							className='no-history-img'
							width='157'
							type='image/svg+xml'
							alt='No History'
							imagePath={NoHistoryImg}
						/>
					</Box>
				)}
			</Box>
		</Box>
	);
};
