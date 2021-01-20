import React, { Fragment } from 'react';
import { Card, CardHeader, Avatar, IconButton, CardContent, Typography } from '@material-ui/core';
import { KebabIcon } from '../../config/svg/CommonSvg';
import { getUserName, getFullName } from '../../config/utils';
import { useTranslation } from 'react-i18next';

export default function PeopleView({ nodeData, handleToggle }) {
	const item = nodeData;
	const { t } = useTranslation();
	return (
		<div className='edit-chart-wrapper'>
			<div className='oc-node'>
				{nodeData.currentUser ? (
					<div
						className={
							nodeData.parent && nodeData.parent.length > 0 && nodeData.children && nodeData.children.length > 0
								? `current-user-parent current-user view-people-info people-map`
								: nodeData.parent && nodeData.parent.length > 0
								? `current-user-parent view-people-info people-map`
								: nodeData.children && nodeData.children.length > 0
								? `current-user view-people-info people-map`
								: `view-people-info people-map`
						}
					>
						{nodeData.imagePath ? (
							<Avatar aria-label={t('PeopleViewLoginUser')} className='view-people-map-img' src={nodeData.imagePath} />
						) : (
							<Avatar aria-label={t('PeopleViewLoginUser')} className='view-people-map-img'>
								{getUserName(nodeData)}
							</Avatar>
						)}
					</div>
				) : (
					<Card className='custom-node-card'>
						<CardHeader
							avatar={
								item.imagePath ? (
									<Avatar
										alignItems='flex-start'
										aria-label={t('PeopleViewUserImage')}
										src={item.imagePath}
										className='user-img'
									/>
								) : (
									<Avatar>{getUserName(item)}</Avatar>
								)
							}
							action={
								<IconButton
									aria-label={t('settings')}
									className='more-action-btn'
									onClick={(e) => handleToggle(e, e.currentTarget, nodeData)}
								>
									<KebabIcon />
								</IconButton>
							}
							title={<Typography variant='h4'>{getFullName(item)}</Typography>}
							subheader={
								<Fragment>
									<Typography variant='body2'>{item.designation}</Typography>
									<Typography variant='body2'>{item.department}</Typography>
								</Fragment>
							}
						/>
						<CardContent>
							<div className='people-okrs'>
								{' '}
								{item.objectiveCount} {t('objectives')}, {item.keyResultCount} {t('KeyResults')}{' '}
							</div>
						</CardContent>
					</Card>
				)}
			</div>
		</div>
	);
}
