import React, { useState, useEffect } from 'react';
import { Box, Typography, Tooltip, List, ListItem, ListItemText, ListItemIcon } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import '../../styles/components/_chatBot.scss';
import { CommentIcon } from '../../config/svg/CommonSvg';

export const ChatBotHistory: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<Box className='chat-bot-history-sec'>
			<Typography variant='h2'>{t('historyLabel')}</Typography>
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
	);
};
