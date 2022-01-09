import React, { Fragment, useCallback, useEffect, useState } from 'react';
import { Chip, InputAdornment, TextField } from '@material-ui/core';
import { useTranslation } from 'react-i18next';
import { Autocomplete } from '@material-ui/lab';
import _ from 'lodash';
import { SearchIcon } from '../svg/CommonSvgIcon';

interface OptionDataProps {
	id: number | string;
	label: string;
	otherData?: any;
}
interface AutoCompleteChipsProps {
	label:string;
	placeHolder:string;
	maxSelection: number;
	selectedValue: OptionDataProps[];
	setSelectedValue:(event: any) => void;
	optionsList: OptionDataProps[];
	fetchAsyncData: boolean;
	performSearch:(value: string) => void;
}
export const AutoCompleteChips: React.FC<AutoCompleteChipsProps> = (props) => {
	const { label, placeHolder, maxSelection, selectedValue, setSelectedValue, optionsList, fetchAsyncData, performSearch } = props;
	const [options, setOptions] = useState<OptionDataProps[]>([]);
	useEffect(() => {
		setOptions(optionsList);
	}, [optionsList]);
	const { t } = useTranslation();
	const [error, setError] = useState<any>({
		isError: false,
		errorMessage:''
	});
	const updateSelection = (selectedVal: any) => {
		if(selectedVal.length === 0){
			setSelectedValue([]);
			setError({
				isError: false,
				errorMessage:''
			})
		} else {
			if(maxSelection === 1) {
				if(selectedValue.length> 0){
					setSelectedValue(selectedVal.filter((value: any) => value.id !== selectedValue[0].id));
				} else {
					setSelectedValue(selectedVal);
				}
			} else {
				if(selectedVal.length < maxSelection || selectedValue.length < maxSelection){
					setSelectedValue(selectedVal);
					setError({
						isError: false,
						errorMessage:''
					})
				} else {
					setError({
						isError: true,
						errorMessage: t('maxSelectionError', { maxSelection: maxSelection })
					})
				}
			}
		}
	}
	const handleSearchThrottled = (e:any) => {
		e.preventDefault();
		const { value } = e.target;
		delayedQuery(value);
	};
	const delayedQuery = useCallback(
		_.debounce((q) => _handleSearch(q), 800),
		[]
	);
	const _handleSearch = async (value: string) => {
		if(value.trim() !== '') {
			if(fetchAsyncData === true) {
				performSearch(value)
			} else {
				let searchOptions = optionsList.filter((optionValue: OptionDataProps) => optionValue.label.toLowerCase().includes(value.toLowerCase()));
				console.log(searchOptions);
				setOptions(searchOptions);
			}
		} else {
			setOptions(optionsList);
		}
	}

	return <Autocomplete
				freeSolo
				value={selectedValue}
				className='field-col2'
				classes={{ popper: 'autocomplete-popper' }}
				disableClearable
				options={options}
				getOptionLabel={(option) => option.label}
				multiple={true}
				onChange={(event, value) => {
					updateSelection(value);
				}}
				renderInput={(params: any) => (
					<TextField
						{...params}
						label={
							<Fragment>
								{label}
							</Fragment>
						}
						placeholder={placeHolder}
						InputLabelProps={{
							shrink: true,
						}}
						InputProps={{
							...params.InputProps,
							startAdornment: (
								<>
								  <InputAdornment position="start">
									<SearchIcon />
								  </InputAdornment>
								  {params.InputProps.startAdornment}
								</>
							  )
						}}
						onChange={(e) => handleSearchThrottled(e)}
						error={error.isError === true && error.errorMessage !== ''}
						helperText={error.isError === true && error.errorMessage !== '' ? error.errorMessage : ''}
					/>
				)}
		/>
};