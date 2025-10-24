import { configureStore, createSlice } from '@reduxjs/toolkit'

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    users: [
      { id: 1, nom: 'test', username: 'testu', email: 'test@testt.com' }]
  },
  reducers: {
    ajouter: (state, action) => {
      const user = action.payload
      return { ...state, users: [...state.users, user] }
    },
    supprimer: (state, action) => {
      const id = Number(action.payload)
      return { ...state, users: state.users.filter(u => u.id !== id) }
    },
    modifier: (state, action) => {
      const updated = action.payload
      return {
        ...state,
        users: state.users.map(u => (u.id === updated.id ? { ...u, ...updated } : u))
      }
    }
  }
})

const store = configureStore({ reducer: usersSlice.reducer })
export const { ajouter, supprimer, modifier } = usersSlice.actions
export default store