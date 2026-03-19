import { useState } from 'react';
import Input from './Input';
import Boton from './Boton';

interface IProps {
    titulo: string;
    recargar: () => void;
}

export default function Formulario({titulo, recargar}: IProps) {
    const [user, setUser] = useState('');
    const [password, setPassword] = useState('')
    
    const url = 'http://localhost:5000/users'
    const data = {
        user: user,
        password: password
    }

    const enviar = async () => {
        try {
            const response = await fetch(url, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            })
            if (response.ok) {
                console.log('Datos enviados')
                recargar()
            }
            else {
                console.log('error al enviar');
            }
            
        }
        catch {
            console.log('error catch');
        }
    } 

    return(
        <div className="formulario">
            <h3>{titulo}</h3>
            <Input
                type='text'
                label='user'
                value={user}
                funcition={e => setUser(e.target.value)} />

            <Input
                type='password'
                label='password'
                value={password}
                funcition={e => setPassword(e.target.value)} />

            <Boton
                value='enviar'
                click={enviar} />
        </div>
    );
}