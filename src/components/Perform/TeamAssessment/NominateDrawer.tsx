import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, Chip, List, ListItem, Tab, Tabs, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { CrossIcon, SortingIcon } from '../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../Common/OKRButton';

export const NominateDrawer: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	const [nominateTabSelected, setNominateTabSelected] = useState<any>({ activeTab: 0 });

	const handleTabChange = (event: any, newValue: Number) => {
		setNominateTabSelected({ activeTab: newValue });
	};

	function a11yProps(index: number) {
		return {
			id: `nominate-tab-${index}`,
			'aria-controls': `nominate-tabpanel-${index}`,
		};
	}
	return (
		<Fragment>
			<Box className='global-task-subheader'>
				<Tabs
					className='okr-tabs drawer-tabs'
					value={nominateTabSelected?.activeTab || 0}
					onChange={handleTabChange}
					aria-label='Nominate Tabs'
				>
					<Tab label={<>{t('ManageAssessors')}</>} value={0} {...a11yProps(0)} />
				</Tabs>
			</Box>

			<Box className='drawer-tabs-panel nominate-drawer-panel'>
				<Box className='drawer-field-row'>
					{nominateTabSelected?.activeTab === 0 && (
						<>
							<Box className={'users-listing users-listing-three-col'}>
								<Box className='userCount'>
									<Typography variant='subtitle2'>{`(14 of 34 ${t('membersLabel')})`}</Typography>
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
														<span className='txt-wrap'>{t('roleLabel')}</span>
													</span>
												</Typography>
											</ListItem>
											<ListItem className='user-col3'>
												<Typography variant='body2' className={'sort-title'} id='sort-email'>
													<span className={`sortable-label `}>
														<span className='txt-wrap'>{t('emailLabel')}</span>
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
																<Typography variant='h4'>SG</Typography>
																<Typography variant='subtitle2'>{'item.designation'}</Typography>
															</Box>
														</Box>
													</ListItem>
													<ListItem className='user-col2'>
														<Box className='chip-group'>
															<Chip className={'chip'} label={<>'Super'</>} component='h2' />
														</Box>
													</ListItem>
													<ListItem className='user-col3'>
														<Typography variant='h4'>{'item?.emailId'}</Typography>
													</ListItem>
													<ListItem className='user-col4'>
														<Tooltip arrow title={''}>
															<OKRButton icon={<CrossIcon />} className={'btn-cross'} />
														</Tooltip>
													</ListItem>
												</List>
											</Box>
										</Fragment>

										<Box className='alignCenter' display={'flex'} justifyContent={'center'}>
											<OKRButton id='load-more' className='btn-link' text={`${t('loadMore')}...`}></OKRButton>
										</Box>
									</Box>
								</Fragment>
							</Box>
						</>
					)}
				</Box>
			</Box>
		</Fragment>
	);
};
