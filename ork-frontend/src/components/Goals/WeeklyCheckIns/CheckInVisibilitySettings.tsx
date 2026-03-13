import {
	NativeFormControlLabel as FormControlLabel,
	NativeTabs as Tabs,
	NativeTab as Tab,
	NativeTooltip as Tooltip,
} from '../utils/NativeMui';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AddIconSvg } from '../../../config/svg/CommonSvg';
import { CrossIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../common/GoalsButton';
import { SearchUserPopover } from '../../Common/SearchUserPopover';
import { NameIcon, ReportingToIcon } from '../../../config/svg/formElementIcons';
import { getUserDetails, getUserName } from '../../../config/utils';
import AlertDialog from '../common/GoalsDialog';
import { useSnackbar } from 'notistack';
import { InformationMessage } from '../../Admin/CommonComponent/InformationMessage';
import GlobalSearch from '../../Common/GlobalSearch';

export const CheckInVisibilitySettings: React.FC<any> = (props) => {
	const {
		checkinSettingList,
		setCheckinSettingList,
		pagingInfo,
		checkinSettingData,
		deleteCheckin,
		selectedTab,
		setSelectedTab,
		setIsVisibilitySettingEdited,
		sortOrder,
		sortingColumn,
		sortUserList,
	} = props;
	const { t } = useTranslation();
	const { enqueueSnackbar } = useSnackbar();
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = React.useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);
	const userDetail: any = getUserDetails();
	const [modalProps, setModalProps] = React.useState<any>({
		open: false,
		data: {},
	});
	const handleAddUsersClick = (event: any) => {
		setAddUserAnchorEl(addUserAnchorEl ? null : event.currentTarget);
		setAddUserOpen(true);
	};
	const handleSearchUserInputChange = (input: any, _searchUserRef: any) => {
		if (input === '') {
			setCustomStyle(false);
		} else {
			setCustomStyle(true);
		}
	};

	const onSelectedUser = async (user: any) => {
		setAddUserOpen(false);
		setAddUserAnchorEl(null);
		setCustomStyle(false);
		const index = checkinSettingList.findIndex((item: any) => item.employeeId === user[0].employeeId);
		if (index > -1) {
			enqueueSnackbar(t('addedEmployee'), {
				variant: 'error',
				autoHideDuration: 5000,
			});
			return;
		} else {
			const response: any = await props.getCheckInAlreadyAdded(`empId=${user[0].employeeId}`);
			if (Boolean(response) && response.data.status === 200) {
				if (!response.data.entity.isAdded) {
					enqueueSnackbar(response.data.messageList.message, {
						variant: 'error',
						autoHideDuration: 5000,
					});
				} else {
					user[0].isNew = true;
					setCheckinSettingList([...checkinSettingList, user[0]]);
					setAddUserOpen(false);
					setIsVisibilitySettingEdited(true);
				}
			} else {
				enqueueSnackbar(t('someErrorOccurred'), {
					variant: 'error',
					autoHideDuration: 5000,
				});
			}
		}
	};

	const handleDeleteCheckin = (handleDeleteCheckin: any) => {
		setModalProps({
			open: true,
			data: handleDeleteCheckin,
		});
	};
	const handleDialogCancelClick = (e: any, type: any) => {
		if (type === 1) {
			deleteCheckin(modalProps.data);
		}
		setModalProps({
			open: false,
			data: {},
		});
	};

	return (
		<>
			<Tabs className='okr-tabs drawer-tabs' value={0} aria-label='Check-in Tabs'>
				<Tab label={t('myCheckinsVisibility')} value={0} />
			</Tabs>

			<div className='drawer-tabs-panel'>
				{selectedTab === 2 ? (
					<></>
				) : (
					<InformationMessage className={'information-message-user'} messageText={t('checkinTopMsg')} icon={true} />
				)}
				<div className='drawer-form-fields checkins-drawer-setting'>
					<div className='drawer-field-row search-field-row'>
						<GlobalSearch
							{...props}
							module={'myGoal'}
							onSelectedUser={onSelectedUser}
							fetchCycleUsers={true}
							placeHolderText={t('searchPeopleText')}
							defaultFocus={true}
							customClass={'user-quick-search-type2'}
							customId={'indv-member-src'}
						/>
						<h6>{t('checkinSrcBottomText')}</h6>
					</div>
					{/* <div className='drawer-field-row'>
						<div className='okr-assign-btn-grp helperText-bottom'>
							<div className='assigned-btn'>
								<label id='nature-of-okr'>
									{t('myCheckinsVisibility')}
								</label>
							</div>
							<div className='button-group kr-btn-group'>
								<OKRButton
									icon={<NameIcon />}
									text={t('Visible to all')}
									id={'visible-btn'}
									className={`${selectedTab === 1 ? 'active' : ''}`}
									handleClick={() => {
										setSelectedTab(1);
									}}
								/>
								<OKRButton
									icon={<ReportingToIcon />}
									text={t('Visible to Reporting Manager')}
									className={`${selectedTab === 2 ? 'active' : ''}`}
									id={'manager-btn'}
									handleClick={() => {
										setSelectedTab(2);
									}}
								/>
							</div>
						</div>
					</div> */}
					{/* <div className='drawer-blue-bg-full'>
						<div className='checkins-add-member-sec'>
							<div className='checkins-des'>
								<h4>{t('checkinSettingHead')}</h4>
								<h6>{t('checkinSettingSubHead')}</h6>
							</div>
							<div className='checkins-add-btn-wrap'>
								<div className='checkins-add-btn' onClick={handleAddUsersClick}>
									<OKRButton
										id='add-member'
										className='add-btn2'
										icon={<AddIconSvg />}
										//handleClick={handleAddUsersClick}
										//disabled={isDisabled}
									/>
									<p>
										<em>{t('addMembersLabel')}</em>
									</p>
								</div>

								<SearchUserPopover
									{...props}
									popperAddClassName={'search-add-contributor-popup user-quick-search-popover check-ins-quick-search'}
									addContributorAnchorEl={addUserAnchorEl}
									addContributorOpen={addUserOpen}
									setAddContributorOpen={(isopen: any) => {
										setAddUserOpen(isopen);
										setCustomStyle(false);
									}}
									setAddContributorAnchorEl={setAddUserAnchorEl}
									isCustomStyle={customStyle}
									setCustomStyle={setCustomStyle}
									onSelectedUser={onSelectedUser}
									handleSearchUserInputChange={handleSearchUserInputChange}
									customId={'checkins-card-src-field'}
								/>
							</div>
						</div>
					</div> */}
					<div className='drawer-blue-bg-full'>
						<div className='users-listing'>
							{/* <div className='userCount'>
								<p>{`(${pagingInfo.totalRecords} ${t('membersLabel')})`}</p>
							</div> */}
							<div className='okr-list-panel-head'>
								<ul>
									<li className='user-col1'>
										<p
											onClick={(e) => sortUserList(e, 'firstName')}
											className={sortingColumn === 'firstName' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'name-sort'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>
													{t('nameLabel')} <SortingIcon />
												</span>
											</span>
										</p>
									</li>
									<li className='user-col2'>
										<p
											onClick={(e) => sortUserList(e, 'emailId')}
											className={sortingColumn === 'emailId' ? `sort-title ${sortOrder}` : 'sort-title asc'}
											id={'emailid-sort'}
										>
											<span className='sortable-label'>
												<span className='txt-wrap'>
													{t('emailLabel')} <SortingIcon />
												</span>
											</span>
										</p>
									</li>
								</ul>
							</div>
							<div className='users-list-content'>
								{checkinSettingList.map((item: any, index: number) => (
									<div className='users-list-row' key={`selectedUser`} id={`selected-user-id`}>
										<ul>
											<li className='user-col1'>
												<div className='user-info v-center'>
													<div className='user-img'>
														{item.imagePath ? (
															<img
																className='avatar-default'
																key={`user-icon-${item.employeeId}`}
																src={item.imagePath}
																alt={`${item.firstName} ${item.lastName}`}
															/>
														) : (
															<span className='avatar-default' key={`user-icon-${item.employeeId}`}>
																{getUserName({
																	firstName: item.firstName || '',
																	lastName: item.lastName || '',
																	fullName: item.fullName || '',
																})}
															</span>
														)}
													</div>
													<div className='user-info-details'>
														<div className='user-name'>
															<Tooltip arrow title={`${item.firstName} ${item.lastName}`}>
																<p>
																	{item.firstName} {item.lastName}
																</p>
															</Tooltip>

															{item.isReportingManger && (
																<div className='owner-tag'>
																	<span className='owner-chip'>{t('reportingManager')}</span>
																</div>
															)}
														</div>

														{/* <p>{item.designation}</p> */}
													</div>
												</div>
											</li>
											<li className='user-col2'>
												<Tooltip arrow title={item.emailId}>
													<p>{item.emailId}</p>
												</Tooltip>

												{userDetail?.reportingTo && index === 0 ? (
													<></>
												) : (
													<OKRButton
														handleClick={() => {
															handleDeleteCheckin(item);
														}}
														icon={<CrossIcon />}
														className={'btn-cross'}
														id={'btn-close'}
													/>
												)}
											</li>
										</ul>
									</div>
								))}
							</div>
							{pagingInfo?.totalPages > 1 && pagingInfo?.totalPages !== pagingInfo.pageIndex && (
								<ul className='load-more-ul'>
									<li className='load-more'>
										<OKRButton
											handleClick={(e) => {
												checkinSettingData(pagingInfo.pageIndex + 1 || 1, 10);
											}}
											className={`load-more-btn btn-small-text`}
											text={t('loadMore')}
										/>
									</li>
								</ul>
							)}
						</div>
					</div>

					{modalProps.open && (
						<AlertDialog
							module='information'
							message={t('deleteCheckin')}
							handleCloseModal={handleDialogCancelClick}
							modalOpen={modalProps.open}
						/>
					)}
				</div>
			</div>
		</>
	);
};
