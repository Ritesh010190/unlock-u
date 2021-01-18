import React from 'react';
import { Box, Button, Container } from '@material-ui/core';
import { Color, DefaultProps } from './dataTypes';
import { useStyles } from './styles';
import './index.scss';
import { OKRTextField } from './OKRTextField';

export const TypeScriptPOC: React.FC<any> = (_props) => {
	const classes = useStyles();
	const testData: DefaultProps = {
		id: 1,
		name: 'User',
		isActive: true,
		date: '',
		handleClick: (event: any) => {
			console.log(event);
		},
	};

	return (
		<Container fixed className='customClass'>
			<Box className={classes.root}>Hi {testData.name}, I am tsx</Box>
			<OKRTextField
				label='My Custom Text Field'
				variant='outlined'
				customClass='textFieldBaseClass'
				textColor={Color.OPEN}
			/>
			<Box component='div'>
				<Button onClick={testData.handleClick}>Click Me!</Button>
			</Box>
		</Container>
	);
};
