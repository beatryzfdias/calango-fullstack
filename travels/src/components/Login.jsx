import React, { useState } from 'react'
import axios from 'axios'

export const Login = ({onLogin}) => {
  const [form, setForm] = useState({
    username: '', email: '', password: ''
  })

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.username || !form.password) {
    setMessage('Todos os campos são obrigatórios!')
    return
  }

    try {
        const response = await axios.post('http://localhost:8000/api/login/', form);
          setMessage('Logado com sucesso!');

          if (onLogin) {
            onLogin(response.data.token, response.data.userId)
          }
    } catch (error) {
      setMessage('Erro ao logar: ' + (error.response?.data?.username || error.message))
    }
  }

  return (
    <div>
       <form onSubmit={handleSubmit}>
                <label>Usuário</label>
                <input
                    type="text"
                    name="username"
                    value={form.username}
                    onChange={handleChange}
                />
                <br />
                <label>Senha</label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                />
                <br />
                <button type="submit">Login</button>
            </form>
            {message && <div style={{ color: 'red', marginTop: '10px' }}>{message}</div>}
    </div>
  )
}

export default Login