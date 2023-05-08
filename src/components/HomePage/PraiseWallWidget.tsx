import React, { useEffect } from 'react';
import {
	Avatar,
	Badge,
	Box,
	Checkbox,
	Collapse,
	List,
	ListItem,
	ListItemText,
	Tooltip,
	Typography,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../Common/OKRButton';
import { CommentIcon, LikeIcon } from '../../config/svg/CommonSvg';

export const PraiseWallWidget: React.FC<any> = (props: any) => {
	const { t } = useTranslation();

	return (
		<Box className='dashboard-praise-wall-widget white-box'>
			<Box className='dashboard-widget-head'>
				<Typography variant='h6'>{t('praiseWallLevel')}</Typography>
				<OKRButton className='btn-link-type1 ' text={`${t('All posts')} `} />
			</Box>
			<Box className='praise-wall-widget-content'>
				<Box className='recog-posts-list-area'>
					<Box className='recog-post-list'>
						<Box className='recog-user-info'>
							<Box className='user-img'>
								<Avatar className='common-avatar' />
							</Box>
						</Box>
						<Box className='recog-post-box'>
							<Box className='recog-post-box-inner'>
								<Box className='recog-post-head'>
									<Box className='recog-post-head-left'>
										<Box className='recog-post-head-left-top'>
											<List className='recog-post-users' disablePadding>
												<ListItem>Aashish Juyal, Navin Pratap Senger + 2 Others</ListItem>
											</List>
										</Box>
										<Box className='recog-post-head-left-bottom'>
											<Typography variant='h6' className='font-weight-normal'>
												{t('recognizedBy')}: &nbsp; Pankaj Madhusudan Kotalwar
											</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												Minutes ago
											</Typography>
										</Box>
									</Box>
									<Box className='recog-post-head-right'></Box>
								</Box>
								<Box className='recog-post-content long-text'>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src='' alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Rising Star</Typography>
									</Box>
									<Typography variant='h5' className='font-weight-normal'>
										Test
									</Typography>
								</Box>
								<Box className='recog-post-footer'>
									<Box className='recog-post-actions-left'>
										<OKRButton className='like-btn' icon={<LikeIcon />} />

										<OKRButton className='comment-btn' icon={<CommentIcon />} text={t('commentLabel')} />
									</Box>
									<Box className='recog-post-actions-right'>
										<List disablePadding>
											<ListItem>
												<ListItemText primary={`5 ${t('likedLevel')}`} />
											</ListItem>

											<ListItem>
												<OKRButton text={`${t('commentsLabel')}`} />
											</ListItem>
										</List>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='recog-post-list'>
						<Box className='recog-user-info'>
							<Box className='user-img'>
								<Avatar className='common-avatar' />
							</Box>
						</Box>
						<Box className='recog-post-box'>
							<Box className='recog-post-box-inner'>
								<Box className='recog-post-head'>
									<Box className='recog-post-head-left'>
										<Box className='recog-post-head-left-top'>
											<List className='recog-post-users' disablePadding>
												<ListItem>Smrita Gupta, Alok Parhi + 2 Others</ListItem>
											</List>
										</Box>
										<Box className='recog-post-head-left-bottom'>
											<Typography variant='h6' className='font-weight-normal'>
												{t('recognizedBy')}: &nbsp; Pankaj Madhusudan Kotalwar
											</Typography>
											<Typography variant='h6' className='font-weight-normal'>
												Minutes ago
											</Typography>
										</Box>
									</Box>
									<Box className='recog-post-head-right'></Box>
								</Box>
								<Box className='recog-post-content long-text'>
									<Box className='recognize-badge-box'>
										<Box className='recognize-badge-icon'>
											<Badge
												anchorOrigin={{
													vertical: 'bottom',
													horizontal: 'right',
												}}
												className={'badge-anchor-bottom'}
											>
												<img src='' alt='' />
											</Badge>
										</Box>
										<Typography variant='h6'>Rising Star</Typography>
									</Box>
									<Typography variant='h5' className='font-weight-normal'>
										Test
									</Typography>
								</Box>
								<Box className='recog-post-footer'>
									<Box className='recog-post-actions-left'>
										<OKRButton className='like-btn' icon={<LikeIcon />} />

										<OKRButton className='comment-btn' icon={<CommentIcon />} text={t('commentLabel')} />
									</Box>
									<Box className='recog-post-actions-right'>
										<List disablePadding>
											<ListItem>
												<ListItemText primary={`5 ${t('likedLevel')}`} />
											</ListItem>

											<ListItem>
												<OKRButton text={`${t('commentsLabel')}`} />
											</ListItem>
										</List>
									</Box>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
