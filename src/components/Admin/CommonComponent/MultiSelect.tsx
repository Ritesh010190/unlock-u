import * as React from 'react';
import Select from 'react-select';
 
export const MultiSelect: React.FC<any> = (props) => {
    const {userList, employeeList, customFilter, t, key } = props;

    const formatOptionLabel = ({ value, label, emailId }: any) => (
		<div>
			<div>
				<b>{label}</b>
			</div>
			<div>{emailId}</div>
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
            onChange={props.onSelectEmployee}
            filterOption={customFilter}
        />
    );
}