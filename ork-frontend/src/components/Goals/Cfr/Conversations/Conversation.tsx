import React, { useEffect } from 'react';
import { ConversationIcon } from '../../../../config/svg/CommonSvg';
import { OKRButton } from '../../common/GoalsButton';
//import '../../style.scss';
import { isConversationDisabled, isConversationUnread } from '../../../../config/utils';
import { useTranslation } from 'react-i18next';
import { getLocalStorageItem, removeLocalStorageItem } from '../../../../services/StorageService';

export const Conversation: React.FC<any> = (props) => {
	const { handleCfrOpen, kr, okr, type, selectTab, currentUser } = props;
	const { t } = useTranslation();

	//notification conversation Highlight
	useEffect(() => {
		if (Boolean(getLocalStorageItem('conversationHighlight'))) {
			handleCfrOpen({}, type, kr, okr, selectTab);
		}
		setTimeout(() => {
			removeLocalStorageItem('conversationHighlight');
		}, 7000);
	}, [getLocalStorageItem('conversationHighlight')]);

	const handleOpen = (event: any) => {
		handleCfrOpen(event, type, kr, okr, selectTab);
	};
	const keyData = type === 2 ? kr : okr;
	const id = type === 1 ? okr.goalObjectiveId : keyData.goalKeyId;
	return (
		<>
			<OKRButton
				handleClick={(e) => handleOpen(e)}
				className={`conversation-btn`}
				wrapClassName={'conversation-btn-wrap'}
				id={`conv-btn-${id}`}
				disabled={isConversationDisabled(type, okr, kr, currentUser)}
				icon={
					<span className='MuiBadge-root dot-bubble' style={{ position: 'relative', display: 'inline-flex' }}>
						<ConversationIcon />
						{isConversationUnread(type, okr, kr) && (
							<span
								className='MuiBadge-dot MuiBadge-anchorOriginTopRightRectangle'
								style={{
									position: 'absolute',
									top: 0,
									right: 0,
									width: 6,
									height: 6,
									borderRadius: '50%',
									backgroundColor: '#f44336',
								}}
							/>
						)}
					</span>
				}
				buttonType={'disableButtonTooltip'}
				title={isConversationDisabled(type, okr, kr) ? t('conversationDisabled') : t('conversationLabel')}
			/>
		</>
	);
};
