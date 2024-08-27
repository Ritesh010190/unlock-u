import { requestAIBotDataReader } from '../config/auth';
import {
	aiBotOKRDataReader,

} from '../config/api-url';

export const aiBotOKRDataReaderAPI = (data) => requestAIBotDataReader(`${aiBotOKRDataReader}`, data, 'POST', "https://infoprolearning.unlocku.com/");
