import React, { useState, useEffect } from 'react';
import axios from 'axios'
import { useNavigate } from 'react-router-dom';

export const ListaOnibus = () => {
    const [onibus, setOnibus] = useState([])

    const navigate = useNavigate()

useEffect(()=>{
    const buscarOnibus = async()=> {
        try {
            const response = await axios.get("http://localhost:8000/api/onibus/")
            setOnibus(response.data)
        } catch (error) {
            console.log('Erro na busca', error)
        }
    }
    buscarOnibus()
}, [])

const handleVerAssentos = (id)=> {
    navigate(`/onibus/${id}`)
}

  return (
    <div>
        {onibus.map((item)=> {
            return(
                <div key={item.id}>
                    <h1>{item.numOnibus + ' - ' + item.nomeOnibus}</h1>
                    <div>Nome do Onibus{item.nomeOnibus}</div>
                    <div>Número{item.numOnibus}</div>
                    <div>Origem{item.origem}</div>
                    <div>Destino{item.destino}</div>
                    <div>Horário de Partida{item.partida}</div>
                    <div>Horário de Chegada{item.chegada}</div>
                    <hr />
                    <button onClick={()=>handleVerAssentos(item.id)}>Visualizar Assentos</button>
                </div>
            )
        })}
    </div>
  )
}


export default ListaOnibus