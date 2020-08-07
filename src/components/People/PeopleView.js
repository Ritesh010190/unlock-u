import React, { Fragment } from 'react';
import { Card, CardHeader, Avatar, IconButton, CardContent, Typography, Button } from '@material-ui/core';
import { KebabIcon } from '../../config/svg/globalSvg';
import { getUserName, getFullName } from '../../config/utils';

export default function PeopleView({ nodeData, handleToggle }) {
	const item = nodeData;

	return (
		<Fragment>
			{nodeData.currentUser ? (
				<div className='view-people-info'>
					{nodeData.imagePath ? (
						<Avatar aria-label='login user' className='view-people-img' src={nodeData.imagePath} />
					) : (
							<Avatar aria-label='login user' className='view-people-img'>
								{getUserName(nodeData)}
							</Avatar>
						)}
				</div>
			) : (
					<Card className='objective-info-inner-card'>
						<CardHeader
							action={
								<IconButton
									aria-label='settings'
									className='more-action-btn'
									onClick={(e) => handleToggle(e, e.currentTarget, nodeData)}
								>
									<KebabIcon />
								</IconButton>
							}
						/>
						<CardContent className='card-content'>
							{item.imagePath ? (
								<Avatar aria-label='recipe' src={item.imagePath} className='user-img' />
							) : (
									<Avatar>{getUserName(item)}</Avatar>
								)}
							<div className='user-detail'>
								<Typography variant='h3'>{getFullName(item)}</Typography>
								<Typography variant='body'>{item.designation}</Typography>
								<Typography variant='body'>{item.department}</Typography>
							</div>
							<Button className='result-btn'>
								{' '}
								{item.objectiveCount} Objectives, {item.keyResultCount} Key Results{' '}
							</Button>
						</CardContent>
					</Card>
				)}
		</Fragment>
	);
}
