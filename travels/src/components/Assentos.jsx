import React, {useState, useEffect} from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'

export const Assentos = ({token}) => {
    const [onibus, setOnibus] = useState(null) 
    const [assentos, setAssentos] = useState([])

    const {onibusId} = useParams()
    const navigate = useNavigate()

    console.log('Checando onibus por id = ', onibusId)

    useEffect(()=> {
        const buscarOnibusDetails =  async()=> {
            try {
                const response = await axios(`http://localhost:8000/api/onibus/${onibusId}`)
                setOnibus(response.data)
                setAssentos(response.data.assentos || [])
            } catch (error) {
                console.log('Erro na busca', error)
            } 
        }
        buscarOnibusDetails()
    }, [onibusId])

    const handleBook = async(assentoId)=> {
        if(!token){
            alert("É necessário fazer login para finalizar a sua reserva.")
            navigate('/login')
            return
        } try {
            const response = await axios.post("http://localhost:8000/api/booking/",
                {assento:assentoId},
                {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            )
            alert("Reservado com sucesso!")
            
            setAssentos((prevAssentos) => {
                return prevAssentos.map((a) => {
                    if (a.id === assentoId) {
                        return { ...a, ocupacao: true };
                    }
                    return a;
                });
            });
        } catch (error) {
            const errorMsg = error.response?.data?.error || "Erro na reserva";
            alert(errorMsg);
            if (errorMsg === "Este assento está ocupado, tente outro.") {
                setAssentos((prevAssentos) => {
                    return prevAssentos.map((a) => {
                        if (a.id === assentoId) {
                            return { ...a, ocupacao: true };
                        }
                        return a;
                    });
                });
            }
        }
    };


  return (
    <div>
        {onibus && (
            <div>
                <div>{onibus.nomeOnibus}</div>
                <div>{onibus.numOnibus}</div>
                <div>{onibus.origem}</div>
                <div>{onibus.destino}</div>
                <div>{onibus.partida}</div>
                <div>{onibus.chegada}</div>

            </div>
        )}
        <div>
            {assentos.map((assento)=>{
                return(
                    <div key={assento.id}>
                        <button onClick={()=>handleBook(assento.id)} style = {{color:assento.ocupacao? 'red':'green'}}>Número do Assento {assento.assentoNum}</button>
                    </div>
                )
            })}
        </div>
    </div>
  )
}

export default Assentos
