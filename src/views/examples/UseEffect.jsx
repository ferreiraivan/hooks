import React, {useEffect, useState} from 'react'
import PageTitle from '../../components/layout/PageTitle'
import SectionTitle from "../../components/layout/SectionTitle";

function calcFactorial(num) {
    const n = parseInt(num)
    if (n < 0) return -1
    if (n === 0) return 1
    return calcFactorial(n - 1) * n
}

const UseEffect = (props) => {
    const [number, setNumber] = useState(1)
    const [factorial, setFactorial] = useState(1)
    // const [evenOrOdd, setEvenOrOdd] = useState(null)

    useEffect(() => {
        setFactorial(calcFactorial(number))
    }, [number])

    // useEffect(() => {
    //     if (number % 2 === 0) return setEvenOrOdd('EVEN')
    //     else return setEvenOrOdd('ODD')
    // }, [number])

    useEffect(() => {
        if (factorial > 1000000) {
            document.title = 'EEEEEEITCHA!!!!'
        }
    }, [factorial])

    const isEvenNumber = number % 2 === 0;

    return (
        <div className="UseEffect">
            <PageTitle
                title="Hook UseEffect"
                subtitle="Permite executar efeitos colaterais em componentes funcionais!"
            />

            <SectionTitle title="Exercise #01 "/>
            <div className="center">
                <div>
                    <span className="text">Fatorial: </span>
                    <span className="text red">{factorial === -1 ? 'Non Exists' : factorial}</span>
                </div>
                <input type="number" className="input"
                       value={number}
                       onChange={e => setNumber(e.target.value)}
                />
            </div>
            <SectionTitle title="Exercise #02 "/>
            <div className="center">
                <div>
                    <span className="text">Status: </span>
                    <span className="text red">{isEvenNumber ? 'EVEN' : 'ODD'}</span>
                    {/*<span className="text red">{evenOrOdd}</span>*/}
                </div>
            </div>
        </div>
    )
}

export default UseEffect
