import * as actionTypes from '../../action/actionTypes';
import notificationReducer from '../../reducers/notification';

describe('Notification reducer', () => {
	it('should handle initial state', () => {
		expect(notificationReducer(undefined, {})).toEqual({
			userUnreadNotificationStatus: '',
			userUnreadNotificationResult: [],
			adminUnreadNotificationStatus: '',
			adminUnreadNotificationResult: [],
			listNotificationPending: false,
			listNotificationSuccess: false,
			listNotificationResult: [],
			listNotificationForAdminPending: false,
			listNotificationForAdminSuccess: false,
			listNotificationForAdminResult: [],
			readNotificationSuccess: false,
			deleteNotificationSuccess: false,
		});
	});

	it('should handle FETCH_NOTIFICATION_PENDING', () => {
		expect(
			notificationReducer(
				{
					listNotificationPending: false,
					listNotificationSuccess: true,
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_PENDING,
				}
			)
		).toEqual({
			listNotificationPending: true,
			listNotificationSuccess: false,
		});
	});

	xit('should handle FETCH_NOTIFICATION_SUCCESS', () => {
		expect(
			notificationReducer(
				{
					listNotificationPending: false,
					listNotificationSuccess: true,
					listNotificationResult: {},
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			userUnreadNotificationStatus: '',
			userUnreadNotificationResult: [],
			adminUnreadNotificationStatus: '',
			adminUnreadNotificationResult: [],
			listNotificationPending: false,
			listNotificationSuccess: true,
			listNotificationResult: { key: 'value' },
			listNotificationForAdminPending: false,
			listNotificationForAdminSuccess: false,
			listNotificationForAdminResult: [],
			readNotificationSuccess: false,
			deleteNotificationSuccess: false,
		});
	});

	it('should handle FETCH_NOTIFICATION_FAILED', () => {
		expect(
			notificationReducer(
				{
					listNotificationPending: true,
					listNotificationSuccess: true,
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listNotificationPending: false,
			listNotificationSuccess: false,
		});
	});

	it('should handle READ_NOTIFICATION_PENDING', () => {
		expect(
			notificationReducer(
				{
					readNotificationSuccess: true,
				},
				{
					type: actionTypes.READ_NOTIFICATION_PENDING,
				}
			)
		).toEqual({
			readNotificationSuccess: false,
		});
	});

	it('should handle READ_NOTIFICATION_SUCCESS', () => {
		expect(
			notificationReducer(
				{
					readNotificationSuccess: false,
				},
				{
					type: actionTypes.READ_NOTIFICATION_SUCCESS,
					payload: {},
				}
			)
		).toEqual({
			readNotificationSuccess: true,
		});
	});

	it('should handle FETCH_NOTIFICATION_FAILED', () => {
		expect(
			notificationReducer(
				{
					readNotificationSuccess: true,
				},
				{
					type: actionTypes.READ_NOTIFICATION_FAILED,
					error: {},
				}
			)
		).toEqual({
			readNotificationSuccess: false,
		});
	});

	it('should handle DELETE_NOTIFICATION_PENDING', () => {
		expect(
			notificationReducer(
				{
					deleteNotificationSuccess: true,
				},
				{
					type: actionTypes.DELETE_NOTIFICATION_PENDING,
				}
			)
		).toEqual({
			deleteNotificationSuccess: false,
		});
	});

	it('should handle DELETE_NOTIFICATION_SUCCESS', () => {
		expect(
			notificationReducer(
				{
					deleteNotificationSuccess: false,
				},
				{
					type: actionTypes.DELETE_NOTIFICATION_SUCCESS,
					payload: {},
				}
			)
		).toEqual({
			deleteNotificationSuccess: true,
		});
	});

	it('should handle DELETE_NOTIFICATION_FAILED', () => {
		expect(
			notificationReducer(
				{
					deleteNotificationSuccess: true,
				},
				{
					type: actionTypes.DELETE_NOTIFICATION_FAILED,
					error: {},
				}
			)
		).toEqual({
			deleteNotificationSuccess: false,
		});
	});

	it('should handle FETCH_NOTIFICATION_ADMIN_PENDING', () => {
		expect(
			notificationReducer(
				{
					listNotificationForAdminPending: false,
					listNotificationForAdminSuccess: false,
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_ADMIN_PENDING,
				}
			)
		).toEqual({
			listNotificationForAdminPending: true,
			listNotificationForAdminSuccess: false,
		});
	});

	it('should handle FETCH_NOTIFICATION_ADMIN_SUCCESS', () => {
		expect(
			notificationReducer(
				{
					listNotificationForAdminPending: false,
					listNotificationForAdminSuccess: false,
					listNotificationForAdminResult: {},
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_ADMIN_SUCCESS,
					payload: {
						entity: { key: 'value' },
					},
				}
			)
		).toEqual({
			listNotificationForAdminPending: false,
			listNotificationForAdminSuccess: true,
			listNotificationForAdminResult: { key: 'value' },
		});
	});

	it('should handle FETCH_NOTIFICATION_ADMIN_FAILED', () => {
		expect(
			notificationReducer(
				{
					listNotificationForAdminPending: false,
					listNotificationForAdminSuccess: false,
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_ADMIN_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listNotificationForAdminPending: false,
			listNotificationForAdminSuccess: false,
		});
	});

	it('should handle RESET_NOTIFICATION', () => {
		expect(
			notificationReducer(
				{
					deleteNotificationSuccess: true,
					readNotificationSuccess: true,
				},
				{
					type: actionTypes.RESET_NOTIFICATION,
				}
			)
		).toEqual({
			deleteNotificationSuccess: false,
			readNotificationSuccess: false,
		});
	});
});
