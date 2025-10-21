import {useEffect, useState} from 'react'

export const useFetch = (url, method = 'GET') => {
    const initialValues = {
        data: null,
        loading: true
    }
    const [response, setResponse] = useState(initialValues)

    useEffect(() => {
        fetch(url, { method })
            .then(res => res.json())
            .then(json => setResponse({
                data: json,
                loading: false
            }))
    }, [url, method])

    return response
}

