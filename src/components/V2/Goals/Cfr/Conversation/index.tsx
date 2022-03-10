import * as React from 'react';
import { useTranslation } from 'react-i18next';
import { NoRecord } from '../NoRecord';
import ConversationImg from '../../../../../images/no-found-conversation.svg';
import { Box } from '@material-ui/core';

export const Conversation: React.FC<any> = (props) => {
	const { t } = useTranslation();

	return (
		<>
			<Box className='tab-panel-inner no-record-available'>
				{/*added class when no record 'no-record-available'*/}
				<NoRecord
					{...props}
					noRecordHead={t('noConversationHead')}
					noRecordMsg={t('noConversationMsg')}
					noRecordImg={ConversationImg}
				/>
			</Box>
		</>
	);
};
