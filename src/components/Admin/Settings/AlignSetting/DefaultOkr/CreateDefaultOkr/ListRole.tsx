import React, { Fragment, useEffect, useState } from 'react';
import {
	Box,
	Typography,
	FormControl,
	TextField,
	InputAdornment,
	List,
	ListItem,
	Avatar,
	FormControlLabel,
	Checkbox,
} from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { MultiSelect } from '../../../../CommonComponent/MultiSelect';
import { OKRButton } from '../../../../../Common/OKRButton';
import { AnimatedIcon } from '../../../../../Common/AnimatedIcon';
import NouserImg from '../../../../../../images/search-no-colleagues.svg';
import { DeleteIcon, SearchIcon } from '../../../../../../config/svg/CommonSvg';
import { SortingIcon, TickIcon } from '../../../../../../config/svg/CommonSvgIcon';
import { BorderCheckboxIcon, CheckedIcon, UnCheckedIcon } from '../../../../../../config/svg/formElementIcons';

export const ListRole: React.FC<any> = (props: any) => {
	const { titleHead, listHeadCol2 } = props;
	const { t } = useTranslation();

	return (
		<Box className='default-role-list'>
			<Box className='user-no-record'>
				<Typography variant='h2'>{t('mainNoRecord')}</Typography>
				<Typography variant='body1'>{t('subNoRecord')}</Typography>
				<AnimatedIcon className='' width='260' type='image/svg+xml' alt='UserImage' imagePath={NouserImg} />
			</Box>
			<Box className='default-role-list-inner'>
				<Box className='title-head'>
					<Typography variant='h6'>{titleHead || t('RoleListUsers')}(0)</Typography>
					<Box className='user-search'>
						<TextField
							className='search-text-field'
							id='user-src-field'
							placeholder={t('searchPeople')}
							fullWidth
							//	value={searchValue}
							InputProps={{
								startAdornment: (
									<InputAdornment position='start'>
										<SearchIcon />
									</InputAdornment>
								),
							}}
							//onChange={(e) => handleSearchOrg(e)}
							//onKeyDown={(e) => searchClicked(e)}
						/>

						{/* {searchTextArray && searchTextArray.length > 0 && (
							<Box className='user-search-chip'>
								<List>
									{searchTextArray.map((user: any, idx: number) => {
										if (idx < 3)
											return (
												<ListItem key={`user${user}${idx}`} id={`user-chip-${user}${idx}`}>
													{user.length > 20 ? (
														<Tooltip title={user} arrow>
															<Chip
																label={user.substring(0, 20) + '...'}
																onDelete={(e) => clearSearch(user)}
																deleteIcon={
																	<span>
																		<CrossIcon />
																	</span>
																}
															/>
														</Tooltip>
													) : (
														<Chip
															label={user}
															onDelete={(e) => clearSearch(user)}
															deleteIcon={
																<span>
																	<CrossIcon />
																</span>
															}
														/>
													)}
												</ListItem>
											);
									})}
									{searchTextArray && searchTextArray.length > 3 && (
										<>
											<ListItem
												className='search-more'
												id='src-more'
												aria-owns={openUserSearch ? 'mouse-over-popover' : undefined}
												aria-haspopup='true'
												onMouseOver={isOnHoverVisible && handleUserOpen}
												onMouseLeave={isOnHoverVisible && handleUserClose}
											>
												<Typography>{searchTextArray.length - 3}+</Typography>
												<UserSearchListPopover
													{...props}
													open={openUserSearch}
													setOpen={setOpenUserSearch}
													anchorEl={anchorElUserSearch}
													setAnchorEl={setAnchorElUserSearch}
													searchTextArray={searchTextArray}
													clearSearch={clearSearch}
												/>
											</ListItem>
											<ListItem className='clear-all'>
												<OKRButton
													className='btn-link'
													id='clear-all'
													handleClick={() => clearSearch('all')}
													text={'Clear All'}
												></OKRButton>
											</ListItem>
										</>
									)}
								</List>
							</Box>
						)} */}
					</Box>
				</Box>
				<Box className='users-listing'>
					<Box className='okr-list-panel-head'>
						<List component='ul' disablePadding>
							<ListItem className='user-col1'>
								<FormControlLabel
									control={
										<Checkbox
											//checked={checkedAll}
											//onChange={(e) => handleAllChecked(e)}
											icon={<BorderCheckboxIcon />}
											checkedIcon={<CheckedIcon />}
											indeterminateIcon={<UnCheckedIcon />}
										/>
									}
									label=''
								/>
								<Typography variant='body2' className={`sort-title desc `} id='sort-name'>
									<span className='sortable-label'>
										<span className='txt-wrap'>
											{t('nameLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col2'>
								<Typography variant='body2' className={'sort-title'} id='sort-email'>
									<span className={`sortable-label `}>
										<span className='txt-wrap'>
											{listHeadCol2 || t('emailLabel')} <SortingIcon />
										</span>
									</span>
								</Typography>
							</ListItem>
							<ListItem className='user-col3'></ListItem>
						</List>
					</Box>
					<Box className='users-list-content'>
						<Box className='users-list-row' key={`selectedUser`} id={`selected-user-`}>
							<List component='ul' disablePadding>
								<ListItem className='user-col1'>
									<FormControlLabel
										control={
											<Checkbox
												//checked={checkedAll}
												//onChange={(e) => handleAllChecked(e)}
												icon={<BorderCheckboxIcon />}
												checkedIcon={<CheckedIcon />}
												indeterminateIcon={<UnCheckedIcon />}
											/>
										}
										label=''
									/>

									<Box className='user-info'>
										<Box className='user-img'>
											<Avatar className='avatar-default' key={`user-icon-`} src={''}>
												SG
											</Avatar>
										</Box>
										<Box className='user-info-details'>
											<Typography variant='body1'>AR/VR Developer</Typography>
										</Box>
									</Box>
								</ListItem>
								<ListItem className='user-col2'>
									<Typography variant='body1'>{'adam.clayton@unlock.com'}</Typography>
								</ListItem>
								<ListItem className='user-col3'>
									<OKRButton icon={<DeleteIcon />} className='editIcon' />
								</ListItem>
							</List>
						</Box>
					</Box>
				</Box>
			</Box>
			<Box className='default-okr-bulk'>
				<Box className='bulk-user-edit-bar bulk-user-edit-bar-type1'>
					<Box className='bulk-user-selected'>
						<Typography variant='body1'>
							<TickIcon />
							10 {t('selectedLabel')}
						</Typography>
					</Box>
					<Box className='bulk-user-action'>
						<List component='ul' disablePadding>
							<ListItem>
								<OKRButton
									icon={<DeleteIcon />}
									title={t('delete')}
									className='action-btn'
									//handleClick={() => setOpenDialog({ type: 'delete', open: true, id: 0 })}
								></OKRButton>
							</ListItem>
						</List>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
