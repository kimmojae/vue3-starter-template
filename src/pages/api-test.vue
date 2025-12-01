<route lang="yaml">
meta:
  title: API Test
</route>

<script setup lang="ts">
import { getUser } from '@/api/users'
import {
  useCreateUserMutation,
  useDeleteUserMutation,
  useUpdateUserMutation,
} from '@/api/users/mutations'
import { useUserQuery, useUsersQuery } from '@/api/users/queries'
import { useAuthStore } from '@/stores/auth'

// ===== 사용자 관련 =====
const { data: users, isPending: isUsersLoading, error: usersError } = useUsersQuery()
const selectedUserId = ref<number>(0)
const { data: selectedUser } = useUserQuery(computed(() => selectedUserId.value))

const createUserMutation = useCreateUserMutation()
const updateUserMutation = useUpdateUserMutation()
const deleteUserMutation = useDeleteUserMutation()

// ===== 인증 관련 =====
const authStore = useAuthStore()

// 로그인
const handleLogin = async () => {
  const result = await authStore.login({
    email: 'test@example.com',
    password: 'password123',
  })

  if (result.success) {
    alert('로그인 성공!')
  } else {
    alert(`로그인 실패: ${result.error}`)
  }
}

// 로그아웃
const handleLogout = async () => {
  await authStore.logout()
  alert('로그아웃 되었습니다')
}

// 보호된 리소스 접근 테스트
const testProtectedRoute = async () => {
  const result = await authStore.getProtected()

  if (result.success) {
    alert(`성공: ${result.data?.message}`)
  } else {
    alert(`실패: ${result.error}`)
  }
}

// 사용자 상세 조회
const fetchUser = (id: number) => {
  selectedUserId.value = id
}

// 사용자 생성
const handleCreateUser = () => {
  const newUser = {
    name: 'New User',
    email: `user${Date.now()}@example.com`,
    role: 'user' as const,
  }

  createUserMutation.mutate(newUser)
}

// 사용자 수정
const handleUpdateUser = (id: number) => {
  updateUserMutation.mutate({
    id,
    data: {
      name: 'Updated Name',
    },
  })
}

// 사용자 삭제
const handleDeleteUser = (id: number) => {
  deleteUserMutation.mutate(id)
}

// 404 에러 테스트
const test404Error = async () => {
  try {
    await getUser(999)
  } catch (err: unknown) {
    console.error(err)
  }
}
</script>

<template>
  <div class="min-h-screen bg-background p-8">
    <div class="mx-auto max-w-4xl space-y-8">
      <!-- Header -->
      <div class="text-center">
        <h1 class="text-4xl font-bold text-foreground">API TEST</h1>
        <p class="mt-2 text-muted-foreground">TanStack Query + MSW</p>
      </div>

      <!-- 인증 테스트 -->
      <section class="rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 class="mb-4 text-2xl font-semibold">🔐 인증 테스트</h2>
        <div class="flex flex-wrap gap-2">
          <button
            @click="handleLogin"
            :disabled="authStore.loading || authStore.isAuthenticated"
            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ authStore.loading ? '로그인 중...' : '로그인' }}
          </button>
          <button
            @click="handleLogout"
            :disabled="authStore.loading || !authStore.isAuthenticated"
            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ authStore.loading ? '로그아웃 중...' : '로그아웃' }}
          </button>
          <button
            @click="testProtectedRoute"
            :disabled="authStore.loading"
            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            보호된 리소스 접근
          </button>
        </div>

        <div class="mt-4">
          <p
            v-if="authStore.isAuthenticated"
            class="inline-block rounded-md bg-green-500/20 px-3 py-1 text-sm text-green-600 dark:text-green-400"
          >
            ✅ 로그인됨 ({{ authStore.user?.name }})
          </p>
          <p
            v-else
            class="inline-block rounded-md bg-muted px-3 py-1 text-sm text-muted-foreground"
          >
            ❌ 로그아웃 상태
          </p>
        </div>

        <div
          v-if="authStore.error"
          class="mt-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive"
        >
          <strong>❌ 에러:</strong> {{ authStore.error }}
        </div>
      </section>

      <!-- CRUD 테스트 -->
      <section class="rounded-lg border border-border bg-card p-6 shadow-sm">
        <h2 class="mb-4 text-2xl font-semibold">👥 사용자 CRUD 테스트</h2>

        <div class="flex flex-wrap gap-2">
          <button
            @click="handleCreateUser"
            :disabled="createUserMutation.isPending.value"
            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {{ createUserMutation.isPending.value ? '생성 중...' : '사용자 생성' }}
          </button>
          <button
            @click="test404Error"
            class="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
          >
            404 에러 테스트
          </button>
        </div>

        <!-- 에러 표시 -->
        <div
          v-if="usersError"
          class="mt-4 rounded-md bg-destructive/10 p-3 text-sm text-destructive"
        >
          <strong>❌ 에러:</strong> {{ (usersError as any).message }}
        </div>

        <!-- 로딩 -->
        <div v-if="isUsersLoading" class="mt-6 text-center text-lg">⏳ 로딩 중...</div>

        <!-- 사용자 목록 -->
        <div v-else-if="users && users.length > 0" class="mt-6">
          <h3 class="mb-3 text-lg font-medium">사용자 목록 ({{ users.length }}명)</h3>
          <div class="space-y-2">
            <div
              v-for="user in users"
              :key="user.id"
              class="flex items-center justify-between rounded-md border border-border bg-background p-4"
            >
              <div class="flex items-center gap-4">
                <strong class="text-foreground">{{ user.name }}</strong>
                <span class="text-sm text-muted-foreground">{{ user.email }}</span>
                <span
                  class="rounded-md px-2 py-1 text-xs font-medium"
                  :class="
                    user.role === 'admin'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground'
                  "
                >
                  {{ user.role }}
                </span>
              </div>
              <div class="flex gap-2">
                <button
                  @click="fetchUser(user.id)"
                  class="rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80"
                >
                  조회
                </button>
                <button
                  @click="handleUpdateUser(user.id)"
                  :disabled="updateUserMutation.isPending.value"
                  class="rounded-md bg-primary px-3 py-1 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {{ updateUserMutation.isPending.value ? '수정 중...' : '수정' }}
                </button>
                <button
                  @click="handleDeleteUser(user.id)"
                  :disabled="deleteUserMutation.isPending.value"
                  class="rounded-md bg-destructive px-3 py-1 text-sm font-medium text-destructive-foreground transition-opacity hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {{ deleteUserMutation.isPending.value ? '삭제 중...' : '삭제' }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- 선택된 사용자 상세 -->
        <div v-if="selectedUser" class="mt-6 rounded-md bg-muted p-4">
          <h3 class="mb-2 text-lg font-medium">선택된 사용자 상세</h3>
          <pre class="mt-2 overflow-x-auto rounded-md bg-background p-4 text-sm">{{
            selectedUser
          }}</pre>
        </div>
      </section>

      <!-- 콘솔 안내 -->
      <section class="rounded-lg border border-border bg-muted p-6 shadow-sm">
        <h3 class="mb-2 text-lg font-semibold">💡 개발자 도구 콘솔을 확인하세요!</h3>
        <p class="text-sm text-muted-foreground">API 요청/응답이 색상별로 로깅됩니다</p>
      </section>
    </div>
  </div>
</template>
