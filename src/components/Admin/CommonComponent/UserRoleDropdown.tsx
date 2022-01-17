import { Box, Typography } from '@material-ui/core';
import React, { useState } from 'react';
import Select from 'react-select';

const options = [
	{ value: 'chocolate', label: 'Chocolatesadsad' },
	{ value: 'strawberry', label: 'Strawberry' },
	{ value: 'vanilla', label: 'Vanilla' },
	{ value: 'chocolate', label: 'Chocolatesadsad' },
	{ value: 'strawberry', label: 'Strawberry' },
	{ value: 'vanilla', label: 'Vanilla' },
];
export const USerRoleDropDown: React.FC<any> = (props) => {
	const [selectedOption, setSelectedOption] = useState(null);
	const formatOptionLabel = ({ value, label }: any) => {
		switch (value) {
			default:
				return (
					<Box className='role-info'>
						<Typography variant='h4'>{value}</Typography>
						{/* <Typography variant='body2'>{label}</Typography> */}
					</Box>
				);
		}
	};
	return (
		<Select
			defaultValue={selectedOption}
			onChange={(e: any) => {
				setSelectedOption(null);
			}}
			options={options}
			formatOptionLabel={formatOptionLabel}
			isSearchable={false}
			//menuIsOpen={true}
			className={'user-role-dropdown field-col1'}
			classNamePrefix={'user-role'}
		/>
	);
};
