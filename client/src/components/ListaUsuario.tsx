import { useState, useEffect } from "react"
import style from './ListaUsuario.module.scss';
interface Users {
    id: number,
    user: string,
    password: string,
    created_at: string
}

interface IProps {
    recargar: boolean;
}

export default function ListaUsuario({recargar}: IProps) {
    const [data, setData] = useState<Users[]>([])
    const obtener = async () => {
        const url = 'http://localhost:5000/users/'
         
        try {
            const res = await fetch(url, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            })
            if(res.ok) {
                const data = await res.json()
                setData(data)
            }
            else {
                console.log('error');
            }
        }
        catch (error) {
            console.log(error);
            
        }
    }

    useEffect(() => {
        obtener()
    }, [recargar])

    return (
        <div>
            {
                data.map((p) => (
                    
                    <p key={p.id} className={style['lista-usuario']}>{p.user}</p>
                ))
            }
        </div>
    );
}