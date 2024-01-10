import React, { useState, useEffect, Fragment } from 'react';
import { useTranslation } from 'react-i18next';
import { Box } from '@material-ui/core';
import CkEditor from '../../../Common/CkEditor/CkEditor';

export const PipImprovements = (props: any) => {
	const { t } = useTranslation();
	return (
		<Box className='pip-improvements-area'>
			<CkEditor
				placeHolderText={t('areaOfImprovementPlaceholder')}
				showEmoticons={true}
				value={''}
				handleEditorChange={(value: string) => {}}
			/>
		</Box>
	);
};
