import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, Chip, FormLabel, List, ListItem, Tab, Tabs, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { AddIconSvg, CrossIcon, InformationIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';
import { NoSearchRecord } from '../../Admin/CommonComponent/NoSearchRecord';
import { ErrorIcon, NameIcon } from '../../../config/svg/formElementIcons';
import { MultiSelect } from '../../Admin/CommonComponent/MultiSelect';
import { SearchUserPopover } from '../../Common/SearchUserPopover';

export const NominateDrawer: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [nominateTabSelected, setNominateTabSelected] = useState<any>({ activeTab: 0 });
	const [reportingToOptions, setReportingToOptions] = useState<any>([]);
	const [emptyRecords, setEmptyRecords] = useState<any>({
		reportingTo: false,
		team: false,
		roleId: false,
	});
	const [addUserAnchorEl, setAddUserAnchorEl] = useState<HTMLElement | null>(null);
	const [addUserOpen, setAddUserOpen] = React.useState<boolean>(false);
	const [customStyle, setCustomStyle] = useState<Boolean>(false);

	const handleTabChange = (event: any, newValue: Number) => {
		setNominateTabSelected({ activeTab: newValue });
	};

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
	function a11yProps(index: number) {
		return {
			id: `nominate-tab-${index}`,
			'aria-controls': `nominate-tabpanel-${index}`,
		};
	}

	return (
		<Fragment>
			<Tabs
				className='okr-tabs drawer-tabs'
				value={nominateTabSelected?.activeTab || 0}
				onChange={handleTabChange}
				aria-label='Nominate Tabs'
			>
				<Tab label={<>{t('ManageAssessors')}</>} value={0} {...a11yProps(0)} />
			</Tabs>

			<Box className='drawer-tabs-panel'>
				<Box className='nominate-drawer-panel'>
					<Box className='information-message'>
						<Typography variant='h6' className='no-sentence-case'>
							<InformationIcon />
							This assessors list is based on individual interactions. Managers and themselves can not perform 360&#176;
							assessments.
						</Typography>
					</Box>

					{nominateTabSelected?.activeTab === 0 && (
						<form className='drawer-form-fields' noValidate autoComplete='off'>
							<Box className='drawer-input-field'>
								<Box className={`helperText-bottom `}>
									<FormLabel>
										<NameIcon /> <span dangerouslySetInnerHTML={{ __html: t('assessee360degree') }}></span>
									</FormLabel>
									<MultiSelect
										key={'selectedUser'}
										id='team-id-dropdown'
										selectedOptions={0}
										optionsList={reportingToOptions}
										onSelectOption={(value: any) => {
											//setUserFieldData('selectedUser', value);
											setReportingToOptions([]);
											setEmptyRecords({ ...emptyRecords, reportingTo: false });
										}}
										isMulti={true}
										customFilter={() => {}}
										placeHolder={'Search'}
										noOptionsMessage={<NoSearchRecord />}
										//showNoOptions={emptyRecords.reportingTo === true}
										fetchAsyncData={true}
										isSingleSelection={true}
										//performSearch={searchReportingTo}
										closeMenuOnSelect={true}
										labelTemplate={'avatarLabel'}
										selectClassName={'select-search-dropdown select-search-icon'}
										selectClassNamePrefix={'react-select'}
										error={''}
										// helperText={
										// 	<>
										// 		<ErrorIcon />
										// 		{''}
										// 	</>
										// }
									/>
								</Box>
							</Box>
							<Box className='drawer-input-field add-user-field'>
								<Box className='add-assessor' onClick={handleAddUsersClick}>
									<OKRButton className='add-btn2' icon={<AddIconSvg />} id={'add-member-btn'} color='primary' />
									<Typography variant='subtitle1'>
										<em>{t('addAssessor')}</em>
									</Typography>
								</Box>
								{addUserOpen && (
									<SearchUserPopover
										{...props}
										addContributorAnchorEl={addUserAnchorEl}
										addContributorOpen={addUserOpen}
										setAddContributorOpen={setAddUserOpen}
										setAddContributorAnchorEl={setAddUserAnchorEl}
										isCustomStyle={customStyle}
										//onSelectedUser={onSelectedUser}
										handleSearchUserInputChange={handleSearchUserInputChange}
										addUserInRole={true} //Flag to role only
										popperAddClassName={'user-quick-search-popover'}
										customId={'role-card-src-field'}
									/>
								)}
							</Box>
							<Box className='drawer-input-field'>
								<Box className={'users-listing users-listing-three-col'}>
									<Box className='userCount'>
										<Typography variant='subtitle2'>{`(14/34 ${t('assessed')})`}</Typography>
									</Box>

									<Fragment>
										<Box className='okr-list-panel-head'>
											<List component='ul' disablePadding>
												<ListItem className='user-col1'>
													<Typography
														variant='body2'
														className={`sort-title ${props.sortOrder === 'asc' ? 'desc' : ''}`}
														id='sort-name'
													>
														<span className='sortable-label'>
															<span className='txt-wrap'>
																{t('nameLabel')} <SortingIcon />
															</span>
														</span>
													</Typography>
												</ListItem>
												<ListItem className='user-col2'>
													<Typography variant='body2' className={'sort-title'} id='sort-role'>
														<span className={`sortable-label `}>
															<span className='txt-wrap'>
																{t('Status')} <SortingIcon />
															</span>
														</span>
													</Typography>
												</ListItem>
												<ListItem className='user-col3'>
													<Typography variant='body2' className={'sort-title'} id='sort-email'>
														<span className={`sortable-label `}>
															<span className='txt-wrap'>
																{t('emailLabel')} <SortingIcon />
															</span>
														</span>
													</Typography>
												</ListItem>
												<ListItem className='user-col4'></ListItem>
											</List>
										</Box>
										<Box className='users-list-content'>
											<Fragment>
												<Box className='users-list-row' key={`selectedUser`} id={`selected-user-`}>
													<List component='ul' disablePadding>
														<ListItem className='user-col1'>
															<Box className='user-info'>
																<Box className='user-img'>
																	<Avatar className='avatar-default' key={`user-icon-`} src={''}>
																		SG
																	</Avatar>
																</Box>
																<Box className='user-info-details'>
																	<Typography variant='h4'>Smrita Gupta</Typography>
																	<Typography variant='subtitle2'>{'Senior Software Engineer'}</Typography>
																</Box>
															</Box>
														</ListItem>
														<ListItem className='user-col2'>
															<Box className='chip-group'>
																<Chip className={'chip'} label={<>Assessed</>} component='h2' />
															</Box>
														</ListItem>
														<ListItem className='user-col3'>
															<Typography variant='h4'>{'smrita.gupta@infoprolearning.com'}</Typography>
														</ListItem>
														<ListItem className='user-col4'>
															<Tooltip arrow title={''}>
																<OKRButton icon={<CrossIcon />} className={'btn-cross'} />
															</Tooltip>
														</ListItem>
													</List>
												</Box>
											</Fragment>

											<Box className='list-loader-wrap'>
												<OKRButton id='load-more' className='btn-link' text={`${t('loadMore')}...`}></OKRButton>
											</Box>
										</Box>
									</Fragment>
								</Box>
							</Box>
						</form>
					)}
				</Box>
			</Box>
		</Fragment>
	);
};
