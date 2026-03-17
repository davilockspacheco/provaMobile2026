import { StyleSheet, Text, View } from 'react-native'; //Inportação dos componentes usados

export default function Titulo() { //Criação da função Titulo
  return ( //Retorna a função Titulo
    <View style={styles.container}> {/*Criação da view principal */} 
      <Text style={styles.txtTitulo}>Biografia</Text>  {/*Criação de texto */}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',  //Alinhar tudo da tela no centro dela
    backgroundColor: '#B0C4DE' //Cor de fundo
  },
  txtTitulo:{
    fontSize: 45, //Tamanho da fonte
    fontWeight: 'bold', //Usado para destacar o nome
    marginTop: 40 // Dar margem do topo da tela
  }
});
