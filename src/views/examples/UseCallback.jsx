import React, {useCallback, useState} from 'react'
import PageTitle from '../../components/layout/PageTitle'
import UseCallbackButtons from "./UseCallbackButtons";

const UseCallback = (props) => {
    const [count, setCount] = useState(0)

    const increment = useCallback((delta) => {
        setCount(curr => curr + delta)
    }, [setCount])

    return (
        <div className="UseCallback">
            <PageTitle
                title="Hook UseCallback"
                subtitle="Retorna uma função memoizada!"
            />

            <div className="center">
                <span className="text">{count}</span>
                <UseCallbackButtons incFunction={increment} />

                {/*<div>*/}
                {/*    <button className="btn" onClick={() => setCount(curr => curr + 6)}>+6</button>*/}
                {/*    <button className="btn" onClick={() => increment(12)}>+12</button>*/}
                {/*    <button className="btn" onClick={() => increment(18)}>+18</button>*/}
                {/*</div>*/}
            </div>
        </div>
    )
}

export default UseCallback
