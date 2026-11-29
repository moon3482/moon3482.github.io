// 환경변수(GitHub Secrets)로 들어오는 JSON을 안전하게 파싱한다.
// 빌드 시점(사전 렌더링)에도 파싱해야 내용이 정적 HTML에 포함된다.
export function safeJsonParse<T>(jsonString: string | undefined, fallback: T): T {
	if (!jsonString || jsonString.trim() === '') {
		return fallback;
	}
	try {
		return JSON.parse(jsonString);
	} catch (error) {
		console.warn('JSON parse error:', error);
		return fallback;
	}
}
