import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import {
  ActivityIndicator, Button, Card, Dialog, HelperText, Portal, Snackbar, Switch, Text, TextInput, useTheme,
} from "react-native-paper";
import { Page } from "../../components/Page";
import { acessoNegado, sessaoExpirada, type SessaoAlunos } from "../alunos/api";
import { executarFuncaoEscolar } from "../escola/api";
import { VinculoConta } from "../escola/VinculoConta";
import { arquivarProfessor, listarProfessores, salvarProfessor, type DadosProfessor, type Professor } from "./api";

type Props = { sessao: SessaoAlunos; aoVoltar?: () => void; aoExpirar: () => Promise<void> };
type Edicao = DadosProfessor & { id?: string; criarAcesso?: boolean };
type Alteracao = { tipo: "salvar"; edicao: Edicao } | { tipo: "arquivar"; professor: Professor };

export function ListaProfessores({ sessao, aoVoltar, aoExpirar }: Props) {
  const { colors } = useTheme();
  const cache = useQueryClient();
  const [edicao, setEdicao] = useState<Edicao | null>(null);
  const [arquivamento, setArquivamento] = useState<Professor | null>(null);
  const [vinculo, setVinculo] = useState<Professor | null>(null);
  const [aviso, setAviso] = useState("");
  const bloqueio = useRef(false);
  const chave = ["professores", sessao.usuarioId] as const;
  const lista = useInfiniteQuery({
    queryKey: chave,
    initialPageParam: 0,
    queryFn: ({ pageParam, signal }) => listarProfessores(sessao, pageParam, signal),
    getNextPageParam: (pagina) => pagina.proxima,
  });
  const alteracao = useMutation({
    mutationFn: async (acao: Alteracao) => {
      if (acao.tipo === "arquivar") {
        await arquivarProfessor(sessao, acao.professor.objectId);
        return { mensagem: "Professor arquivado.", sessaoVencida: false };
      }
      const { edicao } = acao;
      const email = edicao.email.trim().toLowerCase();
      if (!edicao.id && edicao.criarAcesso && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160)) {
        throw new Error("Informe um e-mail válido.");
      }
      const resposta = await salvarProfessor(sessao, edicao, edicao.id);
      let mensagem = edicao.id ? "Professor atualizado." : "Professor cadastrado.";
      let sessaoVencida = false;
      if (!edicao.id && edicao.criarAcesso) {
        if (!resposta.objectId) {
          mensagem = "Professor cadastrado. Crie o acesso em Gerenciar acesso.";
        } else {
          try {
            const resultado = await executarFuncaoEscolar<{ ok: boolean; email: string; conviteEnviado: boolean }>(
              sessao, "criarContaEscolar", { tipo: "professor", registroId: resposta.objectId, email },
            );
            mensagem = resultado.conviteEnviado
              ? "Professor cadastrado, acesso criado e envio do convite solicitado."
              : "Professor cadastrado e acesso criado, mas o convite não foi solicitado.";
          } catch (erro) {
            sessaoVencida = sessaoExpirada(erro);
            mensagem = "Professor cadastrado. Falha no acesso: " + (erro instanceof Error ? erro.message : "Erro desconhecido.");
          }
        }
      }
      return { mensagem, sessaoVencida };
    },
    async onSuccess(resultado) {
      await Promise.all([
        cache.invalidateQueries({ queryKey: chave }),
        cache.invalidateQueries({ queryKey: ["eletivas", sessao.usuarioId] }),
      ]);
      setEdicao(null);
      setArquivamento(null);
      setAviso(resultado.mensagem);
      if (resultado.sessaoVencida) await aoExpirar();
    },
    onSettled() {
      bloqueio.current = false;
    },
  });

  const expirou = sessaoExpirada(lista.error) || sessaoExpirada(alteracao.error);
  const semAcesso = acessoNegado(lista.error) || acessoNegado(alteracao.error);
  useEffect(() => {
    if (expirou) void aoExpirar();
  }, [aoExpirar, expirou]);

  function editar(professor?: Professor) {
    alteracao.reset();
    setEdicao({ id: professor?.objectId, nome: professor?.nome ?? "", email: professor?.email ?? "" });
  }

  function executar(acao: Alteracao) {
    if (bloqueio.current) return;
    bloqueio.current = true;
    alteracao.mutate(acao);
  }

  if (expirou) return <Page><ActivityIndicator accessibilityLabel="Encerrando sessão" /></Page>;
  if (semAcesso) {
    return (
      <Page>
        <Text>A direção precisa autorizar esta conta no perfil EquipeEscolar.</Text>
        {aoVoltar ? <Button mode="outlined" onPress={aoVoltar}>Voltar para Alunos</Button> : null}
        <Button onPress={() => {
          alteracao.reset();
          setEdicao(null);
          setArquivamento(null);
          void lista.refetch();
        }} disabled={lista.isFetching}>Verificar acesso</Button>
      </Page>
    );
  }

  if (edicao) {
    return (
      <Page>
        <View style={styles.grupo}>
          <Text variant="titleLarge" accessibilityRole="header">{edicao.id ? "Editar professor" : "Cadastrar professor"}</Text>
          <TextInput
            label="Nome"
            mode="outlined"
            value={edicao.nome}
            maxLength={120}
            disabled={alteracao.isPending}
            onChangeText={(nome) => setEdicao({ ...edicao, nome })}
          />
          <TextInput
            label={edicao.criarAcesso ? "E-mail de acesso" : "E-mail (opcional)"}
            mode="outlined"
            value={edicao.email}
            maxLength={160}
            keyboardType="email-address"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect={false}
            disabled={alteracao.isPending}
            onChangeText={(email) => setEdicao({ ...edicao, email })}
          />
          {!edicao.id ? (
            <>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <Text>Criar conta de acesso</Text>
                <Switch value={Boolean(edicao.criarAcesso)} disabled={alteracao.isPending}
                  onValueChange={(criarAcesso) => setEdicao({ ...edicao, criarAcesso })} />
              </View>
              {edicao.criarAcesso ? <Text variant="bodySmall">O sistema solicitará o envio de um convite para definição da senha.</Text> : null}
            </>
          ) : null}
          {alteracao.error ? <HelperText type="error" accessibilityLiveRegion="polite">{alteracao.error.message}</HelperText> : null}
          <Button
            mode="contained"
            loading={alteracao.isPending}
            disabled={!edicao.nome.trim() || (edicao.criarAcesso && !edicao.email.trim()) || alteracao.isPending}
            onPress={() => executar({ tipo: "salvar", edicao })}
          >
            {edicao.id ? "Salvar alterações" : edicao.criarAcesso ? "Cadastrar e convidar" : "Cadastrar professor"}
          </Button>
          <Button disabled={alteracao.isPending} onPress={() => setEdicao(null)}>Cancelar</Button>
        </View>
      </Page>
    );
  }

  const professores = [...new Map(lista.data?.pages.flatMap(({ registros }) =>
    registros.map((professor) => [professor.objectId, professor] as const))).values()];

  return (
    <Page>
      <View style={styles.grupo}>
        {aoVoltar ? <Button icon="arrow-left" onPress={aoVoltar} disabled={alteracao.isPending} style={styles.voltar}>Voltar para Alunos</Button> : null}
        <Button mode="contained" icon="plus" disabled={!lista.data || alteracao.isPending} onPress={() => editar()}>
          Adicionar professor
        </Button>
        {lista.isPending ? <ActivityIndicator accessibilityLabel="Carregando professores" /> : null}
        {!lista.isError && lista.data && !professores.length ? <Text>Nenhum professor cadastrado.</Text> : null}
        {professores.map((professor) => (
          <Card key={professor.objectId} mode="outlined" style={{ borderRadius: 12 }}>
            <Card.Title title={professor.nome || "Professor sem nome"} subtitle={professor.email || undefined} />
            <Card.Actions style={styles.acoes}>
              <Button disabled={alteracao.isPending} onPress={() => setVinculo(professor)}>Gerenciar acesso</Button>
              <Button textColor={colors.error} disabled={alteracao.isPending} onPress={() => {
                alteracao.reset();
                setArquivamento(professor);
              }}>Arquivar</Button>
              <Button disabled={alteracao.isPending} onPress={() => editar(professor)}>Editar</Button>
            </Card.Actions>
          </Card>
        ))}
        {lista.isError ? (
          <>
            <HelperText type="error" accessibilityLiveRegion="polite">{lista.error.message}</HelperText>
            <Button mode="outlined" onPress={() => void lista.refetch()}>Tentar novamente</Button>
          </>
        ) : lista.hasNextPage ? (
          <Button disabled={lista.isFetching} loading={lista.isFetchingNextPage} onPress={() => void lista.fetchNextPage()}>
            Carregar mais
          </Button>
        ) : null}
      </View>
      {vinculo ? (
        <VinculoConta sessao={sessao} tipo="professor" registroId={vinculo.objectId} nome={vinculo.nome} emailInicial={vinculo.email}
          aoFechar={() => setVinculo(null)} aoExpirar={aoExpirar} />
      ) : null}
      <Portal>
        <Dialog visible={Boolean(arquivamento)} dismissable={!alteracao.isPending}
          dismissableBackButton={!alteracao.isPending} onDismiss={() => setArquivamento(null)}>
          <Dialog.Title>Arquivar professor?</Dialog.Title>
          <Dialog.Content>
            <Text>{arquivamento?.nome || "O cadastro"} sairá da lista. Os vínculos com eletivas serão preservados.</Text>
            {alteracao.error ? <HelperText type="error" accessibilityLiveRegion="polite">{alteracao.error.message}</HelperText> : null}
          </Dialog.Content>
          <Dialog.Actions>
            <Button disabled={alteracao.isPending} onPress={() => setArquivamento(null)}>Cancelar</Button>
            <Button textColor={colors.error} loading={alteracao.isPending} disabled={!arquivamento || alteracao.isPending}
              onPress={() => arquivamento && executar({ tipo: "arquivar", professor: arquivamento })}>Arquivar</Button>
          </Dialog.Actions>
        </Dialog>
        <Snackbar visible={Boolean(aviso)} duration={10000} onDismiss={() => setAviso("")}>{aviso}</Snackbar>
      </Portal>
    </Page>
  );
}

const styles = StyleSheet.create({
  grupo: { gap: 12 },
  voltar: { alignSelf: "flex-start" },
  acoes: { flexWrap: "wrap" },
});
