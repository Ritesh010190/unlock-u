import { Avatar, Box, Typography } from '@material-ui/core';
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { EditIcon } from '../../../config/svg/CommonSvg';
import { AnimatedIcon } from '../../Common/AnimatedIcon';
import GlobalSearch from '../../Common/GlobalSearch';
import { OKRButton } from '../../Common/OKRButton';
import { SOObjectiveList } from './SOObjectiveList';
import NofoundImg from '../../../images/no-found-conversation.svg';
import { CancelIcon } from '../../../config/svg/Action';

export const SearchSOPeopleOkr: React.FC<any> = (props) => {
	const { t } = useTranslation();
	return (
		<>
			<Box className='drawer-form-fields'>
				<Box className='drawer-input-field import-src-people'>
					<Box className='searched-people'>
						<Box className='user-info'>
							<Box className='user-img'>
								<Avatar className='avatar-default'>SG</Avatar>
							</Box>
							<Box className='user-info-details'>
								<Typography variant='h4'>Smrita Gupta</Typography>
								<Typography variant='h6'>{'smrita.gupta@info.com'}</Typography>
							</Box>
						</Box>
						<OKRButton
							//handleClick={handlePeopleEdit}
							className='editIcon'
							icon={<CancelIcon />}
							//title={t('editLabel')}
							tooltipPlacement={'top'}
						/>
					</Box>
				</Box>
				<Box className='drawer-input-field '>
					<GlobalSearch
						{...props}
						module={'peopleSearch'}
						customClass={'user-quick-search-type2'}
						placeHolderText={t('srcUser')}
						customId={'import-user-src'}
						fetchCycleUsers={true}
						//onSelectedUser={onSelectedUser}
					/>
				</Box>
				<>
					<SOObjectiveList {...props} />
				</>
				<Box className='search-no-record-global'>
					{/* First Load Screen*/}
					<Box className='no-record-message'>
						<Typography variant='h2' component='h2'>
							{t('peopleOkrHead')}
						</Typography>
						<Typography variant='h6' dangerouslySetInnerHTML={{ __html: t('peopleSoOkrDes') }}></Typography>
						<AnimatedIcon
							className=''
							width='230'
							type='image/svg+xml'
							alt={t('globalSearchNoRecord')}
							imagePath={NofoundImg}
						/>
					</Box>
				</Box>
			</Box>
		</>
	);
};
