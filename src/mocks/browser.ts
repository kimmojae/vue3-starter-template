import { setupWorker } from 'msw/browser'
import { handlers } from './handlers/index'

/**
 * MSW Browser Worker 설정
 * 브라우저 환경에서 API 요청을 가로채고 Mock 응답 반환
 */
export const worker = setupWorker(...handlers)
