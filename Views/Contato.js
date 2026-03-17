import { StyleSheet, View, TextInput, Button, } from 'react-native'; //Inportação dos componentes usados
import Titulo from '../Components/Titulo'; //Importação do titulo
export default function Contato() { //Criação da função Contato
    return ( //Retorna a função Contato
         //View Principal
        <View style={styles.container}> {/*Criação da view principal */} 
            <Titulo /> {/*Importando o componente Titulo*/}
            {/*Criação do campo de texto*/}
            <TextInput
            style={styles.input}
            placeholder='Nome' //Titulo que aparece dentro do campo de texto
            />
            <TextInput
            style={styles.input}
            placeholder='Email'
            />
            <TextInput
            style={styles.input}
            placeholder='Menssagem'
            />
            <Button
            style={styles.button}
            title='Enviar' //Titulo que aparece dentro do botão
            color={'#008080'} //Cor do botão
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, //Ocupar a tela toda
        alignItems: 'center', //Alinhar tudo da tela no centro dela
        justifyContent: 'space-evenly', //Fazer um espaçamento padrão entre os itens da tela
        backgroundColor: '#B0C4DE' //Cor de fundo
    },
    input:{
        borderWidth: 1, // Usado para aparecer a borda
        borderRadius: 8 //Usado para arredondar os cantos 
    },
    button:{
        // color: '#008080'  (Não funciona, nao sei porque
    }
});
