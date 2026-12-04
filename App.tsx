import { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function App() {
  const [mensaje, setMensaje] = useState<string>('');

  return (
    <View>
      <Text>BIENVENIDO A MI APP</Text>

      <Button
        title="Ingresar"
        onPress={() => setMensaje('Has ingresado correctamente')}
      />

      <Text>{mensaje}</Text>
    </View>
  );
}
