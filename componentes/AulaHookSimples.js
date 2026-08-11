
import React, { useState } from'react';
import { View, Text, TouchableOpacity, StyleSheet } from'react-native';
export default function AulaHookSimples() {
    const [contador, setContador] = useState(0); 

        function incrementar(){
            setContador(contador + 1);
        }

        function decrementar(){
            if (contador < 0)
                setContador(contador - 1);
        }
return (
        <View style={styles.container}>
        <Text style={styles.legenda}>Você clicou:</Text>
        <Text style={styles.numero}>{contador} vezes</Text>

    <TouchableOpacity style={styles.botao}
        onPress={() => setContador(contador + 1)} >
        <Text style={styles.textoBotao}>Aumentar Contador</Text>
        </TouchableOpacity>
        <TouchableOpacity style = {styles.botao}
                           onPress={() => incrementar()}>
            <Text style = {styles.textoBotao}>Diminuir Contador</Text>
        </TouchableOpacity>
    <TouchableOpacity onPress={() => decrementar()}>
<Text style={styles.reset}>Zerar</Text>
</TouchableOpacity>
</View>
);
}

const styles = StyleSheet.create({
container: { flex: 1, justifyContent:'center', alignItems:'center' },

numero: { fontSize: 40, fontWeight:'bold', marginVertical: 20 },

legenda: { fontSize: 18, color:'#666' },

botao: { width: 70, height: 70, alignItems: 'center', justifyContent:'center', backgroundColor:'#28a745', padding: 15, borderRadius: 10, marginTop: 15 },

textoBotao: { color:'#fff', fontSize: 20, fontWeight:'bold' },

reset: { marginTop: 20, color:'red' }
});










































































