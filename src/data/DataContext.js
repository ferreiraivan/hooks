import React from 'react'

export const data = {
    number: 1234,
    text: 'Hello Context API World',
}

// Instanciando contexto (inicialização)
const dataContext = React.createContext(data)

export default dataContext
