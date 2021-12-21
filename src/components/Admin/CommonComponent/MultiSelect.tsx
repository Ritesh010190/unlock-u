import * as React from 'react';
import Select from 'react-select';

export const MultiSelect: React.FC<any> = (props) => {
	const { userList, employeeList, customFilter, t, key, onSelectEmployee } = props;

	const formatOptionLabel = ({ value, label, emailId }: any) => (
		<div>
			<div className='primary-text'>{label}</div>
			<div className='secondary-text'>{emailId}</div>
		</div>
	);

	return (
		<Select
			key={key}
			isMulti
			closeMenuOnSelect={false}
			options={userList}
			value={employeeList}
			formatOptionLabel={formatOptionLabel}
			placeholder={t('selectFromList')}
			onChange={onSelectEmployee}
			filterOption={customFilter}
			noOptionsMessage={() => t('userNotFound')}
		/>
	);
};
