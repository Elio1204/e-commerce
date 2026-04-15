interface ItemListContainerProps {
    greeting: string;
}

export function ItemListContainer({ greeting }: ItemListContainerProps) {
    return (
        <div style={{ padding: '40px', backgroundColor: '#f0f0f0' }}>
            {/* 3. Usamos la prop que nos pasaron */}
            <h1 style={{ color: '#333', textAlign: 'center' }}>
                {greeting}
            </h1>
        </div>
    )
}