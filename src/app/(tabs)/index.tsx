import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Card, Text, useTheme } from "react-native-paper";
import { usePerfilAtual } from "../../features/escola/AcessoEscolar";
import { Page } from "../../components/Page";

export default function Home() {
  const router = useRouter();
  const perfil = usePerfilAtual();
  const { colors } = useTheme();

  return (
    <Page>
      <View style={[styles.hero, { backgroundColor: colors.primaryContainer }]}>
        <Text variant="headlineLarge" accessibilityRole="header" style={{ color: colors.onPrimaryContainer }}>
          {perfil?.nome ? `Olá, ${perfil.nome.split(" ")[0]}!` : "TrainiSee"}
        </Text>
        <Text variant="bodyLarge" style={{ color: colors.onPrimaryContainer }}>
          {perfil?.perfil === "professor" ? "Acompanhe suas turmas, aulas e frequências." : perfil?.perfil === "aluno" ? "Consulte suas eletivas, aulas e frequência." : "Organize eletivas, acompanhe matrículas e registre a frequência dos alunos."}
        </Text>
        <Button mode="contained" icon="book-open-variant" onPress={() => router.push("/eletivas")} style={styles.heroAction}>
          Ver eletivas
        </Button>
      </View>
      <View style={styles.section}>
        <Text variant="titleLarge" accessibilityRole="header">Acesso rápido</Text>
        <Card mode="outlined" onPress={() => router.push({ pathname: "/alunos", params: { secao: "alunos" } })}>
          <Card.Title
            title={perfil?.perfil === "professor" ? "Minhas turmas" : perfil?.perfil === "aluno" ? "Minhas aulas" : "Área escolar"}
            subtitle="Entrar e consultar dados da escola"
            left={(props) => <CardIcon icon="account-group-outline" size={props.size} />}
          />
        </Card>
        {perfil?.perfil === "administrador" ? <Card mode="outlined" onPress={() => router.push("/professores")}>
          <Card.Title
            title="Professores"
            subtitle="Consultar e gerenciar cadastros"
            left={(props) => <CardIcon icon="account-tie-outline" size={props.size} />}
          />
        </Card> : null}
        <Card mode="outlined" onPress={() => router.push("/sobre")}>
          <Card.Title
            title="Sobre o TrainiSee"
            subtitle="Conheça o projeto e a equipe"
            left={(props) => <CardIcon icon="information-outline" size={props.size} />}
          />
        </Card>
      </View>
    </Page>
  );
}

function CardIcon({ icon, size }: { icon: string; size: number }) {
  const { colors } = useTheme();

  return <Avatar.Icon icon={icon} size={size} color={colors.onSecondaryContainer} style={{ backgroundColor: colors.secondaryContainer }} />;
}

const styles = StyleSheet.create({
  hero: { padding: 24, borderRadius: 24, gap: 12 },
  heroAction: { alignSelf: "flex-start", marginTop: 4 },
  section: { gap: 12 },
});
