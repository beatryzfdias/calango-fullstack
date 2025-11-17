import React, { useState } from 'react'
import axios from 'axios'

export const Register = () => {
  const [form, setForm] = useState({
    username: '', email: '', password: ''
  })

  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!form.username || !form.email || !form.password) {
    setMessage('Todos os campos são obrigatórios!')
    return
  }

  console.log('Dados enviados para o servidor:', form);

    try {
        const response = await axios.post('http://localhost:8000/api/register/', form);
          setMessage('Registrado com sucesso!');
    } catch (error) {
      setMessage('Erro ao registrar: ' + (error.response?.data?.username || error.message))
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
                <label>E-mail</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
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
                <button type="submit">Registre-se</button>
            </form>
            {message && <div style={{ color: 'red', marginTop: '10px' }}>{message}</div>}
    </div>
  )
}

export default Register