import React from 'react';
import { makeStyles } from '@material-ui/core/styles';
import { Box, Slider, LinearProgress } from '@material-ui/core';
import Card from '@material-ui/core/Card';
import CardHeader from '@material-ui/core/CardHeader';
import CardContent from '@material-ui/core/CardContent';
import Avatar from '@material-ui/core/Avatar';
import IconButton from '@material-ui/core/IconButton';
import Typography from '@material-ui/core/Typography';
import { red } from '@material-ui/core/colors';
import MoreVertIcon from '@material-ui/icons/MoreVert';

const useStyles = makeStyles((theme) => ({
	avatar: {
		backgroundColor: red[500],
	},
}));

export const OkrCard: React.FC<any> = (props) => {
	const classes = useStyles();
	const progress:number = 10;
	const getCardColor = (score:number) => {
		let color = '#bdbdbd';
		let colorClass = 'grey';
		if (score > 0) {
			if (score >= 20 && score <= 30) {
				color = '#ffc200'; //yellow
				colorClass = 'yellow';
			} else if (score > 30) {
				color = '#ff2200'; //red
				colorClass = 'red';
			} else if (score < 20) {
				color = '#60A917'; //green
				colorClass = 'green';
			}
		}
		return colorClass;
	}
	return (
		<Box className='okr-card-main'>
			
			<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

		
			<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

		
			<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

		
			<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

		
			<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

		
			<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
		
				<Card className='okr-card-data'>
				<CardHeader
					avatar={
						<Avatar aria-label="recipe" className={classes.avatar}>
							R
						</Avatar>
					}
					action={
						<IconButton aria-label="settings">
							<MoreVertIcon />
						</IconButton>
					}
					title="Shrimp and Chorizo Paella"
					subheader="September 14, 2016"
				/>
				<CardContent>
					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

					<Box className='obj-progress'>
						<div  className={`progress-main disp-flex `}>
						<Typography variant='body2' className={`progress-text disp-flex ${getCardColor(progress)}`}>{"0% Progress in last 7 Days"}</Typography>
						<Typography variant='body2' className="text-percentage disp-flex">{progress + "%"}</Typography>
						</div>
						<LinearProgress className={`linear-slider ${getCardColor(progress)}`} variant="determinate" value={progress} />
						<Typography variant='body2'>{}</Typography>
					</Box>
				</CardContent>
			</Card>

		</Box>
	);
}