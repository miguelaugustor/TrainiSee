
import { Tabs } from "expo-router";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { theme } from "../../theme";
import { usePerfilAtual } from "../../features/escola/AcessoEscolar";
import { ColorValue } from "react-native";

type IconName = React.ComponentProps<
  typeof MaterialCommunityIcons
>["name"];

const icon = (name: IconName) => {
  const TabIcon = ({
    color,
    size,
  }: {
    color: ColorValue;
    size: number;
  }) => (
    <MaterialCommunityIcons
      name={name}
      color={color as string}
      size={size}
    />
  );

  return TabIcon;
};

export default function TabsLayout() {
  const perfil = usePerfilAtual()?.perfil;
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.onSurface,
        headerTitleStyle: { fontWeight: "600", fontSize: 18 },
        headerShadowVisible: false,
        tabBarStyle: { backgroundColor: theme.colors.surface, borderTopColor: theme.colors.outlineVariant },
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarLabelStyle: { fontSize: 11 },
        tabBarActiveTintColor: theme.colors.primary,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Início",
          tabBarIcon: icon("home-outline"),
        }}
      />

      <Tabs.Screen
        name="eletivas"
        options={{
          title: "Eletivas",
          tabBarIcon: icon("book-open-variant"),
        }}
      />

      <Tabs.Screen
        name="alunos"
        options={{
          title: perfil === "administrador" ? "Alunos" : perfil === "professor" ? "Turmas" : perfil === "aluno" ? "Minhas aulas" : "Área escolar",
          tabBarIcon: icon("account-group-outline"),
        }}
      />

      <Tabs.Screen
        name="professores"
        options={{
          title: "Professores",
          tabBarItemStyle: perfil === "administrador" ? undefined : { display: "none" },
          tabBarButton: perfil === "administrador" ? undefined : () => null,
          tabBarIcon: icon("account-tie-outline"),
        }}
      />

      <Tabs.Screen
        name="sobre"
        options={{
          title: "Sobre",
          tabBarIcon: icon("information-outline"),
        }}
      />
    </Tabs>
  );
}
