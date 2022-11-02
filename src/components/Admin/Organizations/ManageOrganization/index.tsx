import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Box, InputAdornment, TextField, Typography } from '@material-ui/core';
import { SearchIcon } from '../../../../config/svg/CommonSvgIcon';

export const ManageOrganization: React.FC<any> = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='manage-org-area'>
			{/* Remove the above box when this component bind under org Tab */}
			<Box className='admin-tabpanel-inner'>
				<Box className='admin-tabpanel-head'>
					<Box className='admin-tabpanel-head-left'>
						<Typography variant='h2'>Manage Organizations</Typography>
					</Box>
					<Box className='admin-tabpanel-head-right'>
						<Box className='user-search'>
							<TextField
								className='search-text-field'
								id='user-src-field'
								placeholder={t('searchPeople')}
								fullWidth
								//value={searchValue}
								//onChange={(e) => handleChange(e)}
								//onKeyDown={(e) => searchClicked(e)}
								InputProps={{
									startAdornment: (
										<InputAdornment position='start'>
											<SearchIcon />
										</InputAdornment>
									),
								}}
							/>
						</Box>
					</Box>
				</Box>
			</Box>
		</Box>
	);
};
