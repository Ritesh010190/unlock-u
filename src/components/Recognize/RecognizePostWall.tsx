import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Avatar,
	Box,
	Collapse,
	FormControlLabel,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Switch,
	Typography,
} from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { OKRButton } from '../Common/OKRButton';
import { PopperMenu } from '../Admin/CommonComponent/PopperMenu';
import { CommentIcon, DeleteIcon, EditIcon, LikeFilledIcon, LikeIcon } from '../../config/svg/CommonSvg';
import { OKRPopper } from '../Common/OKRPopper';
import rockStar from '../../images/rockstar.svg';

export const RecognizePostWall = (props: any) => {
	const { t } = useTranslation();
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const [anchorEl, setAnchorEl] = useState<any>(null);
	const [open, setOpen] = useState<boolean>(false);
	const [checked, setChecked] = useState(false);
	const handleOpen = (event: any) => {
		setAnchorEl(event.currentTarget);
		setOpen(true);
	};
	const handleClose = () => {
		setOpen(false);
		setAnchorEl(null);
	};
	const handleCloseMenu = () => {
		setAnchorEl(null);
	};
	const handleChange = () => {
		setChecked((prev) => !prev);
	};
	return (
		<>
			<Box className='my-post-filter-actions'>
				<Box className='my-post-switch'>
					<FormControlLabel
						control={<Switch name='isMyPostFilter' />}
						label={t('myPostsLevel')}
						labelPlacement='start'
					/>
				</Box>
			</Box>
			<Box className='recog-posts-list-area'>
				<Box className='recog-post-list'>
					<Box className='recog-user-info'>
						<Box className='user-img'>
							<Avatar />
						</Box>
					</Box>
					<Box className='recog-post-box'>
						<Box className='recog-post-box-inner'>
							<Box className='recog-post-head'>
								<Box className='recog-post-head-left'>
									<Typography>Cameron Williamson</Typography>
									<Typography variant='h6' className='font-weight-normal'>
										Yesterday 13:52
									</Typography>
								</Box>
								<Box className='recog-post-head-right'>
									<PopperMenu
										popperClassName={'popper-menu recog-post-popper-menu'}
										anchorEl={anchorEl}
										handleClose={handleCloseMenu}
										includeKebabMenu={true}
										menuClicked={popperMenuClicked}
										setPopperMenuClicked={setPopperMenuClicked}
										{...props}
										children={
											<>
												<ListItem>
													<ListItemAvatar>
														<EditIcon />
													</ListItemAvatar>
													<ListItemText primary={t('editLabel')} />
												</ListItem>

												<ListItem>
													<ListItemAvatar>
														<DeleteIcon />
													</ListItemAvatar>
													<ListItemText primary={t('delete')} />
												</ListItem>
											</>
										}
									/>
								</Box>
							</Box>
							<Box className='recog-post-content'>
								<img className='post-with-badge' alt='Rockstar' src={rockStar} />
								<Typography variant='h5' className='font-weight-normal'>
									I want to thank you for always being willing to go the extra mile to deliver impeccable work. You are
									always proactive, accountable for your work, and willing to support those around you when needed.
								</Typography>
							</Box>
							<Box className='recog-post-footer'>
								<Box className='recog-post-actions-left'>
									<OKRButton className='like-btn' icon={<LikeIcon />} />
									<OKRButton className='like-btn' icon={<LikeFilledIcon />} />
									<OKRButton
										className='comment-btn'
										icon={<CommentIcon />}
										text={t('commentLabel')}
										handleClick={handleChange}
									/>
								</Box>
								<Box className='recog-post-actions-right'>
									<List disablePadding>
										<ListItem
											aria-owns={open ? 'mouse-over-popover' : undefined}
											aria-haspopup='true'
											onMouseOver={handleOpen}
											onMouseLeave={handleClose}
										>
											<ListItemText primary={`7 ${t('likedLevel')}`} />
										</ListItem>
										<ListItem>
											<ListItemText primary={`10 ${t('commentsLabel')}`} />
										</ListItem>
									</List>
									{open && (
										<OKRPopper
											{...props}
											children={
												<>
													<List>
														<ListItem>
															<Box className='user-info'>
																<Box className='user-img'>
																	<Avatar className='avatar-default'>RS</Avatar>
																</Box>
																<Box className='user-info-details'>
																	<Typography>Ritesh Shrivastava</Typography>
																	<Typography variant='h6'>Designation</Typography>
																</Box>
															</Box>
														</ListItem>
														<ListItem>
															<Box className='user-info'>
																<Box className='user-img'>
																	<Avatar className='avatar-default'>AJ</Avatar>
																</Box>
																<Box className='user-info-details'>
																	<Typography>Aashish Juyal</Typography>
																	<Typography variant='h6'>Designation</Typography>
																</Box>
															</Box>
														</ListItem>
													</List>
												</>
											}
											openPopper={open}
											anchorEl={anchorEl}
											setOpenPopper={setOpen}
											setAnchorEl={setAnchorEl}
											popperContainer={true}
											popperClassName={'recog-liked-by-dropdown'}
											popperPlacement={'bottom'}
											handlePopperClose={handleClose}
										/>
									)}
								</Box>
							</Box>
						</Box>
						<Box className='recog-post-note'>
							<Typography variant='h6' className='font-weight-normal'>
								Be the first to react
							</Typography>
						</Box>
						<Collapse className='recog-post-comments-trail' in={checked}>
							<Box className='recog-post-comment-list'>
								<Box className='recog-user-info'>
									<Box className='user-img'>
										<Avatar />
									</Box>
								</Box>
								<Box className='recog-post-box'>
									<Box className='recog-post-box-inner'>
										<Box className='recog-post-head'>
											<Box className='recog-post-head-left'>
												<Typography>Theresa Webb</Typography>
												<Typography variant='h6' className='font-weight-normal'>
													Yesterday 13:52
												</Typography>
											</Box>
											<Box className='recog-post-head-right'>
												<PopperMenu
													popperClassName={'popper-menu recog-post-popper-menu'}
													anchorEl={anchorEl}
													handleClose={handleClose}
													includeKebabMenu={true}
													menuClicked={popperMenuClicked}
													setPopperMenuClicked={setPopperMenuClicked}
													{...props}
													children={
														<>
															<ListItem>
																<ListItemAvatar>
																	<EditIcon />
																</ListItemAvatar>
																<ListItemText primary={t('editLabel')} />
															</ListItem>

															<ListItem>
																<ListItemAvatar>
																	<DeleteIcon />
																</ListItemAvatar>
																<ListItemText primary={t('delete')} />
															</ListItem>
														</>
													}
												/>
											</Box>
										</Box>
										<Box className='recog-post-content'>
											<Typography variant='h5' className='font-weight-normal'>
												I’m so grateful that you’re not afraid to ask questions! It helps me be a better leader.
											</Typography>
										</Box>
									</Box>
								</Box>
							</Box>
							<Box className='recog-post-comment-list'>
								<Box className='recog-user-info'>
									<Box className='user-img'>
										<Avatar />
									</Box>
								</Box>
								<Box className='recog-post-box'>
									<Box className='recog-post-box-inner'>
										<Box className='recog-post-head'>
											<Box className='recog-post-head-left'>
												<Typography>Kristin Watson</Typography>
												<Typography variant='h6' className='font-weight-normal'>
													Yesterday 13:52
												</Typography>
											</Box>
											<Box className='recog-post-head-right'>
												<PopperMenu
													popperClassName={'popper-menu recog-post-popper-menu'}
													anchorEl={anchorEl}
													handleClose={handleClose}
													includeKebabMenu={true}
													menuClicked={popperMenuClicked}
													setPopperMenuClicked={setPopperMenuClicked}
													{...props}
													children={
														<>
															<ListItem>
																<ListItemAvatar>
																	<EditIcon />
																</ListItemAvatar>
																<ListItemText primary={t('editLabel')} />
															</ListItem>

															<ListItem>
																<ListItemAvatar>
																	<DeleteIcon />
																</ListItemAvatar>
																<ListItemText primary={t('delete')} />
															</ListItem>
														</>
													}
												/>
											</Box>
										</Box>
										<Box className='recog-post-content'>
											<Typography variant='h5' className='font-weight-normal'>
												We’re blessed to still have you as part of our team. Here’s to a promising future in our
												organisation!
											</Typography>
										</Box>
									</Box>
								</Box>
							</Box>
							<OKRButton className='btn-small-text' text={t('viewMoreComments')} />
						</Collapse>
					</Box>
				</Box>
				<Box className='recog-post-list'>
					<Box className='recog-user-info'>
						<Box className='user-img'>
							<Avatar />
						</Box>
					</Box>
					<Box className='recog-post-box'>
						<Box className='recog-post-box-inner'>
							<Box className='recog-post-head'>
								<Box className='recog-post-head-left'>
									<Typography>Cameron Williamson</Typography>
									<Typography variant='h6' className='font-weight-normal'>
										Yesterday 13:52
									</Typography>
								</Box>
								<Box className='recog-post-head-right'>
									<PopperMenu
										popperClassName={'popper-menu recog-post-popper-menu'}
										anchorEl={anchorEl}
										handleClose={handleClose}
										includeKebabMenu={true}
										menuClicked={popperMenuClicked}
										setPopperMenuClicked={setPopperMenuClicked}
										{...props}
										children={
											<>
												<ListItem>
													<ListItemAvatar>
														<EditIcon />
													</ListItemAvatar>
													<ListItemText primary={t('editLabel')} />
												</ListItem>

												<ListItem>
													<ListItemAvatar>
														<DeleteIcon />
													</ListItemAvatar>
													<ListItemText primary={t('delete')} />
												</ListItem>
											</>
										}
									/>
								</Box>
							</Box>
							<Box className='recog-post-content'>
								<Typography variant='h5' className='font-weight-normal'>
									I want to thank you for always being willing to go the extra mile to deliver impeccable work. You are
									always proactive, accountable for your work, and willing to support those around you when needed.
								</Typography>
							</Box>
							<Box className='recog-post-footer'>
								<Box className='recog-post-actions-left'>
									<OKRButton className='like-btn' icon={<LikeIcon />} />
									<OKRButton className='like-btn' icon={<LikeFilledIcon />} />
									<OKRButton className='comment-btn' icon={<CommentIcon />} text={t('commentLabel')} />
								</Box>
								<Box className='recog-post-actions-right'>
									<List disablePadding>
										<ListItem>
											<ListItemText primary={`7 ${t('likedLevel')}`} />
										</ListItem>
										<ListItem>
											<ListItemText primary={`10 ${t('commentsLabel')}`} />
										</ListItem>
									</List>
								</Box>
							</Box>
						</Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
