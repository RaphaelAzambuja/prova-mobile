import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  FlatList,
  StyleSheet,
} from "react-native";

export default function GerenciamentoScreen() {
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [valor, setValor] = useState("");

  const [bens, setBens] = useState<any[]>([]);

  const salvarBem = () => {
    if (!nome.trim() || !descricao.trim() || !valor.trim()) {
      alert("Preencha todos os campos");
      return;
    }

    const valorFloat = parseFloat(valor.replace(",", "."));

    if (isNaN(valorFloat)) {
      alert("Digite um valor numérico válido");
      return;
    }

    const novoBem = {
      id: Date.now().toString(),
      nome,
      descricao,
      valor: valorFloat.toFixed(2),
    };

    setBens([...bens, novoBem]);
    setNome("");
    setDescricao("");
    setValor("");
  };

  const excluirBem = (id: string) => {
    setBens(bens.filter((bem) => bem.id !== id));
  };

  const handleValorChange = (text: string) => {
    const formatted = text.replace(/[^0-9,.]/g, "");
    setValor(formatted);
  };

  return (


      <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          style={styles.input}
          placeholder="Nome do bem"
          value={nome}
          onChangeText={setNome}
        />
        <TextInput
          style={styles.input}
          placeholder="Descrição"
          value={descricao}
          onChangeText={setDescricao}
        />
        <TextInput
          style={styles.input}
          placeholder="Valor"
          value={valor}
          keyboardType="numeric"
          onChangeText={handleValorChange}
        />
        <Button title="Salvar" onPress={salvarBem} />
      </View>

      <View style={styles.lista}>
        {bens.length === 0 ? (
          <Text style={styles.msgVazio}>Nenhum bem cadastrado</Text>
        ) : (
          <FlatList
            data={bens}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemTitulo}>{item.nome}</Text>
                  <Text>{item.descricao}</Text>
                  <Text>R$ {item.valor}</Text>
                </View>
                <Button
                  title="Excluir"
                  color="red"
                  onPress={() => excluirBem(item.id)}
                />
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 8,
    backgroundColor: "#f5f5f5",
  },
  form: {
    marginBottom: 16,
    marginTop: 32,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 16,
    marginBottom: 8,
  },
  lista: {
    flex: 1,
  },
  msgVazio: {
    textAlign: "center",
    marginTop: 20,
    color: "#777",
  },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },
  itemTitulo: {
    fontWeight: "bold",
  },
});
