import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

const USERS_URL = '/users.json'

const initialState = {
  items: [],
  selectedUserId: null,
  search: '',
  loading: false,
  error: '',
}

export const fetchUsers = createAsyncThunk('users/fetchUsers', async () => {
  const response = await fetch(USERS_URL)

  if (!response.ok) {
    throw new Error(`Ошибка загрузки: ${response.status}`)
  }

  return response.json()
})

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearch(state, action) {
      state.search = action.payload
    },
    selectUser(state, action) {
      state.selectedUserId = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true
        state.error = ''
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false
        state.items = action.payload
        state.selectedUserId = action.payload[0]?.id ?? null
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false
        state.items = []
        state.selectedUserId = null
        state.error = action.error.message || 'Не удалось загрузить пользователей'
      })
  },
})

export const { selectUser, setSearch } = usersSlice.actions

export const selectUsers = (state) => state.users.items
export const selectSearch = (state) => state.users.search
export const selectLoading = (state) => state.users.loading
export const selectError = (state) => state.users.error

export const selectFilteredUsers = (state) => {
  const normalizedSearch = state.users.search.trim().toLowerCase()

  if (!normalizedSearch) {
    return state.users.items
  }

  return state.users.items.filter((user) =>
    user.name.toLowerCase().includes(normalizedSearch),
  )
}

export const selectSelectedUser = (state) =>
  state.users.items.find((user) => user.id === state.users.selectedUserId) ?? null

export default usersSlice.reducer
