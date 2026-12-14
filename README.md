# Inventário de Desktops Recondicionados — Inforlandia

## Objetivo

Completar o desafio de programação para gerir um inventário de desktops recondicionados, praticando leitura de CSV, registo e pesquisa de objetos, ordenação, lista ligada e exportação JSON.

## Grupo e elementos

- Grupo: PSI_4EH_G1
- Elementos: Angel, Davy , Wamy , Denzel

## Requisitos

- Node.js instalado.
- Não são necessárias dependências externas.

## Como executar

Abra um terminal nesta pasta do projeto e execute:

```bash
node inventario.js
```

O programa lê `dados/inventario.csv` e cria/atualiza `exportação/kuantokusta.json`.

## As seis partes

- **A — Leitura do CSV:** lê as linhas e converte os campos numéricos para `Number`.
- **B — Registo:** procura IDs, recusa duplicados e acrescenta os novos equipamentos.
- **C — Pesquisa e apontadores:** encontra processadores que contêm o texto indicado. O novo array contém referências aos mesmos objetos do inventário; por isso, alterar um equipamento através do resultado altera também o objeto original. Um apontador é a referência que permite aceder a esse mesmo objeto.
- **D — Bubble Sort:** ordena uma cópia por preço usando dois ciclos e uma variável auxiliar para trocar elementos.
- **E — Fila ligada:** mantém os equipamentos por testar em nós ligados por `proximo`. A `cabeca` aponta para o primeiro nó e cada remoção avança a cabeça.
- **F — Exportação JSON:** grava os equipamentos prontos com stock positivo no formato do marketplace e volta a ler o ficheiro para confirmar a quantidade.

## Estrutura

```text
PSI_4EH_G1_Inventario/
├── inventario.js
├── README.md
├── dados/
│   └── inventario.csv
└── exportação/
    └── kuantokusta.json
```

## Saída da execução final

```text
=== Inventário de Desktops recondicionados – Inforlandia ===
Desktops lidos do ficheiro: 16

Registo de desktops:
  Erro: o ID DK-001 já existe.
Total no inventário: 19

Desktops com processador i5 (12)
  DK-001 | HP EliteDesk 800 G3 SFF | i5-6500 | 256 GB | Grau A | 179 € | stock 4 | Pronto
  DK-003 | Lenovo ThinkCentre M710q | i5-7400T | 256 GB | Grau A | 169 € | stock 3 | Por testar
  DK-004 | HP EliteDesk 800 G4 Mini | i5-8500T | 256 GB | Grau B | 219 € | stock 1 | Pronto
  DK-006 | Lenovo ThinkCentre M720s | i5-8400 | 512 GB | Grau A | 229 € | stock 2 | Por testar
  DK-007 | Fujitsu Esprimo D757 | i5-7500 | 256 GB | Grau C | 139 € | stock 0 | Pronto
  DK-008 | HP ProDesk 600 G3 SFF | i5-6500 | 500 GB | Grau B | 149 € | stock 3 | Pronto
  DK-010 | Dell OptiPlex 5060 SFF | i5-8500 | 256 GB | Grau B | 199 € | stock 2 | Pronto
  DK-015 | Dell OptiPlex 3070 SFF | i5-9500 | 512 GB | Grau A | 259 € | stock 3 | Pronto
  DK-016 | Fujitsu Esprimo Q957 | i5-7500T | 256 GB | Grau C | 149 € | stock 1 | Por testar
  DK-017 | HP EliteDesk 800 G5 SFF | i5-9500 | 512 GB | Grau A | 329 € | stock 2 | Por testar
  DK-018 | Dell OptiPlex 7070 SFF | i5-9500 | 512 GB | Grau A | 349 € | stock 1 | Por testar
  DK-019 | Lenovo ThinkCentre M720q Tiny | i5-8500T | 256 GB | Grau B | 299 € | stock 2 | Por testar

Apontadores:
  Preço no resultado da pesquisa: 169 €
  Preço no inventário: 169 €
  É o mesmo objeto? true

Os 5 desktops mais baratos (5)
  DK-013 | Lenovo ThinkCentre M700 | i3-6100 | 128 GB | Grau C | 99 € | stock 6 | Pronto
  DK-005 | Dell OptiPlex 3060 Micro | i3-8100T | 128 GB | Grau C | 119 € | stock 5 | Pronto
  DK-007 | Fujitsu Esprimo D757 | i5-7500 | 256 GB | Grau C | 139 € | stock 0 | Pronto
  DK-008 | HP ProDesk 600 G3 SFF | i5-6500 | 500 GB | Grau B | 149 € | stock 3 | Pronto
  DK-016 | Fujitsu Esprimo Q957 | i5-7500T | 256 GB | Grau C | 149 € | stock 1 | Por testar
  O inventário original continua a começar em: DK-001

Fila de testes: DK-003 → DK-006 → DK-009 → DK-011 → DK-014 → DK-016 → DK-017 → DK-018 → DK-019 → null

A equipa testa 3 desktops:
  Testado: DK-003 Lenovo ThinkCentre M710q → Pronto
  Testado: DK-006 Lenovo ThinkCentre M720s → Pronto
  Testado: DK-009 Lenovo ThinkCentre M920q → Pronto

Fila de testes: DK-011 → DK-014 → DK-016 → DK-017 → DK-018 → DK-019 → null

Exportados para exportacao/kuantokusta.json: 11
Lidos de volta do ficheiro: 11
Exportação verificada ✔
```
