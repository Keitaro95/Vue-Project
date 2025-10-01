import { loginApi, logoutApi, LoginCredentials } from "../utils/auth";

jest.mock('ofetch', () => ({
    $fetch: jest.fn(),
}))

const { $fetch } = require('ofetch')

describe('auth utils', () => {
    afterEach(() => {
        jest.clearAllMocks()
    })


    describe('loginApi', () => {
        it('should return success response when API returns success', async () => {
            const credentials: LoginCredentials = { username: 'user', password: 'pass'}
            $fetch.mockResolvedValueOnce({
                success: true,
                token: 'token123',
                username: 'user'
            })
            const res = await loginApi(credentials)
            expect(res.success).toBe(true)
            expect(res.token).toBe('token123')
            expect(res.username).toBe('user')
            expect($fetch).toHaveBeenCalledWith('/api/auth/login', expect.any(Object))
        })
    })
})

