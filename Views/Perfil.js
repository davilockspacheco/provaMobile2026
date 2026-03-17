import { StyleSheet, Text, View, Image } from 'react-native'; //Inportação dos componentes usados
import Titulo from '../Components/Titulo'; //Importação do titulo
export default function Perfil() { //Criação da função Perfil
    return ( //Retorna a função Perfil
        //View Principal
        <View style={styles.container}> {/*Criação da view principal */} 
            
            <Titulo /> {/*Importando o componente Titulo*/}
            <View style={styles.perfil}> 
                {/*Importação da Imagem salva na pasta Images */}
                <Image 
                style={styles.perfilImg}
                source={require('../Images/perfil.jpg')} />
            </View>
            <Text style={styles.nome}>Eduardo de Lima</Text> {/*Criação de texto */}
            <Text>29 Anos - Cursando Informática - SATC</Text>
            {/*Criação da view para armazenar as imagens 1 e 2*/} 
            <View style={styles.viewImg}>
                {/*Importação da Imagem salva na pasta Images */}
                <Image
                    style={styles.img}
                    source={require('../Images/img1.jpg')} />
                <Image
                    style={styles.img}
                    source={require('../Images/img2.jpg')} />
            </View>
            {/*Criação da view para armazenar as imagens 3 e 4*/} 
            <View style={styles.viewImg}>
                <Image
                    style={styles.img}
                    source={require('../Images/img3.jpg')} />
                <Image
                    style={styles.img}
                    source={require('../Images/img4.jpg')} />
            </View>
            <Text style={styles.txtBio}>Olá! Me chamo Eduardo de Lima, sou estudante de Técnico em Informática na SATC,
                em Criciúma, e apaixonado por tecnologia desde cedo. Sempre gostei de entender
                como as coisas funcionam por trás das telas e foi isso que me levou ao mundo da
                programação. Gosto de desenvolver projetos que tenham impacto real, seja um
                sistema de cadastro, um site interativo ou um app completo.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1, //Ocupar a tela toda
        backgroundColor: '#fff', //Cor de fundo
        alignItems: 'center', //Alinhar tudo da tela no centro dela
    },
    //Criado para padrozinar as imagens 
    img: {
        width: 150, //Comprimento da imagem 
        height: 150, //Altura da imagem
        margin: 12 //Dar um espaçamento entre elas e as bordas da tela
    },
    perfilImg: {
        width: 90, //Comprimento da imagem 
        height: 90, //Altura da imagem
        borderRadius: 50 //Usado para arredondar as bordas 
    },
    viewImg: {
        flexDirection: 'row',
        marginTop: 10
    },
    perfil: {
        margin: 10 // Usado para dar um espaçamento do titulo e da escritas a baixo
    },
    nome: {
        fontWeight: 'bold', //Usado para destacar o nome
        fontFamily: 'verdana' //Usado para destacar o nome
    },
    txtBio: {
        margin: 16 //Usado opara dar espaçamento das bordas da tela e das imagens a cima 
    },
});
