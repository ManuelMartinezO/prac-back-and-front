export async function Obtener() {
    const url = 'http://localhost:5000/users/'
    const res = await fetch(url)
    if(res.ok) {
        return await res.json()
    }
    else {
        
    }
}