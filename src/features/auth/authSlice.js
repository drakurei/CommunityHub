import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import * as authService from '../../services/authService'
import { clearStoredToken, getStoredToken, storeToken } from '../../utils/tokenStorage'
import { toSerializableError } from '../../utils/apiErrors'
import { canCreateEvents, isAdmin, isPremium } from '../../utils/userRoles'

export const loginUser = createAsyncThunk('auth/login', async (credentials, { dispatch, rejectWithValue }) => {
  try {
    const { token, user } = await authService.login(credentials)
    storeToken(token)
    // La réponse de connexion ne garantit pas un profil complet : on le recharge.
    const profile = user ?? (await dispatch(fetchCurrentUser()).unwrap())
    return { token, user: profile }
  } catch (error) {
    clearStoredToken()
    return rejectWithValue(toSerializableError(error))
  }
})

export const registerUser = createAsyncThunk('auth/register', async (userData, { rejectWithValue }) => {
  try {
    return await authService.register(userData)
  } catch (error) {
    return rejectWithValue(toSerializableError(error))
  }
})

export const fetchCurrentUser = createAsyncThunk('auth/fetchCurrentUser', async (_, { rejectWithValue }) => {
  try {
    return await authService.getCurrentUser()
  } catch (error) {
    return rejectWithValue(toSerializableError(error))
  }
})

export const logoutUser = createAsyncThunk('auth/logout', async () => {
  try {
    await authService.logout()
  } finally {
    // Même si l'API ne répond pas, la session locale doit être fermée.
    clearStoredToken()
  }
})

const initialToken = getStoredToken()

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: null,
    token: initialToken,
    // Tant que le profil n'est pas rechargé, on ne sait pas si le token est valide.
    sessionChecked: !initialToken,
    sessionExpired: false,
    // Erreur du serveur ou du réseau : la session n'a pas pu être vérifiée.
    sessionError: null,
  },
  reducers: {
    sessionExpired(state) {
      clearStoredToken()
      state.user = null
      state.token = null
      state.sessionChecked = true
      state.sessionExpired = true
      state.sessionError = null
    },
    // App recharge le profil dès que la session est à vérifier.
    sessionRetried(state) {
      state.sessionChecked = false
      state.sessionError = null
    },
    userUpdated(state, action) {
      state.user = { ...state.user, ...action.payload }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.token = action.payload.token
        state.user = action.payload.user
        state.sessionChecked = true
        state.sessionExpired = false
        state.sessionError = null
      })
      .addCase(fetchCurrentUser.fulfilled, (state, action) => {
        state.user = action.payload
        state.sessionChecked = true
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        state.user = null
        state.sessionChecked = true
        // Seul un refus de l'API (401) ferme la session. Une panne ne prouve pas
        // que le token est mauvais : on le garde pour réessayer.
        if (action.payload?.status === 401) {
          clearStoredToken()
          state.token = null
        } else if (state.token) {
          state.sessionError = action.payload
        }
      })
      .addCase(logoutUser.fulfilled, (state) => {
        state.user = null
        state.token = null
      })
      .addCase(logoutUser.rejected, (state) => {
        state.user = null
        state.token = null
      })
  },
})

export const { sessionExpired, sessionRetried, userUpdated } = authSlice.actions

export const selectCurrentUser = (state) => state.auth.user
export const selectIsAuthenticated = (state) => Boolean(state.auth.token && state.auth.user)
export const selectSessionChecked = (state) => state.auth.sessionChecked
export const selectSessionError = (state) => state.auth.sessionError
export const selectIsPremium = (state) => isPremium(state.auth.user)
export const selectIsAdmin = (state) => isAdmin(state.auth.user)
export const selectCanCreateEvents = (state) => canCreateEvents(state.auth.user)

export default authSlice.reducer
