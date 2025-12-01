import { http, HttpResponse, delay } from 'msw'
import type { User } from '@/types/models/user'

/**
 * API Prefix (환경변수에서 가져오기)
 */
const API_PREFIX = import.meta.env.VITE_API_PREFIX || '/api'

/**
 * Mock 인증 데이터
 */
const validCredentials = {
  email: 'test@example.com',
  password: 'password123',
}

const mockUser: User = {
  id: 1,
  name: 'John Doe',
  email: 'john@example.com',
  role: 'admin',
}

/**
 * Auth 관련 MSW 핸들러
 */
export const authHandlers = [
  // POST /api/auth/login - 로그인
  http.post(`${API_PREFIX}/auth/login`, async ({ request }) => {
    await delay(1000)

    const body = (await request.json()) as { email: string; password: string }

    // 테스트용 계정 검증
    if (body.email === validCredentials.email && body.password === validCredentials.password) {
      return HttpResponse.json({
        data: {
          user: mockUser,
          access_token: 'mock-jwt-token-12345',
          refresh_token: 'mock-refresh-token-67890',
        },
        message: 'Login successful',
        status: 200,
      })
    }

    // 잘못된 인증 정보
    return HttpResponse.json(
      {
        message: 'Invalid credentials',
        status: 401,
        code: 'INVALID_CREDENTIALS',
      },
      { status: 401 }
    )
  }),

  // GET /api/protected - 인증 필요한 엔드포인트
  http.get(`${API_PREFIX}/protected`, async ({ request }) => {
    await delay(300)

    const authHeader = request.headers.get('Authorization')

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return HttpResponse.json(
        {
          message: 'Unauthorized',
          status: 401,
          code: 'UNAUTHORIZED',
        },
        { status: 401 }
      )
    }

    return HttpResponse.json({
      data: { message: 'You have access to protected resource' },
      status: 200,
    })
  }),
]
