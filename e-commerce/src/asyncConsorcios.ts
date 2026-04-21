const consorcios = [
    { id: 1, nombre: 'Torre Alvear', direccion: 'Av. Corrientes 123', deuda : false },
    { id: 2, nombre: 'Edificio Belgrano', direccion: 'Belgrano 456', deuda: false }

];

export const getConsorcios = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(consorcios); // Después de 3 segundos, "cumple" la promesa
        }, 1000);
    });
};