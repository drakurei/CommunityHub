import { createSlice, nanoid } from '@reduxjs/toolkit'

// Retours visuels courts après une action (succès, erreur, information).
const notificationsSlice = createSlice({
  name: 'notifications',
  initialState: [],
  reducers: {
    notify: {
      reducer(state, action) {
        state.push(action.payload)
      },
      prepare({ type = 'success', message }) {
        return { payload: { id: nanoid(), type, message } }
      },
    },
    dismissNotification(state, action) {
      return state.filter((notification) => notification.id !== action.payload)
    },
  },
})

export const { notify, dismissNotification } = notificationsSlice.actions
export const selectNotifications = (state) => state.notifications

export default notificationsSlice.reducer
