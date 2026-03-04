import { SRSData } from '../firebase/types';

/**
 * Retorna os dados iniciais do SRS para um card novo
 */
export function getInitialSRSData(): Omit<SRSData, 'dueDate'> {
    return {
        easeFactor: 2.5,
        intervalDays: 0,
        repetitions: 0,
    };
}

/**
 * Calcula os novos valores para a repetição espaçada (Algoritmo básico baseado no SuperMemo-2)
 * 
 * @param currentData Dados atuais do SRS
 * @param rating Qualidade da resposta:
 *   0: "Total blackout", falha completa
 *   1: Resposta incorreta, mas lembrou de algo
 *   2: Resposta incorreta, mas lembrou da resposta ao ver
 *   3: Resposta correta, mas com grande dificuldade
 *   4: Resposta correta com hesitação/dificuldade média
 *   5: Resposta correta perfeita/fácil
 */
export function calculateNextReview(
    currentData: Omit<SRSData, 'dueDate'>,
    rating: number
): {
    srs: Omit<SRSData, 'dueDate'>;
    nextIntervalDays: number;
} {
    // Normalizing rating explicitly if we're using a 0-4 scale in UI but formula expects 0-5
    // Assume input rating is 0 to 4 (Péssimo a Ótimo)
    // Map to SM-2 scale (0 to 5) roughly: 0->0, 1->1, 2->3, 3->4, 4->5
    let smRating = rating;
    if (rating === 2) smRating = 3;
    if (rating === 3) smRating = 4;
    if (rating === 4) smRating = 5;

    let { easeFactor, intervalDays, repetitions } = currentData;

    // Se errou (rating < 3 no SM-2), zera o número de repetições
    if (smRating < 3) {
        repetitions = 0;
        intervalDays = 1;
    } else {
        // Acertou
        if (repetitions === 0) {
            intervalDays = 1;
        } else if (repetitions === 1) {
            intervalDays = 6;
        } else {
            intervalDays = Math.round(intervalDays * easeFactor);
        }
        repetitions++;
    }

    // Atualiza o Fator de Facilidade (Ease Factor)
    // Formula: EF' = EF + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    easeFactor = easeFactor + (0.1 - (5 - smRating) * (0.08 + (5 - smRating) * 0.02));

    // EF nunca deve ser menor que 1.3
    if (easeFactor < 1.3) {
        easeFactor = 1.3;
    }

    return {
        srs: {
            easeFactor,
            intervalDays,
            repetitions,
        },
        nextIntervalDays: intervalDays
    };
}
