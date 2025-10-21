import React from 'react'

const UseCallbackButtons = (props) => {
    console.log('------Render...')
    return (
        <div>
            <button className="btn" onClick={() => props.incFunction(6)}>+6</button>
            <button className="btn" onClick={() => props.incFunction(12)}>+12</button>
            <button className="btn" onClick={() => props.incFunction(18)}>+18</button>
        </div>
    )
}

export default React.memo(UseCallbackButtons)
