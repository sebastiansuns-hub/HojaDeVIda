
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import TarjetaHobby from '../components/TarjetaHobby';

export default function Hobbies() {
  return (
    <ScrollView
      style={estilos.contenedor}
      contentContainerStyle={estilos.contenido}
    >
      <View style={estilos.encabezado}>
        <Text style={estilos.titulo}>
          Mis Hobbies diarios.
        </Text>

        <Text style={estilos.subtitulo}>
          Actividades que disfruto realizar en mi tiempo libre y dia a dia.
        </Text>
      </View>
      <TarjetaHobby
        nombre="Ver peliculas"
        descripcion="Ver peliculas y alimentar mi mente."
        detalle="Me gusta demasiado ver peliuculas ya que puedo alimentar mi cerebro por que la veo de todos los tipos y me sirve para hacer musica."
        icono="📺"
      />

      <TarjetaHobby
        nombre="Deporte"
        descripcion="Jugar a el basket y verlo ."
        detalle="Me gusta demasiado jugar al basket y verlo, me encnata hacerlo todo los dias."
        icono="🏀"
      />

      <TarjetaHobby
        nombre="Tecnología"
        descripcion="me gusta explorar el mundo tecnologico."
        detalle="me gusta ver nuevas herramientas tecnologicas que aportan soluciones a diferentes necesidades."
        icono="💻"
      />

      <TarjetaHobby
        nombre="Música"
        descripcion="cantar y hacer música en cualquier ocasion."
        detalle="La música es una de las actividades indespensables para acompañar mis actividades diarias o para cualquier ocasion para hacer las cosas motivados."
        icono="🎵"
      />
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  contenido: {
    padding: 20,
  },
  encabezado: {
    marginBottom: 20,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 15,
    color: '#475569',
  },
});
