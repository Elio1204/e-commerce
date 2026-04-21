const productos = [
    { id: '1', name: 'Notebook Pro', description: 'La mejor para programar', stock: 10 },
    { id: '2', name: 'Monitor 4K', description: 'Para ver el código gigante', stock: 5 },
    { id: '3', name: 'Teclado Mecánico', description: 'Para que ruidito sea clave', stock: 15 },
];

export const getProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(productos); // Después de 3 segundos, "cumple" la promesa
        }, 1000);
    });
};