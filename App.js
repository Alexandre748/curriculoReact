import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
      <View style={styles.tarefas}>
          <Text style={styles.titulo}>
            Alexandre Junior Vieira da Silva
          </Text>
          <Text style={styles.elemento}>
            CONTATO
          </Text>
          <Text style={styles.text}>
            E-mail: alexandre.silva796@etec.sp.gov.br
          </Text>
          <Text style={styles.text}>
            Telefone: (11) 40028922
          </Text>
          <Text style={styles.text}>
            LinkedIn: linkedin.com/in/Alexandre748
          </Text>
          <Text style={styles.elemento}>
            FORMAÇÃO
          </Text>
           <Text style={styles.text}>
            Ensino Fundamental Completo (2015 - 2023)
          </Text>
          <Text style={styles.text}>
            Ensino Médio Integrado ao Técnico em Desenvolvimento de Sistemas (2024 - 2026)
          </Text>
          <Text style={styles.elemento}>
            OBJETIVOS
          </Text>
          <Text style={styles.text}>
            Atuar na Área
          </Text>
          <Text style={styles.elemento}>
            EXPERIÊNCIAS
          </Text>
          <Text style={styles.text}>
           Nenhuma
          </Text>
          <Text style={styles.elemento}>
           HABILIDADES
          </Text>
          <Text style={styles.text}>
            Comunicação e trabalho em equipe
          </Text>
          <Text style={styles.text}>
            Experiência com linguagens de programação
          </Text>

      </View>
       
    
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    display: 'flex',
    backgroundColor: '#b8e2f4',
    alignItems: 'center',
    width: '100%',
    height: '120%',
    margin: '0 auto',
  },  

  titulo: {
    fontSize: '4.5vh',
    fontWeight: 'bolder',
  },


  elemento:{
    fontWeight: 'bolder',
    fontSize: '3vh',
    marginTop: '1vh'
  },

  tarefas:{
    backgroundColor: 'white',
    display: 'flex',
    alignItems: 'left',
    gap: '20px', 
    marginTop: '10px',
    borderRadius: '10px',
    padding: '1.7vh',
    paddingLeft: '4vh',
    paddingRight: '4vh',
  }, 

  text:{
     width: '100%',
     fontSize: '2vh',
  }

  
});
