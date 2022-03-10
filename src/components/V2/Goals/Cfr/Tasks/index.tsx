import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import NotesImg from '../../../../../images/no-found-notes.svg';
import { Box } from '@material-ui/core';

export const Tasks: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='tab-panel-inner no-record-available'>
				{/*added class when no record 'no-record-available'*/}
				<NoRecord
					{...props}
					noRecordHead={t('noNotesHead')}
					noRecordMsg={t('noNotesMessage')}
					noRecordImg={NotesImg}
					noImgWidth={148}
				/>
			</Box>
		</>
	);
};
