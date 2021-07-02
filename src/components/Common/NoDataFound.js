import React, { Fragment } from 'react';
import { List, ListItem, Typography, Button, Avatar } from '@material-ui/core';
import { AvatarGroup } from '@material-ui/lab';
import { Skeleton } from '@material-ui/lab';
import noRecordFound from '../../images/search-placeholder.svg';
import { useTranslation } from 'react-i18next';

export default function NoDataFound(props) {
	const { t } = useTranslation();
	return (
		<Fragment>
			{props.loader ? (
				<div className='okr-listing-content okr-no-listing'>
					<List component='ul'>
						<ListItem className='okr-col1'>
							<div className='okr-objective'>
								<Skeleton width='100%'>
									<Typography>.</Typography>
								</Skeleton>
							</div>
							<div className='okr-keys'>
								<Skeleton width='25%'>
									<Button className='btn3'></Button>
								</Skeleton>
							</div>
						</ListItem>
						<ListItem className='okr-col2'>
							<div className='contributors'>
								<div className='contributors-avatar-group'>
									<Skeleton variant='circle'>
										<Avatar className='contributor-owner' />
									</Skeleton>
									<AvatarGroup max={3} className='contributor-list'>
										<Skeleton variant='circle'>
											<Avatar />
										</Skeleton>
										<Skeleton variant='circle'>
											<Avatar />
										</Skeleton>
										<Skeleton variant='circle'>
											<Avatar />
										</Skeleton>
									</AvatarGroup>
								</div>
								<Skeleton variant='circle' width={30} height={30}>
									<Button className='add-btn2'></Button>
								</Skeleton>
							</div>
						</ListItem>
						<ListItem className='okr-col3'>
							<Skeleton width='40%'>
								<Typography>.</Typography>
							</Skeleton>
							<Skeleton width='60%'>
								<Typography>.</Typography>
							</Skeleton>
						</ListItem>
						<ListItem className='okr-col4'>
							<div className='okr-progress'>
								<Skeleton width='10%'>
									<Typography>.</Typography>
								</Skeleton>
								<Skeleton width='100%' />
								<Skeleton width='60%'>
									<Typography>.</Typography>
								</Skeleton>
							</div>
						</ListItem>
					</List>
				</div>
			) : (
				<div className='no-record-message' align='center'>
					<Typography variant='h2' component='h2'>
						{t('CommonOOPS')}
					</Typography>
					<Typography variant='h3'>{t('allDone')}</Typography>
					<Typography>{t('noOkr')}</Typography>
					<img alt={t('globalSearchNoRecord')} src={noRecordFound} />
				</div>
			)}
		</Fragment>
	);
}
