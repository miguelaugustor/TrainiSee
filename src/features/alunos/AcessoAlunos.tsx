import { useRef, useState } from "react";
import { ScrollView, StyleSheet, View } from "react-native";
import { Avatar, Button, HelperText, Text, TextInput, useTheme } from "react-native-paper";
import { SafeAreaView } from "react-native-safe-area-context";
import { autenticar, ErroAlunos, type SessaoAlunos } from "./api";

type Props = { aoEntrar: (sessao: SessaoAlunos) => void; aviso?: string; titulo?: string };

export function AcessoAlunos({ aoEntrar, aviso, titulo = "Bem-vindo!" }: Props) {
  const { colors } = useTheme();
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [cadastro, setCadastro] = useState(false);
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [erro, setErro] = useState("");
  const [enviando, setEnviando] = useState(false);
  const bloqueio = useRef(false);

  async function enviar() {
    if (bloqueio.current) return;
    const emailNormalizado = email.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailNormalizado)) {
      setErro("Informe um e-mail de acesso válido.");
      return;
    }
    if (!senha || (cadastro && senha.length < 8)) {
      setErro(cadastro ? "Use uma senha com pelo menos 8 caracteres." : "Informe a senha.");
      return;
    }
    if (cadastro && senha !== confirmacao) {
      setErro("As duas senhas precisam ser iguais.");
      return;
    }

    bloqueio.current = true;
    setEnviando(true);
    setErro("");
    try {
      aoEntrar(await autenticar(emailNormalizado, senha, cadastro));
    } catch (falha) {
      if (falha instanceof ErroAlunos) {
        setErro(!cadastro && falha.codigo === 101 ? "E-mail ou senha inválidos." : falha.message);
      } else {
        setErro("Não foi possível acessar a conta.");
      }
      setSenha("");
      setConfirmacao("");
    } finally {
      bloqueio.current = false;
      setEnviando(false);
    }
  }

  function mudarModo() {
    setCadastro(!cadastro);
    setSenha("");
    setConfirmacao("");
    setErro("");
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>
        <View style={styles.brand}>
          <Avatar.Icon size={52} icon="school" style={{ backgroundColor: colors.primary }} />
          <Text variant="headlineLarge" style={{ fontWeight: "700" }}>Traini<Text style={{ color: colors.primary }}>See</Text></Text>
          <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant, textAlign: "center" }}>Conectando pessoas à educação.</Text>
        </View>
      <View style={[styles.form, { backgroundColor: colors.background }]}>
        <Text accessibilityRole="header" variant="headlineSmall" style={{ fontWeight: "600" }}>
          {cadastro ? "Criar conta" : titulo}
        </Text>
        {aviso ? <Text accessibilityLiveRegion="polite">{aviso}</Text> : null}
        <Text variant="bodyMedium" style={{ color: colors.onSurfaceVariant }}>{cadastro ? "Após o cadastro, informe seu e-mail à administração escolar para liberar seu acesso." : "Acesse sua conta para continuar."}</Text>
        <TextInput
          label="E-mail de acesso"
          mode="outlined"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoComplete="username"
          autoCapitalize="none"
          autoCorrect={false}
          disabled={enviando}
        />
        <TextInput
          label="Senha"
          mode="outlined"
          value={senha}
          onChangeText={setSenha}
          secureTextEntry={!mostrarSenha}
          right={<TextInput.Icon icon={mostrarSenha ? "eye-off" : "eye"} onPress={() => setMostrarSenha(v => !v)} accessibilityLabel={mostrarSenha ? "Ocultar senha" : "Mostrar senha"} />}
          autoComplete={cadastro ? "new-password" : "current-password"}
          disabled={enviando}
        />
        {cadastro ? (
          <TextInput
            label="Confirme a senha"
            mode="outlined"
            value={confirmacao}
            onChangeText={setConfirmacao}
            secureTextEntry
            autoComplete="new-password"
            disabled={enviando}
          />
        ) : null}
        {erro ? <HelperText type="error" accessibilityLiveRegion="polite">{erro}</HelperText> : null}
        <Button mode="contained" contentStyle={{ minHeight: 48 }} onPress={() => void enviar()} loading={enviando} disabled={enviando}>
          {cadastro ? "Criar conta" : "Entrar"}
        </Button>
        <Button onPress={mudarModo} disabled={enviando}>
          {cadastro ? "Já tenho conta" : "Não possui conta? Cadastre-se"}
        </Button>
      </View>
        <Text variant="bodySmall" style={{ color: colors.onSurfaceVariant, textAlign: "center" }}>TrainiSee © 2026</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: "center", padding: 24, gap: 22 },
  brand: { alignItems: "center", gap: 10 },
  form: { alignSelf: "center", width: "100%", maxWidth: 420, gap: 14, padding: 4 },
});
