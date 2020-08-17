import React from 'react';
import { Typography, Card, CardContent, CardHeader, Box } from '@material-ui/core';
import { SteppedLineTo } from 'react-lineto';
import { KebabIcon } from '../../config/svg/globalSvg';
import Contributors from '../MyGoal/Contributors';
import OkrProgress from '../MyGoal/OkrProgress';

export default function KeyCards({ nodeData, classes }) {
	console.log(nodeData);
	return (
		<div style={{ marginTop: '70px', display: 'flex' }}>
			<div style={{ display: 'flex', marginTop: '10px' }}>
				{nodeData.myGoalsDetails &&
					nodeData.myGoalsDetails.map((keys) => (
						<div style={{ padding: '10px' }} className={'child_card' + keys.goalKeyId}>
							<Card className={classes.root}>
								<CardHeader
									className={classes.cardHeader}
									action={<KebabIcon />}
									titleTypographyProps={{ variant: 'caption', textAlign: 'left' }}
								/>
								<CardContent className={classes.cardHeader}>
									<Typography color='textSecondary' variant='body2' gutterBottom>
										{keys.keyDescription}{' '}
									</Typography>
									<Box display='flex' alignItems='center' className='contributors'>
										<Contributors type='kr' contributors={nodeData.contributors} />
									</Box>
									<div className='okr-progress'>
										<OkrProgress
											type='kr'
											id={keys.goalKeyId}
											okr={nodeData}
											value={keys.score}
											dueDate={keys.dueDate}
										/>
									</div>
								</CardContent>
							</Card>
							<SteppedLineTo
								from={'card_main' + nodeData.goalObjectiveId}
								to={'child_card' + keys.goalKeyId}
								delay={true}
								zIndex={1}
								borderWidth={2}
								borderColor={'#3fa9fff2'}
							/>
						</div>
					))}
			</div>
		</div>
	);
}
