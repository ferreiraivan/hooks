import React, {useContext} from 'react'
import PageTitle from '../../components/layout/PageTitle'
import DataContext from "../../data/DataContext";
import SectionTitle from "../../components/layout/SectionTitle";
import {AppContext} from "../../data/Store";

const UseContext = (props) => {
    console.log(useContext(DataContext))
    console.log(DataContext)
    const {state, setState} = useContext(DataContext)

    function addNumber(delta) {
        setState({
            ...state,
            number: state.number + delta
        })
    }

    // Tudo que é passado no provider do context (no caso, no momento da inicialização do componente "AppContext" na prop "value" na store) passa a ser acessivel como prop do context em si.
    const {number, text, setN} = useContext(AppContext)
    console.log(useContext(AppContext))

    return (
        <div className="UseContext">
            <PageTitle
                title="Hook UseContext"
                subtitle="Aceita um objeto de contexto e retorna o valor atual do contexto!"
            />

            <SectionTitle title="Exercise #01" />
            <div className="center">
                <span className="text">{state.text}</span>
                <span className="text">{state.number}</span>

                <div>
                    <button className="btn" onClick={() => addNumber(-1)}>-1</button>
                    <button className="btn" onClick={() => addNumber(1)}>+1</button>
                </div>
            </div>

            <SectionTitle title="Exercise #02" />
            <div className="center">
                <span className="text">{text}</span>
                <span className="text">{number}</span>
                <div>
                    <button className="btn" onClick={() => setN(number - 1)}>-1</button>
                    <button className="btn" onClick={() => setN(number + 1)}>+1</button>
                </div>
            </div>

        </div>
    )
}

export default UseContext
