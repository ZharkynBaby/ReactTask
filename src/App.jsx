import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import {
  fetchUsers,
  selectError,
  selectFilteredUsers,
  selectLoading,
  selectSearch,
  selectSelectedUser,
  selectUser,
  setSearch,
} from './store/usersSlice'

function App() {
  const dispatch = useDispatch()
  const filteredUsers = useSelector(selectFilteredUsers)
  const selectedUser = useSelector(selectSelectedUser)
  const search = useSelector(selectSearch)
  const loading = useSelector(selectLoading)
  const error = useSelector(selectError)

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <main className="app">
      <section className="toolbar" aria-labelledby="page-title">
        <div>
          <p className="eyebrow">Users directory</p>
          <h1 id="page-title">Список пользователей</h1>
        </div>

        <label className="search-field">
          <span>Поиск по имени</span>
          <input
            type="search"
            value={search}
            placeholder="Например, Leanne"
            onChange={(event) => dispatch(setSearch(event.target.value))}
          />
        </label>
      </section>

      {loading && (
        <section className="status" aria-live="polite">
          <span className="loader" aria-hidden="true" />
          <p>Загрузка пользователей...</p>
        </section>
      )}

      {!loading && error && (
        <section className="status error" role="alert">
          <p>{error}</p>
          <button type="button" onClick={() => dispatch(fetchUsers())}>
            Повторить
          </button>
        </section>
      )}

      {!loading && !error && (
        <section className="content">
          <div className="users-panel">
            <div className="panel-heading">
              <h2>Карточки</h2>
              <span>{filteredUsers.length} найдено</span>
            </div>

            {filteredUsers.length > 0 ? (
              <div className="users-grid">
                {filteredUsers.map((user) => (
                  <button
                    className={`user-card ${selectedUser?.id === user.id ? 'active' : ''}`}
                    key={user.id}
                    type="button"
                    onClick={() => dispatch(selectUser(user.id))}
                  >
                    <span className="avatar" aria-hidden="true">
                      {user.name.slice(0, 1)}
                    </span>
                    <span className="card-info">
                      <strong>{user.name}</strong>
                      <span>@{user.username}</span>
                      <span>{user.email}</span>
                    </span>
                  </button>
                ))}
              </div>
            ) : (
              <p className="empty">Пользователи с таким именем не найдены.</p>
            )}
          </div>

          <aside className="details-panel" aria-label="Подробная информация">
            {selectedUser ? (
              <>
                <div className="details-header">
                  <span className="avatar large" aria-hidden="true">
                    {selectedUser.name.slice(0, 1)}
                  </span>
                  <div>
                    <h2>{selectedUser.name}</h2>
                    <p>@{selectedUser.username}</p>
                  </div>
                </div>

                <dl className="details-list">
                  <div>
                    <dt>Email</dt>
                    <dd>{selectedUser.email}</dd>
                  </div>
                  <div>
                    <dt>Телефон</dt>
                    <dd>{selectedUser.phone}</dd>
                  </div>
                  <div>
                    <dt>Сайт</dt>
                    <dd>{selectedUser.website}</dd>
                  </div>
                  <div>
                    <dt>Адрес</dt>
                    <dd>
                      {selectedUser.address.city}, {selectedUser.address.street},{' '}
                      {selectedUser.address.suite}
                    </dd>
                  </div>
                  <div>
                    <dt>Компания</dt>
                    <dd>
                      <strong>{selectedUser.company.name}</strong>
                      <span>{selectedUser.company.catchPhrase}</span>
                    </dd>
                  </div>
                </dl>
              </>
            ) : (
              <p className="empty">Выберите пользователя, чтобы открыть детали.</p>
            )}
          </aside>
        </section>
      )}
    </main>
  )
}

export default App
