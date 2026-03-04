import { NextResponse } from 'next/server';

const OLLAMA_URL = process.env.OLLAMA_URL || 'http://localhost:11434';
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || 'llama3.2:1b';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { materialId, text, userId } = body;

        if (!materialId || !text || !userId) {
            return NextResponse.json({ error: 'Missing parameters' }, { status: 400 });
        }

        console.log(`Iniciando processamento via Ollama (${OLLAMA_MODEL}) para o material:`, materialId);

        const prompt = `
Você é um assistente educacional. Sua tarefa é analisar o texto acadêmico/estudantil abaixo e extrair os seguintes itens estritamente no formato JSON fornecido.
O JSON deve conter as seguintes chaves:
1. "summary": Um resumo markdown (usando # para títulos e listas) contendo os principais tópicos.
2. "quiz": Uma array de 3 a 5 objetos contendo "question" (a pergunta), "choices" (array com 4 opções em texto), "answer" (o index de 0 a 3 da opção correta), e "explanation" (explicação curta do motivo).
3. "flashcards": Uma array de 5 a 10 objetos contendo "front" (o conceito/pergunta) e "back" (a definição/resposta), e opcionalmente "tags" (array de strings).

Responda APENAS com o JSON válido, sem nenhum outro texto, markdown blocks ou comentários antes ou depois.

Texto:
"""
${text}
"""
`;

        let aiContent;
        let flashcards;

        try {
            // Chamada para a API do Ollama
            const response = await fetch(`${OLLAMA_URL}/api/generate`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    model: OLLAMA_MODEL,
                    prompt: prompt,
                    stream: false,
                    format: 'json', // Pede para o Ollama retornar num formato JSON parseável
                }),
            });

            if (!response.ok) {
                throw new Error(`Erro na API do Ollama (Status: ${response.status})`);
            }

            const data = await response.json();
            const resultText = data.response;

            // Tenta parsear o resultado
            const parsedResult = JSON.parse(resultText);

            aiContent = {
                summary: parsedResult.summary || "# Resumo não gerado corretamente.",
                quiz: parsedResult.quiz || [],
                model: OLLAMA_MODEL,
                tokensEstimated: Math.round(text.length / 4), // Estimativa simples
            };

            flashcards = parsedResult.flashcards || [];

        } catch (ollamaError) {
            console.error('Falha ao comunicar com Ollama ou parsear JSON:', ollamaError);
            throw new Error('Falha no Ollama. Certifique-se que ele está rodando em http://localhost:11434');
        }

        // Pass the generated data back to the client so it can be saved securely by the authenticated user
        return NextResponse.json({ success: true, aiContent, flashcards });

    } catch (error: any) {
        console.error('LLM Processing Error:', error);

        return NextResponse.json(
            { error: 'Internal server error processing material: ' + error.message },
            { status: 500 }
        );
    }
}
