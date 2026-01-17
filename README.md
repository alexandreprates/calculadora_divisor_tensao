# Calculadora de Divisor de Tensao

Aplicacao web simples para calcular a tensao de saida de um divisor de tensao e exibir as faixas de cores dos resistores.

## Funcionalidades
- Calcula Vout a partir de Vin, R1 e R2.
- Aceita valores de resistores com sufixos `k` e `m` (ex.: `4.7k`, `1M`).
- Mostra faixas de cores dos resistores e atualiza o diagrama SVG.
- Permite trocar rapidamente os valores de R1 e R2.

## Como usar
1. Acesse a página [aqui](https://alexandreprates.github.io/calculadora_divisor_tensao/)
2. Informe:
   - `Vin` em volts.
   - `R1` e `R2` em ohms (ex.: `4700`, `4.7k`, `1M`).
3. Clique em **Calcular** para ver `Vout` e as faixas de cores.

## Formula
`Vout = Vin * R2 / (R1 + R2)`

## Estrutura do projeto
- `index.html`: interface e diagrama do circuito.
- `style.css`: estilos da pagina e do resistor.
- `script.js`: logica de calculo, parsing e renderizacao.

## Requisitos
Nenhuma dependencia externa. Basta um navegador moderno.

## Contribuicao
Sugestoes e melhorias sao bem-vindas. Abra uma issue ou um pull request.

## Licenca
MIT.
