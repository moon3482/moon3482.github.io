import type { Career } from '../../types';
import { safeJsonParse } from '../util/safeJsonParse';

// 환경변수에서 경력 데이터 로드, 없으면 빈 배열
export const mobileCareers: Career[] = safeJsonParse(import.meta.env.VITE_MOBILE_CAREER_DATA, []);
export const backendCareers: Career[] = safeJsonParse(import.meta.env.VITE_BACKEND_CAREER_DATA, []);

/** 보여줄 분야에 해당하는 경력을 입사일 기준 최신순으로 돌려준다. */
export function careersFor(showMobile: boolean, showBackend: boolean): Career[] {
	return [...(showMobile ? mobileCareers : []), ...(showBackend ? backendCareers : [])].sort(
		(a, b) => {
			if (a.joining > b.joining) return -1;
			if (a.joining < b.joining) return 1;
			return 0;
		}
	);
}
