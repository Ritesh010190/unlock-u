import React, { Fragment } from 'react';
import { Box, FormControlLabel, FormLabel, Switch, TextField, Typography } from '@material-ui/core';
import moment from 'moment';
import DatePicker from '../../Common/DatePicker';
import { IndividualIcon, TeamIcon } from '../../../config/svg/CommonSvg';
import { Enums } from '../../../config/enums';
import { formatDate } from '../../../config/utils';
import { OKRButton } from '../../Common/OKRButton';
import { getLocalStorageItem } from '../../../services/StorageService';

export const KrAcceptAttributeDetail: React.FC<any> = (props) => {
	return (
		<Box className='okr-drawer-content'>
			<Box className='okr-drawer-content-inner'>test</Box>
		</Box>
	);
};
