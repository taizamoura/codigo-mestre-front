<script setup>
import { computed, ref } from "vue";
import { useAuthState } from "src/states/auth";
import GraphView from "src/app/dojo/views/dojo/components/code-analysis/components/GraphView.vue";
const slide = ref("style");
const graph = ref(
  `digraph CFG {
rankdir=LR;
graph [fontsize=8, nodesep=0.1, ranksep=0.1];
node [fontsize=6, width=0.2, height=0.2, shape=ellipse];
edge [fontsize=6, penwidth=2, arrowsize=0.2];
  n0 [label="start", style=filled, fillcolor=lemonchiffon];
  n1 [label="while", style=filled, fillcolor=lemonchiffon];
  n2 [label="if", style=filled, fillcolor=lemonchiffon];
  n3 [label="end", style=filled, fillcolor=lemonchiffon];
  n0 -> n1;
  n1 -> n1;
  n1 -> n2;
  n2 -> n3;
}`
);

const store = useAuthState();

const messageBemVindo = computed(() => {
  if (store.user.sex === "M") {
    return `bem-vindo`;
  }
  return `bem-vinda`;
});
</script>

<template>
  <q-carousel
    v-model="slide"
    transition-prev="scale"
    transition-next="scale"
    swipeable
    animated
    control-color="white"
    control-text-color="primary"
    navigation
    padding
    arrows
    class="bg-white text-black shadow-1 rounded-borders"
  >
    <q-carousel-slide name="style" class="no-wrap no-padding">
      <div
        class="row w-full text-white text-h5 text-bold text-center bg-primary q-pa-sm"
      >
        <div class="col fit">Como usar o sistema 🔍</div>
      </div>

      <div class="row w-full text-left font-style q-pa-lg q-pr-xl">
        <div>
          <span class="text-bold">1. Acesse o Dojo:</span> Vá até a área de
          desenvolvimento chamada Dojo no menu, onde você encontrará a lista de
          desafios disponíveis.
        </div>

        <div>
          <span class="text-bold">2. Escolha um problema:</span> Selecione um
          dos desafios algorítmicos propostos para começar.
        </div>

        <div>
          <span class="text-bold">3. Desenvolva sua solução:</span> Implemente
          sua solução diretamente na interface do sistema.
        </div>

        <div>
          <span class="text-bold">4. Validação funcional:</span> Assim que
          enviar, o sistema irá testar automaticamente se a sua solução funciona
          corretamente com em casos de teste.
        </div>

        <div>
          <span class="text-bold">5. Análise da solução:</span> Se estiver
          correta, o sistema irá mostrar a análise da sua solução: Sua média
          final, detalhada por cada métrica, sua posição no ranking e exibe o
          grafo de fluxo de controle do seu código — além de permitir a
          comparação com soluções de outros usuários.
        </div>
      </div>
    </q-carousel-slide>

    <q-carousel-slide name="metrics" class="no-wrap no-padding">
      <div
        class="row text-white text-h5 text-bold text-center bg-primary q-pa-sm"
      >
        <div class="col fit">Conheça as métricas 🔢</div>
      </div>

      <div class="row column text-left font-style q-pa-lg q-px-xl">
        <div>
          <span class="text-bold">1. Complexidade Ciclomática:</span> Mede a
          quantidade de caminhos independentes no seu código. Ela é calculada a
          partir do grafo de fluxo de controle (CFG), que é uma representação
          gráfica da estrutura do código.
        </div>
        <div class="text-center text-bold text-italic text-h6">
          CC = E - N + 2
        </div>

        <div class="text-bold">Onde:</div>

        <div>
          <span class="text-bold">E =</span> número de arestas (fluxos de
          controle entre blocos de código)
        </div>

        <div>
          <span class="text-bold">N =</span> número de vértices (blocos de
          código)
        </div>

        <div class="text-center">
          <GraphView :graph="graph" />
        </div>
      </div>
    </q-carousel-slide>

    <q-carousel-slide name="metrics-2" class="no-wrap no-padding">
      <div
        class="row text-white text-h5 text-bold text-center bg-primary q-pa-sm"
      >
        <div class="col fit">Conheça as métricas 🔢</div>
      </div>

      <div class="row column text-left font-style q-pa-lg q-px-xl">
        <div>
          <span class="text-bold">2. Comandos de Desvio:</span> Contabiliza
          instruções como if, else, while, for, switch, que alteram o fluxo
          padrão do código.
        </div>

        <div>
          <span class="text-bold">3. Operadores Lógicos:</span> Quantidade de
          &&, ||, !, etc.
        </div>

        <div>
          <span class="text-bold">4. Operadores Comparativos:</span>
          {{ `Contagem de ==, !=, <, >, <=, >=.` }}
        </div>

        <div>
          <span class="text-bold">5. Variáveis Declaradas:</span> Quantidade de
          variáveis declaradas no código.
        </div>

        <div>
          <span class="text-bold">6. Linhas Úteis de Código:</span> Quantidade
          de linhas do código ignorando comentários e linhas em branco.
        </div>

        <div>
          <span class="text-bold">7. Tempo de execução:</span> Tempo que o
          código leva para ser executado pela API do Judge0.
        </div>
      </div>
    </q-carousel-slide>

    <q-carousel-slide name="average" class="no-wrap no-padding">
      <div
        class="row text-white text-h5 text-bold text-center bg-primary q-pa-sm"
      >
        <div class="col fit">Média final 📊</div>
      </div>

      <div class="row column text-left q-pa-lg q-px-xl">
        <div class="font-style">
          <span>A média é uma média ponderada com os seguintes pesos:</span>
        </div>
        <q-markup-table separator="cell" flat bordered class="q-mt-sm" dense>
          <thead>
            <tr class="text-center">
              <th style="white-space: pre-line; font-size: 0.9rem">
                Média = ( Complexidade ciclomática * 7 + Comandos de desvios * 6
                + Operadores lógicos * 5 + Operadores comparativos * 4 +
                Variáveis declaradas * 3 + Linhas úteis  * 2 +
                Tempo de execução (segundos) * 1 ) / 28
              </th>
            </tr>
          </thead>
        </q-markup-table>

        <div class="font-style q-mt-sm">
          Quanto <span class="text-bold">menor</span> essa média,
          <span class="text-bold">melhor</span> sua colocação no ranking.
        </div>

        <div class="font-style q-mt-sm">
          Em caso de empate na média, as métricas com maiores pesos (como
          complexidade ciclomática e comandos de desvio) são usadas como
          critério de desempate no ranking.
        </div>
      </div>
    </q-carousel-slide>

    <q-carousel-slide name="final" class="no-wrap no-padding">
      <div
        class="row column justify-center text-center fit q-pa-lg q-pt-none q-px-xl q-pb-xl"
      >
        <div class="text-h4 text-bold">
          <span>🏆 Torne-se um Mestre do Código</span>
        </div>

        <div class="font-style q-mt-sm">
          A jornada começa agora. Resolva, melhore, aprenda e suba no ranking.
          Cada solução é uma oportunidade de se tornar mais preciso, mais
          eficiente, mais mestre. Seja {{ messageBemVindo }} ao Código Mestre.
          Oss!
        </div>
      </div>
    </q-carousel-slide>
  </q-carousel>
</template>
<style scoped>
.font-style {
  /* font-family: "Roboto", sans-serif; */
  font-size: 16px;
}

.no-padding {
  padding: 0px !important;
}
</style>
