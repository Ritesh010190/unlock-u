import React from 'react';
import { Badge } from '@material-ui/core';
import { ConversationIcon } from '../../../config/svg/CommonSvg';
import { OKRButton } from '../../Common/OKRButton';
import './style.scss';
import { isConversationDisabled } from '../../../config/utils';
import { useTranslation } from 'react-i18next';

export const Conversation: React.FC<any> = (props) => {
	const { handleCfrOpen, kr, okr, type } = props;
	const { t } = useTranslation();
	const handleOpen = (event: any) => {
		handleCfrOpen(event, type, kr, okr, '');
	};

	return (
		<>
			<OKRButton
				handleClick={(e) => handleOpen(e)}
				className={`conversation-btn`}
				disabled={isConversationDisabled(type, okr, kr)}
				icon={
					<Badge variant='dot' className='dot-bubble' color='secondary' invisible={true}>
						<ConversationIcon />
					</Badge>
				}
				buttonType={'disableButtonTooltip'}
				title={isConversationDisabled(type, okr, kr) ? t('conversationDisabled') : t('conversationLabel')}
			/>
		</>
	);
};
