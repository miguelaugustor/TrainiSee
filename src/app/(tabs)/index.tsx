import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import { Avatar, Button, Card, Text, useTheme } from "react-native-paper";
import { usePerfilAtual } from "../../features/escola/AcessoEscolar";
import { Page } from "../../components/Page";

export default function Home() {
  const router = useRouter();
  const perfil = usePerfilAtual();
  const { colors } = useTheme();

  if (perfil?.perfil === "professor") {
    const abrir = (secao: string, consulta = "") =>
      router.push({ pathname: "/alunos", params: { secao, consulta, aluno: "", aula: "" } });
    return (
      <Page>
        <View style={[styles.hero, { backgroundColor: colors.primaryContainer }]}>
          <Text variant="headlineLarge" style={{ color: colors.onPrimaryContainer }}>
            {perfil.nome ? `Olá, ${perfil.nome.split(" ")[0]}!` : "Área do professor"}
          </Text>
          <Text style={{ color: colors.onPrimaryContainer }}>Acompanhe suas turmas, aulas e frequências.</Text>
        </View>
        <Text variant="titleLarge">Área de ensino</Text>
        <View style={styles.grade}>
          {[
            { titulo: "Minhas eletivas", descricao: "Consultar disciplinas", icon: "book-open-variant", acao: () => abrir("consulta", "eletivas") },
            { titulo: "Minhas turmas", descricao: "Consultar matrículas", icon: "account-group-outline", acao: () => abrir("consulta", "matriculas") },
            { titulo: "Minhas aulas", descricao: "Gerenciar aulas", icon: "calendar-outline", acao: () => abrir("aulas") },
            { titulo: "Frequência", descricao: "Selecionar aula e registrar presença", icon: "clipboard-check-outline", acao: () => abrir("aulas") },
          ].map(item => (
            <Card key={item.titulo} mode="outlined" style={styles.atalho} onPress={item.acao}>
              <Card.Content style={styles.section}>
                <CardIcon icon={item.icon} size={44} />
                <Text variant="titleMedium">{item.titulo}</Text>
                <Text variant="bodyMedium">{item.descricao}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>
      </Page>
    );
  }

  if (perfil?.perfil === "aluno") {
    const abrir = (secao: string, consulta = "") =>
      router.push({ pathname: "/alunos", params: { secao, consulta, aluno: "", aula: "" } });
    return (
      <Page>
        <View style={[styles.hero, { backgroundColor: colors.primaryContainer }]}>
          <Text variant="headlineLarge" style={{ color: colors.onPrimaryContainer }}>
            {perfil.nome ? `Olá, ${perfil.nome.split(" ")[0]}!` : "Área do aluno"}
          </Text>
          <Text style={{ color: colors.onPrimaryContainer }}>Acompanhe suas disciplinas, aulas e frequência escolar.</Text>
        </View>
        <Text variant="titleLarge">Área de aprendizagem</Text>
        <View style={styles.grade}>
          {[
            { titulo: "Minhas eletivas", descricao: "Consultar disciplinas", icon: "book-open-variant", acao: () => abrir("consulta", "eletivas") },
            { titulo: "Minhas matrículas", descricao: "Consulte suas inscrições", icon: "school-outline", acao: () => abrir("consulta", "matriculas") },
            { titulo: "Minhas aulas", descricao: "Acompanhe suas aulas", icon: "calendar-outline", acao: () => abrir("consulta", "aulas") },
            { titulo: "Minha frequência", descricao: "Acompanhe suas presenças", icon: "clipboard-check-outline", acao: () => abrir("consulta", "frequencias") },
          ].map(item => (
            <Card key={item.titulo} mode="outlined" style={styles.atalho} onPress={item.acao}>
              <Card.Content style={styles.section}>
                <CardIcon icon={item.icon} size={44} />
                <Text variant="titleMedium">{item.titulo}</Text>
                <Text variant="bodyMedium">{item.descricao}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>
      </Page>
    );
  }

  if (perfil?.perfil === "administrador") {
    const abrir = (secao: string, consulta = "") =>
      router.push({ pathname: "/alunos", params: { secao, consulta, aluno: "", aula: "" } });
    return (
      <Page>
        <View style={[styles.hero, { backgroundColor: colors.primaryContainer }]}>
          <Text variant="headlineLarge" style={{ color: colors.onPrimaryContainer }}>
            {perfil.nome ? `Olá, ${perfil.nome.split(" ")[0]}!` : "Área administrativa"}
          </Text>
          <Text style={{ color: colors.onPrimaryContainer }}>Gerencie os cadastros e acompanhe as atividades da escola.</Text>
        </View>
        <Text variant="titleLarge">Gestão escolar</Text>
        <View style={styles.grade}>
          {[
            { titulo: "Alunos", descricao: "Gerenciar cadastros e acessos", icon: "account-group-outline", acao: () => abrir("alunos") },
            { titulo: "Professores", descricao: "Gerenciar equipe e acessos", icon: "account-tie-outline", acao: () => router.push("/professores") },
            { titulo: "Eletivas", descricao: "Gerenciar disciplinas", icon: "book-open-variant", acao: () => router.push("/eletivas") },
            { titulo: "Matrículas", descricao: "Consultar inscrições dos alunos", icon: "school-outline", acao: () => abrir("consulta", "matriculas") },
            { titulo: "Aulas e frequência", descricao: "Gerenciar aulas e presenças", icon: "calendar-check", acao: () => abrir("aulas") },
            { titulo: "Consultar dados", descricao: "Consultar registros escolares", icon: "magnify", acao: () => abrir("consulta", "eletivas") },
          ].map(item => (
            <Card key={item.titulo} mode="outlined" style={styles.atalho} onPress={item.acao}>
              <Card.Content style={styles.section}>
                <CardIcon icon={item.icon} size={44} />
                <Text variant="titleMedium">{item.titulo}</Text>
                <Text variant="bodyMedium">{item.descricao}</Text>
              </Card.Content>
            </Card>
          ))}
        </View>
      </Page>
    );
  }

  return (
    <Page>
      <View style={[styles.hero, { backgroundColor: colors.primaryContainer }]}>
        <Text variant="headlineLarge" accessibilityRole="header" style={{ color: colors.onPrimaryContainer }}>
          {perfil?.nome ? `Olá, ${perfil.nome.split(" ")[0]}!` : "TrainiSee"}
        </Text>
        <Text variant="bodyLarge" style={{ color: colors.onPrimaryContainer }}>
          Organize eletivas, acompanhe matrículas e registre a frequência dos alunos.
        </Text>
        <Button mode="contained" icon="book-open-variant" onPress={() => router.push("/eletivas")} style={styles.heroAction}>
          Ver eletivas
        </Button>
      </View>
      <View style={styles.section}>
        <Text variant="titleLarge" accessibilityRole="header">Acesso rápido</Text>
        <Card mode="outlined" onPress={() => router.push({ pathname: "/alunos", params: { secao: "alunos" } })}>
          <Card.Title
            title="Área escolar"
            subtitle="Entrar e consultar dados da escola"
            left={(props) => <CardIcon icon="account-group-outline" size={props.size} />}
          />
        </Card>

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
  grade: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  atalho: { flexBasis: "46%", flexGrow: 1, minWidth: 130 },
});
