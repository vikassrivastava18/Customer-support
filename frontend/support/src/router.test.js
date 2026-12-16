import { beforeEach, describe, expect, it } from 'vitest'
import router from './router'

describe('admin route permissions', () => {
  beforeEach(async () => {
    localStorage.clear()
    await router.push('/login')
  })

  it.each(['/admin', '/admin/reply/1'])('allows staff to access %s', async (path) => {
    localStorage.setItem('Authentication-Token', 'valid-token')
    localStorage.setItem('Is-Staff', 'true')

    await router.push(path)

    expect(router.currentRoute.value.fullPath).toBe(path)
  })

  it.each(['/admin', '/admin/reply/1'])('redirects authenticated non-staff away from %s', async (path) => {
    localStorage.setItem('Authentication-Token', 'valid-token')
    localStorage.setItem('Is-Staff', 'false')

    await router.push(path)

    expect(router.currentRoute.value.fullPath).toBe('/')
  })

  it.each(['/admin', '/admin/reply/1'])('redirects unauthenticated users from %s to login', async (path) => {
    await router.push(path)

    expect(router.currentRoute.value.fullPath).toBe('/login')
  })
})
