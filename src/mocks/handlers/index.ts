import { userHandlers } from './users'
import { authHandlers } from './auth'

/**
 * 모든 MSW 핸들러 통합
 */
export const handlers = [...userHandlers, ...authHandlers]
