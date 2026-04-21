import React from "react";
export function InputSinVocal(){
    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    const vocales = ['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'];
    if(vocales.includes(event.key)){
        event.preventDefault()
        console.log("Tecla", event.key)
    }
}


return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h3>Escribí algo (intentá poner una vocal):</h3>
      <input 
        type="text" 
        onKeyDown={handleKeyDown} 
        placeholder="Solo consonantes..."
        style={{ padding: '10px', fontSize: '18px' }}
      />
    </div>
  );

}