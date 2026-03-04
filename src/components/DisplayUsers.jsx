import axios from "axios";
import { useEffect } from "react";
import { useState } from "react"

const DisplayUsers = () => {

    const [users, setUsers] = useState([]);
    const [error, setError]= useState(null);
    const [loading,setLoading]= useState(false);

    useEffect(() => {

        const getUsers = async () => {
            try {
                setLoading(true)
                const response = await axios.get('https://jsonplaceholder.typicode.com/users')
                setUsers(response.data)
            } catch (err) {
                setError(err.message);
            }finally{
                setLoading(false);
            }
        }

        getUsers()
    }, [])

    if(error) return <h1 className="text-2xl text-red-500">{error}</h1>
    if(loading) return <h1 className="text-2xl text-green-500">Loading...</h1>

    return (
        <div className="px-10">
            <h1 className="text-4xl my-7">All Users</h1>
            {
                users.map(u => <div className="mb-5 text-2xl">
                    {u.name} <br />
                    {u.email}
                </div>)
            }
        </div>
    )
}

export default DisplayUsers