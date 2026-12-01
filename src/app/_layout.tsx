import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { PaperProvider } from "react-native-paper";
import { SessaoEscolarProvider, usePerfilAtual } from "../features/escola/AcessoEscolar";
import { theme } from "../theme";

function Navegacao() {
  const perfil = usePerfilAtual()?.perfil;
  const autorizado = perfil === "administrador" || perfil === "professor" || perfil === "aluno";
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Protected guard={!autorizado}>
        <Stack.Screen name="login" />
      </Stack.Protected>
      <Stack.Protected guard={autorizado}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="equipe/[id]" />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
    <PaperProvider theme={theme}>
      <SessaoEscolarProvider>
        <Navegacao />
      </SessaoEscolarProvider>
    </PaperProvider>
    </SafeAreaProvider>
  );
}
