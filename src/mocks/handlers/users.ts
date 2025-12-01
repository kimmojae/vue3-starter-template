import { http, HttpResponse, delay } from 'msw'
import type { User } from '@/types/models/user'
import type { ApiResponse } from '@/types/common'

/**
 * API Prefix (환경변수에서 가져오기)
 */
const API_PREFIX = import.meta.env.VITE_API_PREFIX || '/api'

/**
 * Mock 사용자 데이터
 */
const mockUsers: User[] = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'admin' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'user' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'user' },
]

/**
 * User 관련 MSW 핸들러
 */
export const userHandlers = [
  // GET /api/users - 사용자 목록 조회
  http.get(`${API_PREFIX}/users`, async () => {
    await delay(500)

    return HttpResponse.json<ApiResponse<User[]>>({
      data: mockUsers,
      message: 'Users fetched successfully',
      status: 200,
    })
  }),

  // GET /api/users/:id - 사용자 상세 조회
  http.get(`${API_PREFIX}/users/:id`, async ({ params }) => {
    await delay(300)

    const userId = Number(params.id)
    const user = mockUsers.find((u) => u.id === userId)

    if (!user) {
      return HttpResponse.json(
        {
          message: 'User not found',
          status: 404,
          code: 'USER_NOT_FOUND',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json<ApiResponse<User>>({
      data: user,
      message: 'User fetched successfully',
      status: 200,
    })
  }),

  // POST /api/users - 사용자 생성
  http.post(`${API_PREFIX}/users`, async ({ request }) => {
    await delay(800)

    const body = (await request.json()) as { name: string; email: string; role?: string }

    const newUser: User = {
      id: mockUsers.length + 1,
      name: body.name,
      email: body.email,
      role: body.role || 'user',
    }

    mockUsers.push(newUser)

    return HttpResponse.json<ApiResponse<User>>(
      {
        data: newUser,
        message: 'User created successfully',
        status: 201,
      },
      { status: 201 }
    )
  }),

  // PUT /api/users/:id - 사용자 수정
  http.put(`${API_PREFIX}/users/:id`, async ({ params, request }) => {
    await delay(600)

    const userId = Number(params.id)
    const userIndex = mockUsers.findIndex((u) => u.id === userId)

    if (userIndex === -1) {
      return HttpResponse.json(
        {
          message: 'User not found',
          status: 404,
          code: 'USER_NOT_FOUND',
        },
        { status: 404 }
      )
    }

    const body = (await request.json()) as Partial<{ name: string; email: string; role: string }>
    mockUsers[userIndex] = { ...mockUsers[userIndex], ...body }

    return HttpResponse.json<ApiResponse<User>>({
      data: mockUsers[userIndex],
      message: 'User updated successfully',
      status: 200,
    })
  }),

  // DELETE /api/users/:id - 사용자 삭제
  http.delete(`${API_PREFIX}/users/:id`, async ({ params }) => {
    await delay(400)

    const userId = Number(params.id)
    const userIndex = mockUsers.findIndex((u) => u.id === userId)

    if (userIndex === -1) {
      return HttpResponse.json(
        {
          message: 'User not found',
          status: 404,
          code: 'USER_NOT_FOUND',
        },
        { status: 404 }
      )
    }

    mockUsers.splice(userIndex, 1)

    return HttpResponse.json<ApiResponse<null>>({
      data: null,
      message: 'User deleted successfully',
      status: 200,
    })
  }),
]
