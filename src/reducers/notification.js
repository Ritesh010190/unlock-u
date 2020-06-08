import { FETCH_NOTIFICATION_PENDING, FETCH_NOTIFICATION_SUCCESS, FETCH_NOTIFICATION_FAILED,
    DELETE_NOTIFICATION_PENDING, DELETE_NOTIFICATION_SUCCESS, DELETE_NOTIFICATION_FAILED,
    READ_NOTIFICATION_PENDING, READ_NOTIFICATION_SUCCESS, READ_NOTIFICATION_FAILED
} from './../action/actionTypes';


const INITIAL_STATE = {
    readNotificationSuccess: false,
    deleteNotificationSuccess: false
};

export default function notificationReducer(state = INITIAL_STATE, action) {
	switch (action.type) {
        case FETCH_NOTIFICATION_PENDING:
			return {
				...state,
				messageList: [],
			};
		case FETCH_NOTIFICATION_SUCCESS:
			return {
				...state,
				entity: action.payload.entity,
				entityList: action.payload.entityList,
				messageList: action.payload.messageList,
			};
		case FETCH_NOTIFICATION_FAILED:
			return {
				...state,
				error: action.error,
            };
            
		case READ_NOTIFICATION_PENDING:
			return {
				...state,
				readNotificationSuccess: false
			}
		case READ_NOTIFICATION_SUCCESS:
			return {
				...state,
				readNotificationSuccess: true
			}
		case READ_NOTIFICATION_FAILED:
			return {
				...state,
				readNotificationSuccess: false
            }
        
        case DELETE_NOTIFICATION_PENDING:
			return {
				...state,
				deleteNotificationSuccess: false
			}
		case DELETE_NOTIFICATION_SUCCESS:
			return {
				...state,
				deleteNotificationSuccess: true
			}
		case DELETE_NOTIFICATION_FAILED:
			return {
				...state,
				deleteNotificationSuccess: false
			}
		default:
			return state;
	}
}
