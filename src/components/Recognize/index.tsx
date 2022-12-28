import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
	Avatar,
	Box,
	FormControlLabel,
	Link,
	List,
	ListItem,
	ListItemAvatar,
	ListItemText,
	Switch,
	Typography,
} from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { MultiSelect } from '../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { OKRButton } from '../Common/OKRButton';
import { Enums } from '../../config/enums';
import { ResetIcon } from '../../config/svg/CommonSvgIcon';
import ReactDateRangePicker from '../Common/ReactDateRangePicker';
import { getUserDetails } from '../../config/utils';
import { useDispatch, useSelector } from 'react-redux';
import PrimarySearch from '../Header/PrimarySearch';
import GlobalSearch from '../Common/GlobalSearch';
import { searchEmployee } from '../../action/search';
import CkEditor from '../Common/CkEditor/CkEditor';
import { enableTaggingWithImage } from '../Common/CkEditor/CkEditorEnums';
import { PopperMenu } from '../Admin/CommonComponent/PopperMenu';
import { DeleteIcon, EditIcon, LikeFilledIcon, LikeIcon, CommentIcon } from '../../config/svg/CommonSvg';

export const Recognize = (props: any) => {
	const { userSelectedCycle } = useSelector((state: any) => state.commonReducer);

	const { t } = useTranslation();
	const dispatch = useDispatch();
	const currentDate = new Date();
	const startDateValue = new Date();
	startDateValue.setMonth(startDateValue.getMonth() - 3);
	const { editorText = '', setImageList, imageList, uploadCase } = props;
	const userDetail = getUserDetails();

	const [selectedDateRange, setSelectedDateRange] = useState(null);
	const [anchorEl, setAnchorEl] = useState(null);
	const [popperMenuClicked, setPopperMenuClicked] = useState<boolean>(false);
	const handleClose = () => {
		setAnchorEl(null);
	};
	const userNames = [
		'Oliver Hansen',
		'Van Henry',
		'April Tucker',
		'Ralph Hubbard',
		'Omar Alexander',
		'Carlos Abbott',
		'Miriam Wagner',
		'Bradley Wilkerson',
		'Virginia Andrews',
		'Kelly Snyder',
	];

	const searchCustomEmployee = (searchStr: any, page: any, pageSize: any) => {
		return dispatch(searchEmployee(searchStr, page, pageSize));
	};
	return (
		<>
			<Box className='page-subheader' id='page-recog-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('rewardsLabel')}</Typography>
						</Box>
					</Box>
					<Box className='page-subheader-right'>
						<div className='primary-search-field'>
							<GlobalSearch
								//onSelectedUser={onSelectedUser}
								{...props}
								module='myGoal'
								//defaultValue={createType === 'editOrg' ? orgData.organisationLeader : ''}
								//updateValue={updateValue}
								//setUpdateValue={setUpdateValue}
								customId={'create-org-src'}
								searchEmployee={searchCustomEmployee}
							/>
						</div>
						<Box className='engage-calender'>
							<ReactDateRangePicker
								type={'ContributorList'}
								selectedCycleDetails={userSelectedCycle || {}}
								startDateValue={startDateValue || new Date()}
								endDateValue={currentDate || new Date()}
								minimumDate={
									userDetail && userDetail?.organisationCreatedOnDate
										? new Date(userDetail?.organisationCreatedOnDate)
										: startDateValue
										? new Date(startDateValue)
										: new Date()
								}
								maximumDate={currentDate ? new Date(currentDate) : new Date()}
								//handleDateSelection={(range, start, end, selectionType, isCycleChanged) => {
								//range && setSelectedDateRange(range);
								//}}
								isDateRangeTextFieldVisible={true}
								isOnlyDueDateVisible={false}
								allCycleDetails={[]}
								isCycleVisible={false}
								isEndOfMonthVisible={false}
								numberOfCalendars={Enums.TWO}
								selectionType={'range'}
								selectedDateRange={selectedDateRange}
								setSelectedDateRange={setSelectedDateRange}
							/>
						</Box>
						<OKRButton
							className='btn-circle-blue'
							icon={<ResetIcon />}
							title={'Reset Dates'}
							//handleClick={resetCalendarDate}
						/>
					</Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<Box className='recog-area'>
					<Box className='recog-people-info'>
						<Box className='back-to-main'>
							<Typography variant='body2'>
								<Link id='back-btn'>
									<BackArrow /> {t('back')}
								</Link>
							</Typography>
						</Box>
						<Box className='user-info'>
							<Box className='user-img'>
								<Avatar />
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>Hannah Feldmann</Typography>
							</Box>
						</Box>
					</Box>
					<Box className='recog-post-area'>
						<Box className='recog-post-left'>
							<Box className='recog-create-post-wall'>
								<Box className='recog-user-info'>
									<Box className='user-img'>
										<Avatar />
									</Box>
								</Box>
								<Box className='recog-create-post'>
									<Box className='recog-user-search'>
										<MultiSelect
											isMulti={false}
											optionsList={userNames}
											placeHolder={t('recognizePostPlaceholder')}
											noOptionsMessage={<NoSearchRecord />}
											closeMenuOnSelect={true}
											labelTemplate={'avatarLabel'}
											selectClassName={'select-search-dropdown select-search-icon'}
											selectClassNamePrefix={'react-select'}
										/>
									</Box>
									<Box className='editior-pane'>
										<Box className='cfr-control-section' id='rteImage'>
											<CkEditor
												{...props}
												//enableTagging={true}
												focusOnLoad={true}
												//toolbarSettings={toolbarTaggingSettings}
												//placeholder={placeholderText}
												handleEditorChange={(value: string) => {}}
												//value={editorText}
												//setImageList={setImageList}
												//imageList={imageList}
												//uploadCase={uploadCase}
												removedPlugins={enableTaggingWithImage}
												//uploadImage={true}
											/>
										</Box>
									</Box>
									<Box className='recog-add-post-action'>
										<OKRButton className='btn-link' text={'Cancel'} />
										<OKRButton className='btn-primary' text={'Post'} />
									</Box>
								</Box>
							</Box>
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
													I want to thank you for always being willing to go the extra mile to deliver impeccable work.
													You are always proactive, accountable for your work, and willing to support those around you
													when needed.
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
										<Box className='recog-post-note'>
											<Typography variant='h6' className='font-weight-normal'>
												Be the first to react
											</Typography>
										</Box>
									</Box>
								</Box>
							</Box>
						</Box>
						<Box className='recog-post-right'></Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
