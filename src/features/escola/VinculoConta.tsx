import { useMutation } from "@tanstack/react-query";
import { useEffect, useRef, useState } from "react";
import {
  Button,
  Dialog,
  HelperText,
  Portal,
  Text,
  TextInput,
  useTheme,
} from "react-native-paper";
import { sessaoExpirada, type SessaoAlunos } from "../alunos/api";
import { executarFuncaoEscolar } from "./api";

type Props = {
  sessao: SessaoAlunos;
  tipo: "aluno" | "professor";
  registroId: string;
  nome?: string;
  emailInicial?: string;
  aoFechar: () => void;
  aoExpirar: () => Promise<void>;
};

type Operacao = {
  acao: "criar" | "vincular" | "desvincular";
  email: string | null;
};

type Resultado = {
  email: string | null;
  conviteEnviado?: boolean;
  ok?: boolean;
};

export function VinculoConta({
  sessao,
  tipo,
  registroId,
  nome,
  emailInicial,
  aoFechar,
  aoExpirar,
}: Props) {
  const { colors } = useTheme();
  const [email, setEmail] = useState(emailInicial ?? "");
  const [confirmaRemocao, setConfirmaRemocao] = useState(false);
  const bloqueio = useRef(false);

  const alteracao = useMutation({
    mutationFn: ({ acao, email }: Operacao) =>
      executarFuncaoEscolar<Resultado>(
        sessao,
        acao === "criar"
          ? "criarContaEscolar"
          : "vincularContaEscolar",
        { tipo, registroId, email },
      ),
    onSettled() {
      bloqueio.current = false;
    },
  });

  const expirou = sessaoExpirada(alteracao.error);

  useEffect(() => {
    if (expirou) void aoExpirar();
  }, [aoExpirar, expirou]);

  function executar(
    acao: Operacao["acao"],
    endereco: string | null,
  ) {
    if (bloqueio.current) return;

    bloqueio.current = true;
    alteracao.mutate({ acao, email: endereco });
  }

  function mensagemSucesso() {
    const dados = alteracao.data;

    if (alteracao.variables?.acao === "criar") {
      if (dados?.conviteEnviado) {
        return (
          "Conta criada e vinculada com sucesso. " +
          "O envio do convite foi solicitado para " +
          dados.email +
          "."
        );
      }

      return (
        "Conta criada e vinculada com sucesso, " +
        "mas não foi possível solicitar o convite por e-mail. " +
        "Será necessário solicitar a recuperação de senha posteriormente."
      );
    }

    return dados?.email
      ? "Conta vinculada a " + dados.email
      : "Conta desvinculada.";
  }

  return (
    <Portal>
      <Dialog
        visible
        dismissable={!alteracao.isPending}
        dismissableBackButton={!alteracao.isPending}
        onDismiss={aoFechar}
      >
        <Dialog.Title>
          {confirmaRemocao
            ? "Desvincular conta?"
            : "Gerenciar acesso"}
        </Dialog.Title>

        <Dialog.Content>
          {nome ? (
            <Text variant="titleMedium">{nome}</Text>
          ) : null}

          {alteracao.isSuccess ? (
            <Text accessibilityLiveRegion="polite">
              {mensagemSucesso()}
            </Text>
          ) : confirmaRemocao ? (
            <Text>
              O acesso deste cadastro pela conta será revogado.
            </Text>
          ) : (
            <>
              <Text
                variant="bodyMedium"
                style={{ marginTop: 12, marginBottom: 12 }}
              >
                Crie uma nova conta de acesso ou vincule uma
                conta já existente.
              </Text>

              <TextInput
                label="E-mail de acesso"
                mode="outlined"
                value={email}
                onChangeText={setEmail}
                maxLength={160}
                autoCapitalize="none"
                autoCorrect={false}
                keyboardType="email-address"
                disabled={alteracao.isPending}
              />

              <Button
                mode="contained"
                style={{ marginTop: 16 }}
                disabled={!email.trim() || alteracao.isPending}
                loading={
                  alteracao.isPending &&
                  alteracao.variables?.acao === "criar"
                }
                onPress={() =>
                  executar("criar", email.trim())
                }
              >
                Criar acesso
              </Button>

              <HelperText type="info">
                Uma nova conta será criada e o sistema solicitará
                o envio de um convite para definição da senha.
              </HelperText>

              <Button
                mode="outlined"
                disabled={!email.trim() || alteracao.isPending}
                loading={
                  alteracao.isPending &&
                  alteracao.variables?.acao === "vincular"
                }
                onPress={() =>
                  executar("vincular", email.trim())
                }
              >
                Vincular conta existente
              </Button>
            </>
          )}

          {alteracao.error ? (
            <HelperText
              type="error"
              accessibilityLiveRegion="polite"
            >
              {alteracao.error.message}
            </HelperText>
          ) : null}
        </Dialog.Content>

        <Dialog.Actions>
          <Button
            disabled={alteracao.isPending}
            onPress={aoFechar}
          >
            {alteracao.isSuccess ? "Fechar" : "Cancelar"}
          </Button>

          {!alteracao.isSuccess && confirmaRemocao ? (
            <Button
              textColor={colors.error}
              disabled={alteracao.isPending}
              loading={alteracao.isPending}
              onPress={() => executar("desvincular", null)}
            >
              Desvincular
            </Button>
          ) : null}

          {!alteracao.isSuccess && !confirmaRemocao ? (
            <Button
              textColor={colors.error}
              disabled={alteracao.isPending}
              onPress={() => {
                alteracao.reset();
                setConfirmaRemocao(true);
              }}
            >
              Desvincular
            </Button>
          ) : null}
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}