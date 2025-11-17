import React, { useState, useEffect } from 'react'
import axios from 'axios'

export const UserBookings = ({token, userId}) => {
    const [bookings, setBookings] = useState([])
    const [bookingError, setBookingError] = useState(null)

useEffect(()=> {
    const buscarBookings = async()=> {
        if(!token || !userId){
            return
        }
        try {
            const response = await axios.get(`http://localhost:8000/api/user/${userId}/bookings/`,
                {
                    headers: {
                        Authorization: `Token ${token}`
                    }
                }
            ) 
            console.log("Booking data = ", response.data)
            setBookings(response.data)
            console.log('Conferindo as reservas do usuário = ', response.data)

        } catch (error) {
            console.log("Falha na busca", error)
            setBookingError(
                error.response?.data?.message
            )
        }
    } 
    buscarBookings()
}, [userId, token]
)

  return (
    <div>
        {bookings.map((item)=> {
            return(
                <div>
                    {item.user}
                    {item.onibus}-
                    {item.assento}-
                    {item.bookingTime}
                    <br/><hr />
                </div>
            )
        })}
    </div>
  )
}
