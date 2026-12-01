import { ActivityIndicator } from "react-native-paper";
import { Page } from "../components/Page";
import { AcessoEscolar } from "../features/escola/AcessoEscolar";

export default function Login() {
  return (
    <AcessoEscolar titulo="Bem-vindo!">
      {() => <Page><ActivityIndicator accessibilityLabel="Abrindo aplicativo" /></Page>}
    </AcessoEscolar>
  );
}
