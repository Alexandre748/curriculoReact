import { StyleSheet } from "react-native";

export let styles = StyleSheet.create({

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

})
