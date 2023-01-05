import React, { Fragment } from 'react';
import { Box, Chip, List, ListItem, Tooltip, Typography } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import rockStar from '../../../../images/rockstar.svg';
import teamPlayer from '../../../../images/team-player.svg';
import thankYou from '../../../../images/thank-you.svg';
import { SortingIcon } from '../../../../config/svg/CommonSvgIcon';
import '../../../../styles/pages/admin/settings/recognize.scss';

export const RecognizeSettings: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<>
			<Box className='okr-list-panel-head'>
				<List component='ul'>
					<ListItem className='recognize-col1'>
						<Typography variant='body2' className='sort-title' id={'badge-name'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('badgeName')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col2'>
						<Typography variant='body2' className='sort-title' id={'category'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('categoryLevel')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col3'>
						<Typography variant='body2' className='sort-title' id={'status'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('statusLabel')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
					<ListItem className='recognize-col4'>
						<Typography variant='body2' className='sort-title' id={'allow-to-post-by'}>
							<span className='sortable-label'>
								<span className='txt-wrap'>{t('allowToPostBy')}</span> <SortingIcon />
							</span>
						</Typography>
					</ListItem>
				</List>
			</Box>
			<Box className='recognize-listing-area'>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='badge-icon'>
								<img src={rockStar} alt='Thank You' />
							</Box>
							<Box className='badge-name'>
								<Typography>Rockstar</Typography>
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'></ListItem>
						<ListItem className='recognize-col4'></ListItem>
					</List>
				</Box>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='badge-icon'>
								<img src={thankYou} alt='Thank You' />
							</Box>
							<Box className='badge-name'>
								<Typography>Thank You</Typography>
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'></ListItem>
						<ListItem className='recognize-col4'></ListItem>
					</List>
				</Box>
				<Box className='recognize-listing-content'>
					<List component='ul'>
						<ListItem className='recognize-col1'>
							<Box className='badge-icon'>
								<img src={teamPlayer} alt='Thank You' />
							</Box>
							<Box className='badge-name'>
								<Typography>Team Player</Typography>
							</Box>
						</ListItem>
						<ListItem className='recognize-col2'>
							<Box className='recognize-review-status'>
								<Chip label={t('defaultLable')} />
							</Box>
						</ListItem>
						<ListItem className='recognize-col3'></ListItem>
						<ListItem className='recognize-col4'></ListItem>
					</List>
				</Box>
			</Box>
		</>
	);
};
