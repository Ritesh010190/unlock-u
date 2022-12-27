import React from 'react';
import { useTranslation } from 'react-i18next';
import { Avatar, Box, Typography } from '@material-ui/core';
import '../../styles/pages/recognize/recognition.scss';
import { MultiSelect } from '../Admin/CommonComponent/MultiSelect';
import { NoSearchRecord } from '../Admin/CommonComponent/NoSearchRecord';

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
					<Box className='recognize-area-left'>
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
										placeHolder={t('searchReportingTo')}
										noOptionsMessage={<NoSearchRecord />}
										closeMenuOnSelect={true}
										labelTemplate={'avatarLabel'}
										selectClassName={'select-search-dropdown select-search-icon'}
										selectClassNamePrefix={'react-select'}
									/>
								</Box>
							</Box>
						</Box>
					</Box>
					<Box className='recognize-area-right'></Box>
				</Box>
			</Box>
		</>
	);
};
