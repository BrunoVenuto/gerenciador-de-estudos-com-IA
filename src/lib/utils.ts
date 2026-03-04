/**
 * Utilitários gerais da aplicação
 */

/**
 * Formata uma data no padrão brasileiro
 * @param date - Data a ser formatada
 * @returns String formatada (dd/mm/yyyy)
 */
export function formatDate(date: Date): string {
    if (!date) return '';

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();

    return `${day}/${month}/${year}`;
}

/**
 * Formata uma data com hora
 * @param date - Data a ser formatada
 * @returns String formatada (dd/mm/yyyy HH:mm)
 */
export function formatDateWithTime(date: Date): string {
    if (!date) return '';

    const dateStr = formatDate(date);
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');

    return `${dateStr} ${hours}:${minutes}`;
}

/**
 * Calcula o tempo decorrido desde uma data (ex: "há 2 horas")
 * @param date - Data de referência
 * @returns String formatada (tempo relativo)
 */
export function timeAgo(date: Date): string {
    if (!date) return '';

    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);
    const diffWeeks = Math.floor(diffDays / 7);
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffSecs < 60) return 'agora mesmo';
    if (diffMins < 60) return `há ${diffMins} minuto${diffMins > 1 ? 's' : ''}`;
    if (diffHours < 24) return `há ${diffHours} hora${diffHours > 1 ? 's' : ''}`;
    if (diffDays < 7) return `há ${diffDays} dia${diffDays > 1 ? 's' : ''}`;
    if (diffWeeks < 4) return `há ${diffWeeks} semana${diffWeeks > 1 ? 's' : ''}`;
    if (diffMonths < 12) return `há ${diffMonths} mês${diffMonths > 1 ? 'es' : ''}`;
    return `há ${diffYears} ano${diffYears > 1 ? 's' : ''}`;
}

/**
 * Formata um número de bytes para formato legível (KB, MB, GB)
 * @param bytes - Número de bytes
 * @returns String formatada
 */
export function formatBytes(bytes: number): string {
    if (!bytes) return '0 B';

    const units = ['B', 'KB', 'MB', 'GB', 'TB'];
    let size = bytes;
    let unitIndex = 0;

    while (size >= 1024 && unitIndex < units.length - 1) {
        size /= 1024;
        unitIndex++;
    }

    return `${size.toFixed(2)} ${units[unitIndex]}`;
}

/**
 * Gera um ID único (UUID v4)
 * @returns String com UUID
 */
export function generateId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
        const r = (Math.random() * 16) | 0;
        const v = c === 'x' ? r : (r & 0x3) | 0x8;
        return v.toString(16);
    });
}

/**
 * Valida um email
 * @param email - Email a validar
 * @returns true se válido, false caso contrário
 */
export function isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Valida uma senha (mínimo 8 caracteres, 1 maiúscula, 1 número)
 * @param password - Senha a validar
 * @returns true se válida, false caso contrário
 */
export function isStrongPassword(password: string): boolean {
    const strongRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.{8,})/;
    return strongRegex.test(password);
}

/**
 * Trunca um texto para um máximo de caracteres
 * @param text - Texto a truncar
 * @param maxLength - Comprimento máximo
 * @returns Texto truncado com "..." no final
 */
export function truncate(text: string, maxLength: number): string {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return `${text.slice(0, maxLength)}...`;
}

/**
 * Capitaliza a primeira letra de uma string
 * @param text - Texto a capitalizar
 * @returns Texto capitalizado
 */
export function capitalize(text: string): string {
    if (!text) return '';
    return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Converte texto para slug (URL-friendly)
 * @param text - Texto a converter
 * @returns Slug formatado
 */
export function slugify(text: string): string {
    if (!text) return '';
    return text
        .toLowerCase()
        .trim()
        .replace(/[^\w\s-]/g, '')
        .replace(/[\s_-]+/g, '-')
        .replace(/^-+|-+$/g, '');
}

/**
 * Copia texto para a área de transferência
 * @param text - Texto a copiar
 * @returns Promise que resolve quando copiado
 */
export async function copyToClipboard(text: string): Promise<void> {
    try {
        await navigator.clipboard.writeText(text);
    } catch (err) {
        console.error('Falha ao copiar:', err);
        throw err;
    }
}

/**
 * Debounce - aguarda X ms antes de executar função
 * @param func - Função a executar
 * @param delay - Delay em ms
 * @returns Função debounced
 */
export function debounce<T extends (...args: any[]) => any>(
    func: T,
    delay: number
): (...args: Parameters<T>) => void {
    let timeoutId: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

/**
 * Throttle - executa função no máximo 1 vez a cada X ms
 * @param func - Função a executar
 * @param limit - Limite em ms
 * @returns Função throttled
 */
export function throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
): (...args: Parameters<T>) => void {
    let lastCall = 0;
    return (...args: Parameters<T>) => {
        const now = Date.now();
        if (now - lastCall >= limit) {
            lastCall = now;
            func(...args);
        }
    };
}

/**
 * Aguarda X ms (para uso com async/await)
 * @param ms - Milissegundos a aguardar
 * @returns Promise
 */
export function delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Combina classes CSS condicionalmente
 * @param classes - Classes a combinar
 * @returns String com classes
 */
export function cn(...classes: (string | false | null | undefined)[]): string {
    return classes.filter(Boolean).join(' ');
}

/**
 * Valida CPF
 * @param cpf - CPF a validar (com ou sem máscara)
 * @returns true se válido
 */
export function isValidCPF(cpf: string): boolean {
    const cleanCPF = cpf.replace(/\D/g, '');

    if (cleanCPF.length !== 11) return false;
    if (/^(\d)\1{10}$/.test(cleanCPF)) return false;

    let sum = 0;
    let remainder = 0;

    for (let i = 1; i <= 9; i++) {
        sum += parseInt(cleanCPF.substring(i - 1, i)) * (11 - i);
    }

    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.substring(9, 10))) return false;

    sum = 0;
    for (let i = 1; i <= 10; i++) {
        sum += parseInt(cleanCPF.substring(i - 1, i)) * (12 - i);
    }

    remainder = (sum * 10) % 11;
    if (remainder === 10 || remainder === 11) remainder = 0;
    if (remainder !== parseInt(cleanCPF.substring(10, 11))) return false;

    return true;
}

/**
 * Formata CPF com máscara
 * @param cpf - CPF sem máscara
 * @returns CPF formatado (XXX.XXX.XXX-XX)
 */
export function formatCPF(cpf: string): string {
    const cleanCPF = cpf.replace(/\D/g, '');
    return cleanCPF.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

/**
 * Formata telefone com máscara
 * @param phone - Telefone sem máscara
 * @returns Telefone formatado ((XX) XXXXX-XXXX)
 */
export function formatPhone(phone: string): string {
    const cleanPhone = phone.replace(/\D/g, '');
    const formatted = cleanPhone.replace(
        /(\d{2})(\d{4,5})(\d{4})/,
        '($1) $2-$3'
    );
    return formatted;
}

/**
 * Formata valor monetário em Real
 * @param value - Valor numérico
 * @returns Valor formatado (R$ 1.234,56)
 */
export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
}

/**
 * Formata percentual
 * @param value - Valor entre 0 e 1 ou 0 e 100
 * @param decimals - Casas decimais
 * @returns Percentual formatado
 */
export function formatPercentage(value: number, decimals: number = 2): string {
    const percentage = value > 1 ? value : value * 100;
    return `${percentage.toFixed(decimals)}%`;
}

/**
 * Converte Markdown para HTML simples
 * @param markdown - Texto em Markdown
 * @returns HTML simples
 */
export function markdownToHtml(markdown: string): string {
    return markdown
        .replace(/^### (.*$)/gim, '<h3>$1</h3>')
        .replace(/^## (.*$)/gim, '<h2>$1</h2>')
        .replace(/^# (.*$)/gim, '<h1>$1</h1>')
        .replace(/\*\*(.*?)\*\*/gim, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/gim, '<em>$1</em>')
        .replace(/\n/gim, '<br/>');
}

/**
 * Mescla objetos profundamente
 * @param target - Objeto alvo
 * @param source - Objeto de origem
 * @returns Objeto mesclado
 */
export function deepMerge<T>(target: T, source: Partial<T>): T {
    const output = { ...target };

    for (const key in source) {
        if (source.hasOwnProperty(key)) {
            const sourceValue = source[key];
            const targetValue = target[key];

            if (
                sourceValue &&
                typeof sourceValue === 'object' &&
                !Array.isArray(sourceValue) &&
                targetValue &&
                typeof targetValue === 'object'
            ) {
                output[key] = deepMerge(targetValue, sourceValue);
            } else {
                output[key] = sourceValue as any;
            }
        }
    }

    return output;
}

/**
 * Remove duplicatas de um array
 * @param array - Array original
 * @param key - Chave para comparação (opcional)
 * @returns Array sem duplicatas
 */
export function removeDuplicates<T>(
    array: T[],
    key?: keyof T
): T[] {
    if (key) {
        return array.filter(
            (obj, index, self) =>
                index === self.findIndex((item) => item[key] === obj[key])
        );
    }
    return [...new Set(array)];
}

/**
 * Ordena um array de objetos por propriedade
 * @param array - Array a ordenar
 * @param key - Chave para ordenação
 * @param order - 'asc' ou 'desc'
 * @returns Array ordenado
 */
export function sortBy<T>(
    array: T[],
    key: keyof T,
    order: 'asc' | 'desc' = 'asc'
): T[] {
    const sorted = [...array].sort((a, b) => {
        if (a[key] < b[key]) return order === 'asc' ? -1 : 1;
        if (a[key] > b[key]) return order === 'asc' ? 1 : -1;
        return 0;
    });
    return sorted;
}

/**
 * Agrupa um array de objetos por uma propriedade
 * @param array - Array a agrupar
 * @param key - Chave para agrupamento
 * @returns Objeto com arrays agrupados
 */
export function groupBy<T>(
    array: T[],
    key: keyof T
): Record<string, T[]> {
    return array.reduce(
        (acc, obj) => {
            const groupKey = String(obj[key]);
            if (!acc[groupKey]) {
                acc[groupKey] = [];
            }
            acc[groupKey].push(obj);
            return acc;
        },
        {} as Record<string, T[]>
    );
}

/**
 * Obtém valor aninhado seguramente de um objeto
 * @param obj - Objeto
 * @param path - Caminho do valor (ex: 'user.profile.name')
 * @returns Valor ou undefined
 */
export function getNestedValue(obj: any, path: string): any {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
}

/**
 * Define valor aninhado em um objeto
 * @param obj - Objeto
 * @param path - Caminho do valor
 * @param value - Valor a definir
 */
export function setNestedValue(obj: any, path: string, value: any): void {
    const keys = path.split('.');
    const lastKey = keys.pop();

    if (!lastKey) return;

    let current = obj;
    for (const key of keys) {
        if (!current[key]) {
            current[key] = {};
        }
        current = current[key];
    }

    current[lastKey] = value;
}