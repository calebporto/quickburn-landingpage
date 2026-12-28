export type RespostaOpcao = {
    opcao: string;
    resposta: string;
};

export function gerarRespostas(values: string[]): RespostaOpcao[] {
    const opcoes: Record<string, RespostaOpcao> = {
        sobrepeso: {
            opcao: "Estou acima do peso ideal",
            resposta: "O QUICK BURN oferece exercícios aeróbicos adaptáveis a diferentes biotipos e níveis de condicionamento, ajudando você a iniciar sua jornada de emagrecimento dando o seu melhor de acordo com aquilo que você suporta."
        },

        tempo: {
            opcao: "Não tenho tempo para treinar",
            resposta: "Com treinos de apenas 10 a 20 minutos, você consegue encaixar a atividade física na sua rotina, mesmo com pouco tempo disponível."
        },

        sedentario: {
            opcao: "Sou sedentário",
            resposta: "As aulas são fáceis e didáticas, permitindo que você comece a desenvolver seu condicionamento físico respeitando seu nível atual."
        },

        dinheiro: {
            opcao: "Não tenho dinheiro para mensalidade de academia",
            resposta: "Você pode treinar em qualquer espaço da sua casa, sem precisar pagar mensalidade de academia ou investir em equipamentos caros por um valor único."
        },

        naogostamusculacao: {
            opcao: "Não gosto de musculação",
            resposta: "O QUICK BURN trabalha com exercícios aeróbicos multiarticulares de alta intensidade, oferecendo uma alternativa à musculação tradicional."
        },

        saude: {
            opcao: "Estou com as taxas alteradas",
            resposta: "O programa combina atividade física e orientações alimentares adaptadas, podendo contribuir para a adoção de hábitos mais saudáveis e, junto com a assistencia médica, proporcionar melhorias significativas na saúde."
        }
    };

    return values
        .map(value => opcoes[value])
        .filter((item): item is RespostaOpcao => item !== undefined);
}