import { Ionicons } from '@expo/vector-icons';
import {
  Alert,
  Linking,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import MiBoton from '../components/MiBoton';

const mostrarAlerta = (titulo: string, mensaje: string) => {
  if (Platform.OS === 'web') {
    window.alert(`${titulo}\n\n${mensaje}`);
  } else {
    Alert.alert(titulo, mensaje);
  }
};

export default function Inicio() {
  return (
    <ScrollView
      style={estilos.contenedor}
      contentContainerStyle={estilos.contenido}
    >
      <View style={estilos.avatarContenedor}>
        <Ionicons
          name="person-circle"
          size={100}
          color="#2563eb"
        />

        <Text style={estilos.nombre}>
          Sebastian Suns
        </Text>

        <Text style={estilos.profesion}>
          Aprendiz de Análisis y Desarrollo de Software(SENA-ADSO)
        </Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.subtitulo}>
          Perfil Profesional
        </Text>

        <Text style={estilos.parrafo}>
          Estudiante de desarrollo de software con enfoque en backend, diseño de bases de datos y creación de APIs REST. Cuento con experiencia práctica en entornos académicos utilizando Python, JavaScript, Node.js, Express.js, FastAPI y PostgreSQL.

          Tengo bases sólidas en lógica de programación, arquitectura de software y gestión de datos, aplicadas en el desarrollo de soluciones eficientes y bien estructuradas bajo buenas prácticas. Me motiva el aprendizaje continuo y los nuevos desafíos técnicos, buscando siempre construir sistemas escalables y fáciles de mantener.
        </Text>
      </View>

      <View style={estilos.seccion}>
        <Text style={estilos.subtitulo}>Contacto</Text>

        <MiBoton
          textoBoton="Enviar Correo"
          nombreIcono="mail"
          colorBoton="#1512ca"
          onPress={() => Linking.openURL('mailto:sunssebastian@gmail.com')}
        />

        <MiBoton
          textoBoton="Llamar"
          nombreIcono="call"
          colorBoton="#16A34A"
          onPress={() => Linking.openURL('tel:+573185521356')}
        />

        <MiBoton
          textoBoton="Repositorio Git"
          nombreIcono="logo-github"
          colorBoton="#171717"
          onPress={() => Linking.openURL('https://github.com/sebastiansuns-hub')}
        />
         <MiBoton
          textoBoton="Facebook"
          nombreIcono="logo-facebook"
          colorBoton="#0353ff"
          onPress={() => Linking.openURL('https://www.facebook.com/share/1ELnXS7SQk/?mibextid=wwXIfr')}
        />
         <MiBoton
          textoBoton="Instagram"
          nombreIcono="logo-instagram"
          colorBoton="#d4068f"
          onPress={() => Linking.openURL('https://www.instagram.com/sebastian_sun5?knvt=MWhycWo2NzZ5cXl5&utm_source=qr')}
        />
      </View>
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
  avatarContenedor: {
    alignItems: 'center',
    marginBottom: 20,
  },
  nombre: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#0f172a',
    marginTop: 8,
    textAlign: 'center',
  },
  profesion: {
    fontSize: 16,
    color: '#2563eb',
    fontWeight: '600',
    marginTop: 8,
    textAlign: 'center',
  },
  seccion: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    elevation: 1,
  },
  subtitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
    marginBottom: 8,
  },
  parrafo: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
  },
});