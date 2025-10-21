import {useState} from 'react'

export const useCounter = (initialValues = 100) => {
    const [count, setCount] = useState(initialValues)

    function increment() {
        return setCount(count + 1)
    }

    function decrement() {
        return setCount(count - 1)
    }

    return [count, increment, decrement]
}

