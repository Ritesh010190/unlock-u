import React from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Link, Typography } from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { MultiSelect } from '../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';
import { BackArrow } from '../../config/svg/GlobalSvg';
import { OKRButton } from '../Common/OKRButton';

export const Recognize = (props: any) => {
	const { t } = useTranslation();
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

	return (
		<>
			<Box className='page-subheader' id='page-recognize-subheader'>
				<Box className='page-subheader-inner'>
					<Box className='page-subheader-left'>
						<Box className='page-subheader-title'>
							<Typography variant='h2'>{t('rewardsLabel')}</Typography>
						</Box>
					</Box>
					<Box className='page-subheader-right'></Box>
				</Box>
			</Box>
			<Box className='pad-container'>
				<Box className='recognize-area'>
					<Box className='recognize-people-info'>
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
					<Box className='recognize-post-area'>
						<Box className='recognize-post-left'>
							<Box className='recognize-create-post-wall'>
								<Box className='recognize-user-info'>
									<Box className='user-img'>
										<Avatar />
									</Box>
								</Box>
								<Box className='recognize-create-post'>
									<Box className='recognize-user-search'>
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
									<Box className='recognize-add-post-action'>
										<OKRButton className='btn-link' text={'Cancel'} />
										<OKRButton className='btn-primary' text={'Post'} />
									</Box>
								</Box>
							</Box>
							<Box className='my-post-filter'></Box>
							<Box className='recognize-posts-list-area'>
								<Box className='recognize-post-list'>
									<Box className='recognize-user-info'>
										<Box className='user-img'>
											<Avatar />
										</Box>
									</Box>
									<Box className='recognize-post-box'></Box>
								</Box>
							</Box>
						</Box>
						<Box className='recognize-post-right'></Box>
					</Box>
				</Box>
			</Box>
		</>
	);
};
