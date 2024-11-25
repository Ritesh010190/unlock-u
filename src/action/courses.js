import { courseSearchAPI, getAllCourseListAPI } from '../services/courses';

export const courseSearch = (payload) => {
	return () => {
		return courseSearchAPI(payload);
	};
};

export const getAllCourseList = (payload) => {
	return () => {
		return getAllCourseListAPI(payload);
	};
};
