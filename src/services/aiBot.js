import { requestAIBot, requestAIBotDataReader } from '../config/auth';
import {
	aiBotLogin,
	aiBotOKRDataReader,
	aiBotChatOKR

} from '../config/api-url';

export const aiAuthorLoginAPI = (data) => requestAIBot(`${aiBotLogin}`, data, 'POST', 'https://aiauthor-dev.unlocku.com');
export const aiBotOKRDataReaderAPI = (data) => requestAIBotDataReader(`${aiBotOKRDataReader}`, data, 'POST', "https://infoprolearning.unlocku.com/");

export const aiChatOKRAPI = (data) => requestAIBot(`${aiBotChatOKR}`, data, 'POST', 'https://aiauthor-dev.unlocku.com');

