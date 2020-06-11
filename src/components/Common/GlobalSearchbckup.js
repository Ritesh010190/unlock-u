import React from 'react';
import TextField from '@material-ui/core/TextField';
import Autocomplete from '@material-ui/lab/Autocomplete';
import Grid from '@material-ui/core/Grid';
import Typography from '@material-ui/core/Typography';
import parse from 'autosuggest-highlight/parse';
import match from 'autosuggest-highlight/match';

import debounce from 'lodash/debounce';
import { Avatar } from '@material-ui/core';

export default function Header(props) {
	const [value, setValue] = React.useState(null);
	const [inputValue, setInputValue] = React.useState('');
	const [options, setOptions] = React.useState([]);

	const { searchEmployee, searchResult } = props;

	const fetch = React.useMemo(
		() =>
			debounce((request) => {
				searchEmployee(request.input);
			}, 200),
		[searchEmployee]
	);

	React.useEffect(() => {
		if (inputValue === '') {
			setOptions([]);
			return undefined;
		} else {
			fetch({ input: inputValue });
		}

		if (searchResult.length > 0) {
			setOptions(searchResult);
		}
	}, [value, inputValue, fetch, searchResult]);

	const getUserName = (userObj) => {
		if (userObj && userObj.firstName && userObj.lastName) {
			return `${userObj.firstName.charAt(0)}${userObj.lastName.charAt(0)}`;
		}
		return userObj && userObj.firstName ? userObj.firstName.slice(2) : '';
	};

	return (
		<Autocomplete
			id='google-map-demo'
			style={{ width: 300 }}
			getOptionLabel={(option) => (typeof option === 'string' ? option : option.firstName)}
			filterOptions={(x) => x}
			options={options}
			autoComplete
			includeInputInList
			filterSelectedOptions
			value={value}
			onChange={(event, newValue) => {
				console.log('onchange======>');
				setValue(newValue);
			}}
			onInputChange={(event, newInputValue) => {
				console.log('input------>');
				setInputValue(newInputValue);
			}}
			renderInput={(params) => <TextField {...params} placeholder='Search Employee(s)' variant='outlined' fullWidth />}
			renderOption={(option, { inputValue }) => {
				console.log(option);
				const matches = match(option.firstName, inputValue);
				const parts = parse(option.firstName, matches);

				return (
					<Grid container alignItems='center'>
						<Grid item>
							<Avatar>{getUserName(option)}</Avatar>
						</Grid>
						<Grid item xs>
							{parts.map((part, index) => (
								<span key={index} style={{ fontWeight: part.highlight ? 700 : 400 }}>
									{part.text}
								</span>
							))}

							<Typography variant='body2' color='textSecondary'>
								{option.firstName}
							</Typography>
						</Grid>
					</Grid>
				);
			}}
		/>
	);
}
