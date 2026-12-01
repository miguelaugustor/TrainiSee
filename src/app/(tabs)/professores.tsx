
import { useRouter } from "expo-router";
import { Button, Text } from "react-native-paper";
import { Page } from "../../components/Page";
import { AcessoEscolar } from "../../features/escola/AcessoEscolar";
import { ListaProfessores } from "../../features/professores/ListaProfessores";

export default function Professores() {
  const router = useRouter();

  const voltar = () =>
    router.replace({
      pathname: "/alunos",
      params: { secao: "alunos", aluno: "", aula: "" },
    });

  return (
    <AcessoEscolar titulo="Entrar na área escolar">
      {(acesso) =>
        acesso.perfil.perfil === "administrador" ? (
          <ListaProfessores
            sessao={acesso.sessao}
            aoExpirar={acesso.expirar}
          />
        ) : (
          <Page>
            <Text>
              Somente administradores podem gerenciar professores.
            </Text>
            <Button onPress={voltar}>
              Ir para área escolar
            </Button>
            {acesso.botaoSair}
          </Page>
        )
      }
    </AcessoEscolar>
  );
}
