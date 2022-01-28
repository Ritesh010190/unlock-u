import { Box, Tabs, Tab, Typography, Avatar } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import '../../styles/textInlineEdit.scss';
import { EditIcon } from '../../svg/CommonSvgIcon';
import { DropDownTreeComponent } from '@syncfusion/ej2-react-dropdowns';
import '../../../../../node_modules/@syncfusion/ej2-base/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-inputs/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-buttons/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-navigations/styles/material.css';
import '../../../../../node_modules/@syncfusion/ej2-react-dropdowns/styles/material.css';

export const AddTeamForm: React.FC<any> = (props) => {
	const { selectedAddNewUserTab, handleTabChange } = props;
	const { t } = useTranslation();
	const [inlineEdit, setInlineEdit] = React.useState(false);

	const handleClick = () => {
		setInlineEdit(true);
	};
	function a11yProps(index: number) {
		return {
			id: `admin-tab-${index}`,
			'aria-controls': `admin-tabpanel-${index}`,
		};
	}
	const data = [
		{
			code: 'AF',
			name: 'Africa',
			countries: [
				{ code: 'NGA', name: 'Nigeria' },
				{ code: 'EGY', name: 'Egypt' },
				{ code: 'ZAF', name: 'South Africa' },
			],
		},
		{
			code: 'AS',
			name: 'Asia',
			expanded: true,
			countries: [
				{ code: 'CHN', name: 'China' },
				{ code: 'IND', name: 'India', selected: true },
				{ code: 'JPN', name: 'Japan' },
			],
		},
		{
			code: 'EU',
			name: 'Europe',
			countries: [
				{ code: 'DNK', name: 'Denmark' },
				{ code: 'FIN', name: 'Finland' },
				{ code: 'AUT', name: 'Austria' },
			],
		},
		{
			code: 'NA',
			name: 'North America',
			countries: [
				{ code: 'USA', name: 'United States of America' },
				{ code: 'CUB', name: 'Cuba' },
				{ code: 'MEX', name: 'Mexico' },
			],
		},
	];

	//let data = dataSource.defaultData as any;
	let fields: any = { dataSource: data, value: 'id', text: 'name', child: 'subChild' };
	return (
		<Fragment>
			<Tabs
				className='admin-tabs drawer-tabs'
				value={selectedAddNewUserTab}
				onChange={handleTabChange}
				aria-label='Admin Tabs'
			>
				<Tab label={'Team Details'} value={0} {...a11yProps(0)} />
			</Tabs>
			<Box className='drawer-tabs-panel'>
				<form className='drawer-form-fields' noValidate autoComplete='off'>
					<Box className='drawer-input-field'>
						<Box className='user-detail user-team-detail'>
							<Avatar className='user-avatar' key={`user-icon-`} src={''}>
								GM
							</Avatar>
							<Box className='user-info'>
								<Box className='title-inline-field'>
									<Box className='title-field'>
										<Typography variant='h4'>
											Accounts and Finance
											<OKRButton handleClick={(e) => handleClick()} className='editIcon' icon={<EditIcon />} />
										</Typography>
									</Box>
									{inlineEdit && <TextInlineEdit {...props} inlineEdit={inlineEdit} setInlineEdit={setInlineEdit} />}
								</Box>
							</Box>
						</Box>
						<DropDownTreeComponent
							id='dropdowntree'
							fields={fields}
							width={'350px'}
							footerTemplate={'this is footer'}
						/>
					</Box>
				</form>
			</Box>
		</Fragment>
	);
};
