// =============================================================
//  Inventário de Desktops recondicionados – Inforlandia
//  Grupo: ___   Elementos: ____________________________
//  Correr no terminal, dentro desta pasta:  node inventario.js
// =============================================================

const fs = require("fs");

const FICHEIRO_INVENTARIO = "dados/inventario.csv";
const FICHEIRO_EXPORTACAO = "exportacao/kuantokusta.json";
const N_TESTES = 3; // quantos desktops a equipa testa hoje

// Cada desktop é um objeto com estas propriedades:
// { id, marca, modelo, processador, discoGB, grau, preco, stock, estado }

// ------------------------------------------------------------
// PARTE A – Ler o inventário (ficheiro CSV)
// ------------------------------------------------------------

// Lê o ficheiro CSV e devolve uma lista (array) de objetos.
function lerInventario(caminho) {
  const inventario = [];
  const conteudo = fs.readFileSync(caminho, "utf-8");
  const linhas = conteudo.trim().split(/\r?\n/);

  for (let i = 1; i < linhas.length; i++) {
    if (linhas[i].trim() === "") continue;
    const colunas = linhas[i].trim().split(";");
    const equipamento = {
      id: colunas[0],
      marca: colunas[1],
      modelo: colunas[2],
      processador: colunas[3],
      discoGB: Number(colunas[4]),
      grau: colunas[5],
      preco: Number(colunas[6]),
      stock: Number(colunas[7]),
      estado: colunas[8]
    };
    inventario.push(equipamento);
  }
  return inventario;
}

// Já feito: mostra um desktop numa linha da consola.
function mostrarEquipamento(e) {
  console.log(`  ${e.id} | ${e.marca} ${e.modelo} | ${e.processador} | ${e.discoGB} GB | Grau ${e.grau} | ${e.preco} € | stock ${e.stock} | ${e.estado}`);
}

// Já feito: mostra um título e todos os desktops de uma lista.
function mostrarLista(titulo, lista) {
  console.log(`\n${titulo} (${lista.length})`);
  for (let i = 0; i < lista.length; i++) {
    mostrarEquipamento(lista[i]);
  }
}

// ------------------------------------------------------------
// PARTE B – Registar desktops
// ------------------------------------------------------------

// Devolve o desktop com este id, ou null se não existir.
function procurarPorId(inventario, id) {
  for (let i = 0; i < inventario.length; i++) {
    if (inventario[i].id === id) return inventario[i];
  }
  return null;
}

// Acrescenta um desktop novo. Recusa ids repetidos. Devolve true ou false.
function registarEquipamento(inventario, novo) {
  if (procurarPorId(inventario, novo.id) !== null) {
    console.log(`  Erro: o ID ${novo.id} já existe.`);
    return false;
  }
  novo.estado = "Por testar";
  inventario.push(novo);
  return true;
}

// ------------------------------------------------------------
// PARTE C – Pesquisar
// ------------------------------------------------------------

// Devolve os desktops cujo processador contém o texto (sem distinguir maiúsculas).
function pesquisarPorProcessador(inventario, texto) {
  const resultado = [];
  for (let i = 0; i < inventario.length; i++) {
    if (inventario[i].processador.toLowerCase().includes(texto.toLowerCase())) {
      resultado.push(inventario[i]);
    }
  }
  return resultado;
}

// ------------------------------------------------------------
// PARTE D – Ordenar por preço (do mais barato para o mais caro)
// ------------------------------------------------------------

// Ordena uma CÓPIA da lista (a original fica igual) e devolve a cópia.
function ordenarPorPreco(lista) {
  const copia = lista.slice(); // nova lista, mas com os mesmos apontadores
  for (let i = 0; i < copia.length - 1; i++) {
    for (let j = 0; j < copia.length - 1 - i; j++) {
      if (copia[j].preco > copia[j + 1].preco) {
        const aux = copia[j];
        copia[j] = copia[j + 1];
        copia[j + 1] = aux;
      }
    }
  }
  return copia;
}

// ------------------------------------------------------------
// PARTE E – Fila de testes (lista ligada)
// ------------------------------------------------------------
// Cada nó: { equipamento: <apontador para o desktop do inventário>, proximo: <nó seguinte ou null> }

// Já feito: cria uma fila vazia.
function criarFila() {
  return { cabeca: null };
}

// Acrescenta um desktop no FIM da fila.
function entrarNaFila(fila, equipamento) {
  const novo = { equipamento: equipamento, proximo: null };
  if (fila.cabeca === null) {
    fila.cabeca = novo;
  } else {
    let atual = fila.cabeca;
    while (atual.proximo !== null) {
      atual = atual.proximo;
    }
    atual.proximo = novo;
  }
}

// Tira o PRIMEIRO da fila, marca-o como "Pronto" e devolve-o (ou null se a fila estiver vazia).
function tratarProximo(fila) {
  if (fila.cabeca === null) return null;
  const primeiro = fila.cabeca;
  fila.cabeca = primeiro.proximo;
  primeiro.equipamento.estado = "Pronto";
  return primeiro.equipamento;
}

// Mostra a fila assim:  DK-003 → DK-006 → DK-009 → null
function mostrarFila(fila) {
  let texto = "";
  let atual = fila.cabeca;
  while (atual !== null) {
    texto += `${atual.equipamento.id} → `;
    atual = atual.proximo;
  }
  console.log(`\nFila de testes: ${texto}null`);
}

// ------------------------------------------------------------
// PARTE F – Exportar para o marketplace (ficheiro JSON)
// ------------------------------------------------------------

// Grava só os desktops "Pronto" com stock > 0. Devolve quantos exportou.
function exportarMarketplace(caminho, inventario) {
  const produtos = [];
  for (let i = 0; i < inventario.length; i++) {
    const equipamento = inventario[i];
    if (equipamento.estado === "Pronto" && equipamento.stock > 0) {
      produtos.push({
        sku: equipamento.id,
        titulo: `${equipamento.marca} ${equipamento.modelo} ${equipamento.processador} ${equipamento.discoGB}GB`,
        preco: equipamento.preco,
        stock: equipamento.stock
      });
    }
  }
  fs.writeFileSync(caminho, JSON.stringify(produtos, null, 2), "utf-8");
  return produtos.length;
}

// Volta a LER o ficheiro exportado e devolve quantos desktops lá estão.
function verificarExportacao(caminho) {
  const conteudo = fs.readFileSync(caminho, "utf-8");
  const produtos = JSON.parse(conteudo);
  return produtos.length;
}

// ============================================================
// PROGRAMA PRINCIPAL (não é preciso mudar, só completar os 3 desktops novos)
// ============================================================

console.log("=== Inventário de Desktops recondicionados – Inforlandia ===");

// A. Ler o inventário
const inventario = lerInventario(FICHEIRO_INVENTARIO);
console.log(`Desktops lidos do ficheiro: ${inventario.length}`);

// B. Registar 3 desktops novos (escolham modelos reais, por exemplo na EliteDigital)
console.log("\nRegisto de desktops:");
registarEquipamento(inventario, { id: "DK-017", marca: "HP", modelo: "EliteDesk 800 G5 SFF", processador: "i5-9500", discoGB: 512, grau: "A", preco: 329, stock: 2 });
registarEquipamento(inventario, { id: "DK-018", marca: "Dell", modelo: "OptiPlex 7070 SFF", processador: "i5-9500", discoGB: 512, grau: "A", preco: 349, stock: 1 });
registarEquipamento(inventario, { id: "DK-019", marca: "Lenovo", modelo: "ThinkCentre M720q Tiny", processador: "i5-8500T", discoGB: 256, grau: "B", preco: 299, stock: 2 });
// Este tem de ser recusado (o id já existe):
registarEquipamento(inventario, { id: "DK-001", marca: "Teste", modelo: "Repetido", processador: "x", discoGB: 0, grau: "A", preco: 100, stock: 1 });
console.log(`Total no inventário: ${inventario.length}`);

// C. Pesquisar
const resultado = pesquisarPorProcessador(inventario, "i5");
mostrarLista("Desktops com processador i5", resultado);

// C. Apontadores: mudar o preço no resultado da pesquisa...
if (resultado.length > 0) {
  const escolhido = resultado[0];
  escolhido.preco = escolhido.preco - 10;
  const noInventario = procurarPorId(inventario, escolhido.id);
  console.log("\nApontadores:");
  console.log(`  Preço no resultado da pesquisa: ${escolhido.preco} €`);
  console.log(`  Preço no inventário: ${noInventario ? noInventario.preco : "?"} €`);
  console.log(`  É o mesmo objeto? ${escolhido === noInventario}`);
}

// D. Ordenar
const ordenados = ordenarPorPreco(inventario);
mostrarLista("Os 5 desktops mais baratos", ordenados.slice(0, 5));
console.log(`  O inventário original continua a começar em: ${inventario.length > 0 ? inventario[0].id : "?"}`);

// E. Fila de testes (lista ligada)
const fila = criarFila();
for (let i = 0; i < inventario.length; i++) {
  if (inventario[i].estado === "Por testar") {
    entrarNaFila(fila, inventario[i]);
  }
}
mostrarFila(fila);
console.log(`\nA equipa testa ${N_TESTES} desktops:`);
for (let i = 0; i < N_TESTES; i++) {
  const testado = tratarProximo(fila);
  if (testado !== null) {
    console.log(`  Testado: ${testado.id} ${testado.marca} ${testado.modelo} → ${testado.estado}`);
  }
}
mostrarFila(fila);

// F. Exportar e verificar
fs.mkdirSync("exportacao", { recursive: true });
const exportados = exportarMarketplace(FICHEIRO_EXPORTACAO, inventario);
const lidos = verificarExportacao(FICHEIRO_EXPORTACAO);
console.log(`\nExportados para ${FICHEIRO_EXPORTACAO}: ${exportados}`);
console.log(`Lidos de volta do ficheiro: ${lidos}`);
console.log(exportados === lidos && exportados > 0 ? "Exportação verificada ✔" : "Exportação com problemas ✘");
