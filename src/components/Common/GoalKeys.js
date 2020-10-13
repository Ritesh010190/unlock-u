import React from 'react';
import { Typography, ListItemText, ListItem } from '@material-ui/core';

export default function GoalKeys(props) {
	const { item } = props;
	return (
		<ListItem className='okr-col1'>
			<ListItemText
				primary={
					<Typography>{item.keyDescription}</Typography>
				}
			/>
		</ListItem>
	);
}
