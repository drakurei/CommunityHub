import { afterEach, describe, expect, it, vi } from 'vitest'
import { ApiError, api, repairEncoding, setUnauthorizedHandler } from './api'
import { storeToken } from '../utils/tokenStorage'

function mockFetchResponse(status, body) {
  globalThis.fetch = vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
  })
}

describe('services/api', () => {
  afterEach(() => {
    vi.restoreAllMocks()
    setUnauthorizedHandler(null)
  })

  it('envoie la clé de projet et le JSON sur chaque requête', async () => {
    mockFetchResponse(200, { success: true, data: [] })

    await api.post('/auth/login.php', { login: 'mathieu' })

    const [, options] = fetch.mock.calls[0]
    expect(options.headers['Content-Type']).toBe('application/json')
    expect(options.headers['X-Project-Key']).toBe('test-project-key')
    expect(options.body).toBe(JSON.stringify({ login: 'mathieu' }))
  })

  it('regroupe dans `data` les données que l’API renvoie à la racine', async () => {
    mockFetchResponse(200, { success: true, user: { id: 7, pseudo: 'azerty' } })

    const payload = await api.get('/users/me.php')

    expect(payload.data).toEqual({ user: { id: 7, pseudo: 'azerty' } })
  })

  it('traite une réponse illisible sans token comme une connexion requise', async () => {
    globalThis.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
      json: () => Promise.reject(new SyntaxError('Unexpected token <')),
    })

    await expect(api.get('/users/index.php')).rejects.toMatchObject({ status: 401 })
  })

  it("ajoute le token d'authentification quand il existe", async () => {
    storeToken('abc123')
    mockFetchResponse(200, { success: true })

    await api.get('/users/me.php')

    const [, options] = fetch.mock.calls[0]
    expect(options.headers['X-Auth-Token']).toBe('abc123')
  })

  it('ignore les filtres vides dans la query string', async () => {
    mockFetchResponse(200, { success: true, data: [] })

    await api.get('/events/index.php', { q: 'react', type: '', category_id: undefined })

    const [url] = fetch.mock.calls[0]
    expect(url.startsWith('https://api.test/events/index.php')).toBe(true)
    expect(url).toContain('q=react')
    expect(url).not.toContain('type=')
    expect(url).not.toContain('category_id')
  })

  it("lève une ApiError avec le message de l'API quand success vaut false", async () => {
    mockFetchResponse(422, { success: false, message: 'Email déjà utilisé', errors: ['email'] })

    await expect(api.post('/auth/register.php', {})).rejects.toMatchObject({
      name: 'ApiError',
      status: 422,
      message: 'Email déjà utilisé',
      errors: ['email'],
    })
  })

  it('signale une session expirée quand un token est refusé', async () => {
    storeToken('expired')
    const onUnauthorized = vi.fn()
    setUnauthorizedHandler(onUnauthorized)
    mockFetchResponse(401, { success: false, message: 'Token invalide' })

    await expect(api.get('/users/me.php')).rejects.toBeInstanceOf(ApiError)
    expect(onUnauthorized).toHaveBeenCalledOnce()
  })

  it('transforme une panne réseau en message compréhensible', async () => {
    globalThis.fetch = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'))

    await expect(api.get('/events/index.php')).rejects.toThrow('Impossible de joindre le serveur')
  })

  it('répare les accents encodés deux fois', () => {
    expect(repairEncoding('ClÃ© projet invalide')).toBe('Clé projet invalide')
    expect(repairEncoding('Déjà correct')).toBe('Déjà correct')
  })
})
