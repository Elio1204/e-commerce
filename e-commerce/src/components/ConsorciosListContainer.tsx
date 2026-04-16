import { useEffect, useState } from "react";
import { getConsorcios } from "../asyncConsorcios";
import { Consorcios } from "./Consorcios";
import { ConsorciosList } from "./ConsorciosList";

interface ItemListContainerProps {
    greeting: string;
}

export function ConsorciosListContainer({ greeting }: ItemListContainerProps) {
    const [consorcios, setConsorcios] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getConsorcios()
            .then((res: any) => {
                setConsorcios(res)
            })
            .finally(() => {
                setLoading(false)
            })
    }, [])


    if (loading) {
        return <h1>Cargadndo consorcios</h1>
    }

    return (
        <div style={{ padding: '40px', backgroundColor: '#f0f0f0' }}>
            {/* 3. Usamos la prop que nos pasaron */}
            <h1 style={{ color: '#333', textAlign: 'left' }}>
                {greeting}
            </h1>

            <ConsorciosList consorcios={consorcios} />
        </div>
    )
}