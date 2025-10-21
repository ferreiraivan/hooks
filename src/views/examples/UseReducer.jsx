import React, {useReducer} from 'react'
import PageTitle from '../../components/layout/PageTitle'

const initialState = {
    cart: [],
    products: [],
    user: null,
    number: 0
}

function reducer(state, action) {
    switch(action.type) {
        case 'number_add2':
            return {...state, number: state.number + 2}
        case 'number_addAny':
            return {...state, number: state.number + action.payload}
        case 'login':
            return {...state, user: { name: action.payload }}
        case 'multBy7':
            return {...state, number: state.number * 7}
        case 'divBy25':
            return {...state, number: state.number / 25}
        case 'parseToDec':
            return {...state, number: parseInt(state.number)}
        default:
            return state
    }
}

const UseReducer = (props) => {
    const[state, dispatch] = useReducer(reducer, initialState)

    return (
        <div className="UseReducer">
            <PageTitle
                title="Hook UseReducer"
                subtitle="Uma outra forma de ter estado em componentes funcionais!"
            />

            <div className="center">
                {
                    state.user ?
                        <span className="text">{state.user.name}</span>
                        : <span className="text">Sem Usuario</span>
                }
                <span className="text">{state.number}</span>
                <div>
                    <button className="btn" onClick={() => dispatch({type: 'number_add2'})}>
                        +2
                    </button>
                    <button className="btn" onClick={() => dispatch({type: 'number_addAny', payload: Math.floor(Math.random() * 1000000)})}>
                        +Any
                    </button>
                    <button className="btn" onClick={() => dispatch({type: 'multBy7'})}>
                        *7
                    </button>
                    <button className="btn" onClick={() => dispatch({type: 'divBy25'})}>
                        /25
                    </button>
                    <button className="btn" onClick={() => dispatch({type: 'parseToDec'})}>
                        1..2...3....DECIMAL
                    </button>
                    <button className="btn" onClick={() => dispatch({type: 'login', payload: 'Maria'})}>
                        LOGIN
                    </button>
                </div>
            </div>
        </div>
    )
}

export default UseReducer
