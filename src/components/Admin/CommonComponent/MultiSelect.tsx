import * as React from 'react';
import Select from 'react-select';
 
export const MultiSelect: React.FC<any> = (props) => {
    const {userList, value, customFilter, t } = props;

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
            key={1}
            isMulti
            closeMenuOnSelect={false}
            options={userList}
            value={value}
            formatOptionLabel={formatOptionLabel}
            placeholder={t('selectFromList')}
            onChange={props.onSelectEmployee}
            filterOption={customFilter}
        />
    );
}