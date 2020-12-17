import * as actionTypes from '../../action/actionTypes';
import notificationReducer from '../../reducers/notification';

describe('Notification reducer', () => {
	it('should handle initial state', () => {
		expect(notificationReducer(undefined, {})).toEqual({
			listNotificationPending: false,
			listNotificationSuccess: false,
			listNotificationResult: [],
			listNotificationError: '',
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

	it('should handle FETCH_NOTIFICATION_SUCCESS', () => {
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
			listNotificationPending: false,
			listNotificationSuccess: true,
			listNotificationResult: { key: 'value' },
		});
	});

	it('should handle FETCH_NOTIFICATION_FAILED', () => {
		expect(
			notificationReducer(
				{
					listNotificationPending: true,
					listNotificationSuccess: true,
					listNotificationError: {},
				},
				{
					type: actionTypes.FETCH_NOTIFICATION_FAILED,
					error: { Error: '400' },
				}
			)
		).toEqual({
			listNotificationPending: false,
			listNotificationSuccess: false,
			listNotificationError: { Error: '400' },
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
});
