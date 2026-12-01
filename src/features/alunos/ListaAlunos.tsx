import { useInfiniteQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { FlatList, StyleSheet, View } from "react-native";
import {
  ActivityIndicator, Button, Card, Dialog, HelperText, Portal, Searchbar, Snackbar, Switch, Text, TextInput, useTheme,
} from "react-native-paper";
import { Page } from "../../components/Page";
import { VinculoConta } from "../escola/VinculoConta";
import { executarFuncaoEscolar } from "../escola/api";
import {
  acessoNegado, arquivarAluno, listarAlunos, sair, salvarAluno, sessaoExpirada,
  type Aluno, type DadosAluno, type SessaoAlunos,
} from "./api";

type Props = {
  sessao: SessaoAlunos;
  aoSair: () => void;
  aoExpirar: () => Promise<void>;
  aoAbrirMatriculas: (alunoId: string) => void;
  atalhos?: ReactNode;
};
type Edicao = DadosAluno & { id?: string; criarAcesso?: boolean; email?: string };
type Acao = { tipo: "salvar"; edicao: Edicao } | { tipo: "arquivar"; aluno: Aluno };

export function ListaAlunos({ sessao, aoSair, aoExpirar, aoAbrirMatriculas, atalhos }: Props) {
  const { colors } = useTheme();
  const cache = useQueryClient();
  const [textoBusca, setTextoBusca] = useState("");
  const [busca, setBusca] = useState("");
  const [edicao, setEdicao] = useState<Edicao | null>(null);
  const [exclusao, setExclusao] = useState<Aluno | null>(null);
  const [vinculo, setVinculo] = useState<Aluno | null>(null);
  const [aviso, setAviso] = useState("");
  const [erroSaida, setErroSaida] = useState("");
  const [saindo, setSaindo] = useState(false);
  const bloqueioSaida = useRef(false);
  const bloqueioAlteracao = useRef(false);
  const chave = ["alunos", sessao.usuarioId] as const;

  useEffect(() => {
    const espera = setTimeout(() => setBusca(textoBusca.trim()), 300);
    return () => clearTimeout(espera);
  }, [textoBusca]);

  const lista = useInfiniteQuery({
    queryKey: [...chave, busca],
    initialPageParam: 0,
    queryFn: ({ pageParam, signal }) => listarAlunos(sessao, pageParam, signal, busca),
    getNextPageParam: (pagina) => pagina.proxima,
  });
  const alteracao = useMutation({
    mutationFn: async (acao: Acao) => {
      if (acao.tipo === "arquivar") {
        await arquivarAluno(sessao, acao.aluno.objectId);
        return { id: acao.aluno.objectId, mensagem: "Aluno arquivado.", sessaoVencida: false };
      }
      const { edicao } = acao;
      const email = edicao.email?.trim().toLowerCase() ?? "";
      if (!edicao.id && edicao.criarAcesso && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 160)) {
        throw new Error("Informe um e-mail válido.");
      }
      const resposta = await salvarAluno(sessao, edicao, edicao.id) as { objectId?: string };
      const id = edicao.id ?? resposta.objectId;
      let mensagem = edicao.id ? "Aluno atualizado." : "Aluno cadastrado.";
      let sessaoVencida = false;
      if (!edicao.id && edicao.criarAcesso) {
        if (!id) {
          mensagem = "Aluno cadastrado. Crie o acesso em Gerenciar acesso.";
        } else {
          try {
            const resultado = await executarFuncaoEscolar<{ ok: boolean; email: string; conviteEnviado: boolean }>(
              sessao, "criarContaEscolar", { tipo: "aluno", registroId: id, email },
            );
            mensagem = resultado.conviteEnviado
              ? "Aluno cadastrado, acesso criado e envio do convite solicitado."
              : "Aluno cadastrado e acesso criado, mas o convite não foi solicitado.";
          } catch (erro) {
            sessaoVencida = sessaoExpirada(erro);
            mensagem = "Aluno cadastrado, mas não foi possível confirmar a criação do acesso. Verifique em Gerenciar acesso.";
          }
        }
      }
      return { id, mensagem, sessaoVencida };
    },
    async onSuccess(resposta) {
      await Promise.all([
        cache.invalidateQueries({ queryKey: chave }),
        resposta.id ? cache.invalidateQueries({ queryKey: ["aluno-matriculas", sessao.usuarioId, resposta.id] }) : undefined,
      ]);
      setEdicao(null);
      setExclusao(null);
      setAviso(resposta.mensagem);
      if (resposta.sessaoVencida) await aoExpirar();
    },
    onSettled() {
      bloqueioAlteracao.current = false;
    },
  });

  const expirou = sessaoExpirada(lista.error) || sessaoExpirada(alteracao.error);
  const semAcesso = acessoNegado(lista.error) || acessoNegado(alteracao.error);
  useEffect(() => {
    if (expirou) void aoExpirar();
  }, [aoExpirar, expirou]);

  async function encerrar() {
    if (bloqueioSaida.current || bloqueioAlteracao.current) return;
    bloqueioSaida.current = true;
    setSaindo(true);
    setErroSaida("");
    try {
      await sair(sessao);
      aoSair();
    } catch (erro) {
      setErroSaida(erro instanceof Error ? erro.message : "Não foi possível sair.");
    } finally {
      bloqueioSaida.current = false;
      setSaindo(false);
    }
  }

  function comecarEdicao(aluno?: Aluno) {
    alteracao.reset();
    setEdicao(aluno
      ? { id: aluno.objectId, nome: aluno.nome ?? "", matricula: aluno.matricula ?? "" }
      : { nome: "", matricula: "" });
  }

  function executar(acao: Acao) {
    if (bloqueioAlteracao.current || bloqueioSaida.current) return;
    bloqueioAlteracao.current = true;
    alteracao.mutate(acao);
  }

  const botaoSair = (
    <Button
      mode="outlined"
      disabled={saindo || alteracao.isPending}
      loading={saindo}
      onPress={() => void encerrar()}
    >
      Sair
    </Button>
  );
  const mensagemSaida = erroSaida
    ? <HelperText type="error" accessibilityLiveRegion="polite">{erroSaida}</HelperText>
    : null;

  if (expirou) return <Page><ActivityIndicator accessibilityLabel="Encerrando sessão" /></Page>;
  if (semAcesso) {
    return (
      <Page>
        <Text accessibilityRole="header" variant="titleLarge">Acesso aguardando autorização</Text>
        <Text>A direção precisa autorizar esta conta no perfil EquipeEscolar.</Text>
        <Button
          mode="contained"
          disabled={saindo || lista.isFetching}
          loading={lista.isFetching}
          onPress={() => {
            alteracao.reset();
            setEdicao(null);
            setExclusao(null);
            void lista.refetch();
          }}
        >
          Verificar acesso
        </Button>
        {botaoSair}
        {mensagemSaida}
      </Page>
    );
  }

  if (edicao) {
    return (
      <Page>
        <View style={styles.bloco}>
          <Text accessibilityRole="header" variant="titleLarge">{edicao.id ? "Editar aluno" : "Cadastrar aluno"}</Text>
          <TextInput
            label="Nome"
            mode="outlined"
            value={edicao.nome}
            maxLength={120}
            disabled={alteracao.isPending}
            onChangeText={(nome) => setEdicao({ ...edicao, nome })}
          />
          <TextInput
            label="Número de matrícula"
            mode="outlined"
            value={edicao.matricula}
            maxLength={40}
            autoCapitalize="characters"
            autoCorrect={false}
            disabled={alteracao.isPending}
            onChangeText={(matricula) => setEdicao({ ...edicao, matricula })}
          />
          {!edicao.id ? (
            <>
              <View style={styles.cabecalho}>
                <View style={{ flex: 1 }}>
                  <Text variant="titleMedium">Criar conta de acesso</Text>
                  <Text variant="bodySmall">Permitir que o aluno acesse o TrainiSee.</Text>
                </View>
                <Switch
                  accessibilityLabel="Criar conta de acesso"
                  value={Boolean(edicao.criarAcesso)}
                  disabled={alteracao.isPending}
                  onValueChange={(criarAcesso) => setEdicao({ ...edicao, criarAcesso })}
                />
              </View>
              {edicao.criarAcesso ? (
                <>
                  <TextInput
                    label="E-mail de acesso"
                    mode="outlined"
                    value={edicao.email ?? ""}
                    maxLength={160}
                    autoCapitalize="none"
                    autoCorrect={false}
                    keyboardType="email-address"
                    disabled={alteracao.isPending}
                    onChangeText={(email) => setEdicao({ ...edicao, email })}
                  />
                  <Text variant="bodySmall">O sistema solicitará o envio de um convite por e-mail para o aluno definir sua senha.</Text>
                </>
              ) : null}
            </>
          ) : null}
          {alteracao.error ? (
            <HelperText type="error" accessibilityLiveRegion="polite">{alteracao.error.message}</HelperText>
          ) : null}
          <Button
            mode="contained"
            disabled={alteracao.isPending}
            loading={alteracao.isPending}
            onPress={() => executar({ tipo: "salvar", edicao })}
          >
            {edicao.id ? "Salvar alterações" : edicao.criarAcesso ? "Cadastrar e convidar" : "Cadastrar aluno"}
          </Button>
          <Button disabled={alteracao.isPending} onPress={() => setEdicao(null)}>Cancelar</Button>
        </View>
      </Page>
    );
  }

  const alunos = [...new Map(lista.data?.pages.flatMap((pagina) =>
    pagina.alunos.map((aluno) => [aluno.objectId, aluno] as const))).values()];

  return (
    <View style={[styles.tela, { backgroundColor: colors.background }]}>
      <FlatList
        data={alunos}
        keyExtractor={(aluno) => aluno.objectId}
        contentContainerStyle={styles.conteudo}
        keyboardShouldPersistTaps="handled"
        refreshing={lista.isRefetching && !lista.isFetchingNextPage}
        onRefresh={() => void lista.refetch()}
        ListHeaderComponent={
          <View style={styles.bloco}>
            <View style={styles.cabecalho}>
              {sessao.email ? <Text style={styles.conta}>{sessao.email}</Text> : null}
              {botaoSair}
            </View>
            {mensagemSaida}
            {atalhos}
            <Button
              mode="contained"
              icon="plus"
              disabled={!lista.data || saindo}
              onPress={() => comecarEdicao()}
            >
              Adicionar aluno
            </Button>
            <Searchbar
              placeholder="Buscar por nome ou matrícula"
              accessibilityLabel="Buscar aluno por nome ou matrícula"
              clearAccessibilityLabel="Limpar busca"
              value={textoBusca}
              onChangeText={setTextoBusca}
              autoCapitalize="none"
              autoCorrect={false}
              maxLength={120}
            />
          </View>
        }
        ListEmptyComponent={lista.isPending
          ? <ActivityIndicator accessibilityLabel="Carregando alunos" />
          : lista.isError ? undefined : (
            <Text accessibilityLiveRegion="polite">
              {busca ? "Nenhum aluno corresponde à busca." : "Nenhum aluno cadastrado."}
            </Text>
          )}
        renderItem={({ item }) => (
          <Card mode="outlined" style={{ borderRadius: 12 }}>
            <Card.Content>
              <Text variant="titleMedium">{item.nome || "Aluno sem nome"}</Text>
              <Text variant="bodyMedium">Matrícula {item.matricula || "indisponível"}</Text>
            </Card.Content>
            <Card.Actions style={styles.acoes}>
              <Button disabled={saindo} onPress={() => setVinculo(item)}>Gerenciar acesso</Button>
              <Button disabled={saindo} onPress={() => aoAbrirMatriculas(item.objectId)}>Matrículas</Button>
              <Button
                textColor={colors.error}
                disabled={saindo}
                onPress={() => {
                  alteracao.reset();
                  setExclusao(item);
                }}
              >
                Arquivar
              </Button>
              <Button disabled={saindo} onPress={() => comecarEdicao(item)}>Editar</Button>
            </Card.Actions>
          </Card>
        )}
        ListFooterComponent={lista.isError ? (
          <View style={styles.bloco}>
            <Text accessibilityLiveRegion="polite">{lista.error.message}</Text>
            <Button mode="outlined" onPress={() => void lista.refetch()}>Tentar novamente</Button>
          </View>
        ) : lista.hasNextPage ? (
          <Button
            loading={lista.isFetchingNextPage}
            disabled={lista.isFetching}
            onPress={() => void lista.fetchNextPage()}
          >
            Carregar mais
          </Button>
        ) : undefined}
      />
      {vinculo ? (
        <VinculoConta sessao={sessao} tipo="aluno" registroId={vinculo.objectId} nome={vinculo.nome}
          aoFechar={() => setVinculo(null)} aoExpirar={aoExpirar} />
      ) : null}
      <Portal>
        <Dialog
          visible={Boolean(exclusao)}
          dismissable={!alteracao.isPending}
          dismissableBackButton={!alteracao.isPending}
          onDismiss={() => setExclusao(null)}
        >
          <Dialog.Title>Arquivar aluno?</Dialog.Title>
          <Dialog.Content>
            <Text>O cadastro de {exclusao?.nome || "aluno"} sairá da lista. O histórico será preservado.</Text>
            {alteracao.error ? <HelperText type="error">{alteracao.error.message}</HelperText> : null}
          </Dialog.Content>
          <Dialog.Actions>
            <Button disabled={alteracao.isPending} onPress={() => setExclusao(null)}>Cancelar</Button>
            <Button
              textColor={colors.error}
              disabled={!exclusao || alteracao.isPending}
              loading={alteracao.isPending}
              onPress={() => exclusao && executar({ tipo: "arquivar", aluno: exclusao })}
            >
              Arquivar
            </Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
      <Snackbar visible={Boolean(aviso)} onDismiss={() => setAviso("")}>{aviso}</Snackbar>
    </View>
  );
}

const styles = StyleSheet.create({
  tela: { flex: 1 },
  conteudo: { alignSelf: "center", width: "100%", maxWidth: 720, padding: 20, gap: 12 },
  bloco: { gap: 12 },
  cabecalho: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  conta: { flexShrink: 1 },
  acoes: { flexWrap: "wrap" },
});
