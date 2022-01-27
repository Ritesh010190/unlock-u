import { Box, Tabs, Tab, Typography, Avatar } from '@material-ui/core';
import React, { Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { OKRButton } from '../../../Common/OKRButton';
import { TextInlineEdit } from '../../CommonComponent/TextInlineEdit';
import '../../styles/textInlineEdit.scss';
import { EditIcon } from '../../svg/CommonSvgIcon';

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
					</Box>
				</form>
			</Box>
		</Fragment>
	);
};
