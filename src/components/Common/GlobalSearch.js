import React from 'react';
import Autocomplete from '@material-ui/lab/Autocomplete';
import { Avatar, Typography, Grid, TextField } from '@material-ui/core';
import throttle from 'lodash/throttle';

export default function GlobalSearch() {
	return (
		<Autocomplete
			freeSolo
			style={{ width: 300 }}
			getOptionLabel={(option) => (typeof option === 'string' ? option : option.description)}
			filterOptions={(x) => x}
			options={[]}
			autoComplete
			includeInputInList
			filterSelectedOptions
			renderInput={(params) => <TextField {...params} variant='outlined' fullWidth placeholder='Search Employee(s)' />}
			renderOption={(option) => {
				return (
					<Grid container alignItems='center'>
						<Grid item>
							<Avatar alt={''} src={''} />
						</Grid>
						<Grid item xs>
							<Typography variant='body2' color='textSecondary'>
								{''}
							</Typography>
						</Grid>
					</Grid>
				);
			}}
		/>
	);
}
