import { Text, View, Switch } from 'react-native';
import { estilos } from './estilos';
import { useState } from 'react';

import { useContext } from "react";
import { TemaContext } from "../../context/TemaContext";



export default function Configuracao({ navigation }) {
  const [estado, setEstado] = useState(true);

    //Trazer o tema
        const {temaEscolhido} = useContext(TemaContext);
        //Passar qual é o valor do tema
        const estilo = estilos(temaEscolhido)
      
  


  return (
    <View style={estilo.container}>
      <Text style={estilo.titulo}>Configuração</Text>

      <View style={estilo.inputArea}>
      <Text style={estilo.subtitulo}>Tema: Escuro</Text>
      <Switch
        onValueChange={() => setEstado(!estado)}
        value={estado}
      />
      </View>
    </View>
  );
}