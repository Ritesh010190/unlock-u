import React, { Fragment, useEffect, useState } from 'react';
import { Avatar, Box, List, ListItem, TablePagination, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import AssignContributor from '../../../OkrAction/AssignContributor';
import { CrossIcon, SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import { OKRButton } from '../../../Common/OKRButton';
import { NoRecord } from '../../CommonComponent/NoRecord';

export const SoManageUser: React.FC<any> = (props: any) => {
	const { drawerType, type } = props;
	const { t } = useTranslation();

	return (
		<Box className='manage-user-drawer'>
			<Fragment>
				{drawerType === 'AddEdit' ? (
					<Box className='drawer-input-field drawer-user-search-field'>
						<AssignContributor
							{...props}
							goal={{ selectedUser: [], raisedForId: [] }}
							addKey={''}
							fieldLabel={''}
							fetchCycleUsers={true}
							customClass={'user-quick-search-type2'}
							customId={'give-pf-src'}
							multiple={false}
							defaultValue={null}
							defaultFocus={null}
							placeHolderText={null}
						/>
					</Box>
				) : (
					<></>
				)}
				<Box className='users-listing'>
					<Box className='userCount'>
						<Typography variant='subtitle2' style={{ visibility: 'hidden' }}>
							0 {t('membersLabel')}
						</Typography>
					</Box>
					<Fragment>
						<Box className='okr-list-panel-head'>
							<List component='ul' disablePadding>
								<ListItem className='user-col1'>
									<Typography variant='body2' className={'sort-title'} id='sort-name'>
										<span className='sortable-label'>
											<span className='txt-wrap'>
												{t('nameLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
								<ListItem className='user-col2'>
									<Typography variant='body2' className={'sort-title asc'} id='sort-email'>
										<span className={`sortable-label `}>
											<span className='txt-wrap'>
												{t('emailLabel')} <SortingIcon />
											</span>
										</span>
									</Typography>
								</ListItem>
							</List>
						</Box>

						<Box className='users-list-content'>
							<Fragment>
								<Box className='users-list-row'>
									<List component='ul' disablePadding>
										<ListItem className='user-col1'>
											<Box className='user-info'>
												<Box className='user-img'>
													<Avatar className='avatar-default' />
												</Box>
												<Box className='user-info-details'>
													<Typography variant='h4'>Navin Pratap Sengar</Typography>
													<Typography variant='subtitle2'>Software Engineer</Typography>
												</Box>
											</Box>
										</ListItem>
										<ListItem className='user-col2'>
											<Typography variant='h4'>navin.sengar@inforprolearning.com</Typography>
											<OKRButton icon={<CrossIcon />} className={'btn-cross'} />
										</ListItem>
									</List>
								</Box>
							</Fragment>
						</Box>
					</Fragment>
				</Box>

				<NoRecord noRecordMessage={t('noExcludeMainHead')} subHead={t('noExcludeSubHead')} {...props} />
			</Fragment>
		</Box>
	);
};
