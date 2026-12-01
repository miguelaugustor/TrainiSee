
import { useRouter } from "expo-router";
import { StyleSheet, View } from "react-native";
import {
  Avatar,
  Card,
  Chip,
  Text,
  useTheme,
} from "react-native-paper";
import { Page } from "../../components/Page";
import { integrantes } from "../../features/equipe/integrantes";

export default function Sobre() {
  const router = useRouter();
  const { colors } = useTheme();

  const tecnologias = [
    "React Native",
    "Expo",
    "Expo Router",
    "TypeScript",
    "Zustand",
    "Axios",
    "TanStack Query",
    "React Native Paper",
    "Back4App",
  ];

  return (
    <Page>
      <View
        style={[
          styles.banner,
          { backgroundColor: colors.primaryContainer },
        ]}
      >
        <Avatar.Icon
          size={48}
          icon="school"
          style={{ backgroundColor: colors.primary }}
        />

        <Text
          variant="headlineMedium"
          style={{
            color: colors.onPrimaryContainer,
            fontWeight: "bold",
          }}
        >
          TrainiSee
        </Text>

        <Text
          variant="bodyLarge"
          style={{ color: colors.onPrimaryContainer }}
        >
          Tecnologia e educação conectadas.
        </Text>

        <Text
          variant="bodySmall"
          style={{ color: colors.onPrimaryContainer }}
        >
          Versão 1.0.0
        </Text>
      </View>

      <View style={styles.section}>
        <Text variant="titleLarge">Sobre o projeto</Text>

        <Card mode="outlined">
          <Card.Content style={styles.content}>
            <Text variant="bodyMedium">
              O TrainiSee é uma plataforma de gestão escolar
              desenvolvida para facilitar a organização de
              eletivas, alunos, professores, matrículas,
              aulas e frequências.
            </Text>

            <Text variant="bodyMedium">
              O aplicativo oferece ambientes personalizados
              para administradores, professores e alunos,
              permitindo que cada perfil acesse as
              funcionalidades relacionadas às suas
              responsabilidades.
            </Text>
          </Card.Content>
        </Card>
      </View>

      <View style={styles.section}>
        <Text variant="titleLarge">Perfis de acesso</Text>

        <Card mode="outlined">
          <Card.Title
            title="Administrador"
            subtitle="Gestão dos registros escolares"
            left={(props) => (
              <Avatar.Icon {...props} icon="shield-account" />
            )}
          />
          <Card.Content>
            <Text variant="bodyMedium">
              Gerencia alunos, professores, eletivas,
              matrículas, aulas, frequências e contas de acesso.
            </Text>
          </Card.Content>
        </Card>

        <Card mode="outlined">
          <Card.Title
            title="Professor"
            subtitle="Acompanhamento acadêmico"
            left={(props) => (
              <Avatar.Icon {...props} icon="account-tie" />
            )}
          />
          <Card.Content>
            <Text variant="bodyMedium">
              Consulta suas eletivas e turmas, gerencia
              aulas e registra a frequência dos alunos.
            </Text>
          </Card.Content>
        </Card>

        <Card mode="outlined">
          <Card.Title
            title="Aluno"
            subtitle="Área de aprendizagem"
            left={(props) => (
              <Avatar.Icon {...props} icon="school" />
            )}
          />
          <Card.Content>
            <Text variant="bodyMedium">
              Acompanha suas eletivas, matrículas,
              aulas e registros de frequência.
            </Text>
          </Card.Content>
        </Card>
      </View>

      <View style={styles.section}>
        <Text variant="titleLarge">
          Tecnologias utilizadas
        </Text>

        <View style={styles.chips}>
          {tecnologias.map((tecnologia) => (
            <Chip key={tecnologia} mode="outlined">
              {tecnologia}
            </Chip>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text variant="titleLarge">
          Equipe de desenvolvimento
        </Text>

        <Text variant="bodyMedium">
          Conheça os integrantes e suas contribuições
          para o desenvolvimento do TrainiSee.
        </Text>

        {integrantes.map((integrante) => (
          <Card
            key={integrante.id}
            mode="outlined"
            onPress={() =>
              router.push({
                pathname: "/equipe/[id]",
                params: { id: integrante.id },
              })
            }
          >
            <Card.Title
              title={integrante.nome}
              subtitle={integrante.modulo}
              subtitleNumberOfLines={2}
              left={(props) => (
                <Avatar.Text
                  size={props.size}
                  label={integrante.iniciais}
                  color={colors.onPrimaryContainer}
                  style={{
                    backgroundColor: colors.primaryContainer,
                  }}
                />
              )}
              right={(props) => (
                <Avatar.Icon
                  {...props}
                  size={32}
                  icon="chevron-right"
                  color={colors.primary}
                  style={{ backgroundColor: "transparent" }}
                />
              )}
            />
          </Card>
        ))}
      </View>

      <View style={styles.footer}>
        <Text
          variant="bodySmall"
          style={{ color: colors.onSurfaceVariant }}
        >
          TrainiSee © 2026
        </Text>

        <Text
          variant="bodySmall"
          style={{ color: colors.onSurfaceVariant }}
        >
          Projeto acadêmico de desenvolvimento mobile.
        </Text>
      </View>
    </Page>
  );
}

const styles = StyleSheet.create({
  banner: {
    padding: 18,
    borderRadius: 12,
    gap: 10,
    alignItems: "center",
  },
  section: {
    gap: 10,
  },
  content: {
    gap: 10,
  },
  chips: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  footer: {
    alignItems: "center",
    paddingVertical: 24,
    gap: 4,
  },
});
