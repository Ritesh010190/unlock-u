import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import ConversationImg from '../../../../../images/no-found-conversation.svg';
import { Avatar, Box, Chip, List, ListItem, ListItemAvatar, ListItemText, Typography } from '@material-ui/core';
import { KebabIcon, LikeFilledIcon, LikeIcon } from '../../../../../config/svg/CommonSvg';
import { OKRButton } from '../../../../Common/OKRButton';
import { ReadMore } from '../ReadMore';
import { DeleteIcon, EditIcon } from '../../../../Admin/svg/CommonSvgIcon';
import { PopperMenu } from '../../../../Admin/CommonComponent/PopperMenu';
import { AddText } from '../AddText';

export const Conversations: React.FC<any> = (props) => {
	const { tabSelected, okr, type, kr, placeholderText } = props;
	const [showEditor, setShowEditor] = React.useState(false);
	const [anchorEl, setAnchorEl] = React.useState(null);
	const [open, setOpen] = React.useState<boolean>(false);
	const { t } = useTranslation();
	const handleClick = (event: any) => {
		setAnchorEl(anchorEl ? null : event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setAnchorEl(null);
		setOpen(false);
	};

	return (
		<>
			<Box className='cfr-tab-inner-head'>
				<AddText
					{...props}
					tabSelected={tabSelected}
					showEditor={showEditor}
					setShowEditor={setShowEditor}
					showAvatar={true}
					placeholderText={t('conversationPlaceholdarText')}
					setEditorText={() => {}}
					editorText={''}
					imageList={[]}
				/>
				<Box className='count-head'>
					<Typography variant='body2'>0 {t('commentsLabel')}</Typography>
				</Box>
			</Box>
			<Box className='tab-panel-inner '>
				{/*added class when no record 'no-record-available'*/}
				{/* <NoRecord
					{...props}
					noRecordHead={t('noConversationHead')}
					noRecordMsg={t('noConversationMsg')}
					noRecordImg={ConversationImg}
				/> */}
				<List className='cfr-list comment-list' disablePadding>
					<ListItem className='highlight'>
						<Avatar key={`user-avtar`} src={''}>
							SG
						</Avatar>
						<Box className='comment-section'>
							<Box className='cfr-list-inner'>
								<Box className='cfr-list-content'>
									<Typography className='author-name'>Natalie Smith</Typography>
									<Box className='timestamp'>
										<Typography variant='body2'>Just Now</Typography>
										{/* <Typography variant='body2'>{t('editedLabel')}</Typography> */}
									</Box>
									<Box className='collapse-content'>
										<ReadMore
											text={
												<>
													<a href='#'>@Darlene</a> uses this <em>analogy</em> to express how the Key Results of senior
													colleagues become the Objectives of those under them. <strong>Obj</strong> are defined as what
													you want to achieve; these outcomes<p>should</p> be expressed in a <i>strong</i>, motivating{' '}
													<u>way</u>
													.uses this analogy to express how the Key Results of senior colleagues become the Objectives
													of those under them. Obj are defined as what you want to achieve; these outcomes should be
													expressed in a strong, motivating way.
													<ul>
														<li>sdas</li>
														<li>sdas</li>
													</ul>{' '}
													<ol>
														<li>sdas</li>
														<li>sdas</li>
													</ol>
													<h1>sd</h1>
													<h2>sdasd</h2>
													<h3>sdasd</h3>
													<h4>sdasd</h4>
													<h5>sdasd</h5>
													<blockquote>express how the Key</blockquote>
												</>
											}
										/>
									</Box>
									<Chip className={'progress-notes'} label={t('progressNoteLabel')} />
								</Box>
								<OKRButton
									className={`menu-btn ${open ? 'active' : ''}`}
									handleClick={handleClick}
									icon={<KebabIcon />}
								/>
							</Box>
							<OKRButton className={`like-btn`} text={'7'} icon={<LikeIcon />} />
						</Box>
					</ListItem>
					<ListItem>
						<Avatar key={`user-avtar`} src={''}>
							SG
						</Avatar>
						<Box className='comment-section'>
							<Box className='cfr-list-inner'>
								<Box className='cfr-list-content'>
									<Typography className='author-name'>Sascha Raabe</Typography>
									<Box className='timestamp'>
										<Typography variant='body2'>
											Mar 4, 2022 <span>10:18</span>
										</Typography>
										<Typography variant='body2'>{t('editedLabel')}</Typography>
									</Box>
									<Box className='collapse-content'>
										<ReadMore
											text={
												<>
													This OKR is a guide to help every person involved in the process work on the right thing at
													the right time. It gives clarity to what the company’s most imp., objectives are and, better
													yet, fits within their new mission statement.
												</>
											}
										/>
									</Box>
									<Chip className={'progress-notes'} label={t('progressNoteLabel')} />
								</Box>
								<OKRButton
									className={`menu-btn ${open ? 'active' : ''}`}
									handleClick={handleClick}
									icon={<KebabIcon />}
								/>
							</Box>
							<OKRButton className={`like-btn`} text={'7'} icon={<LikeFilledIcon />} />
						</Box>
					</ListItem>
				</List>
				<List className='load-more-ul comment-load-more' disablePadding>
					<ListItem className='load-more'>
						<OKRButton className={`load-more-btn`} text={t('loadMore')} />
					</ListItem>
				</List>
				<PopperMenu
					anchorEl={anchorEl}
					open={open}
					handleClose={handleClose}
					popperClassName={'popper-menu popper-menu-type2 popper-cfr-menu'}
					{...props}
					children={
						<>
							<ListItem>
								<ListItemAvatar>
									<EditIcon />
								</ListItemAvatar>
								<ListItemText primary={t('editCommentLabel')} />
							</ListItem>
							<ListItem>
								<ListItemAvatar>
									<DeleteIcon />
								</ListItemAvatar>
								<ListItemText primary={t('delete')} />
							</ListItem>
						</>
					}
				></PopperMenu>
			</Box>
		</>
	);
};
