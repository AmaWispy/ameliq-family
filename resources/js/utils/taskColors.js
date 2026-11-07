export const TASK_COLORS = [
    {
        value: 'red',
        label: 'Красный',
        hex: '#ef4444',
        softHex: '#fef2f2',
        borderHex: '#fca5a5',
        swatch: 'bg-red-500',
        card: 'border-red-300 bg-red-50',
        dot: 'bg-red-500',
    },
    {
        value: 'blue',
        label: 'Голубой',
        hex: '#0ea5e9',
        softHex: '#f0f9ff',
        borderHex: '#7dd3fc',
        swatch: 'bg-sky-500',
        card: 'border-sky-300 bg-sky-50',
        dot: 'bg-sky-500',
    },
    {
        value: 'yellow',
        label: 'Жёлтый',
        hex: '#facc15',
        softHex: '#fefce8',
        borderHex: '#fde047',
        swatch: 'bg-yellow-400',
        card: 'border-yellow-300 bg-yellow-50',
        dot: 'bg-yellow-400',
    },
    {
        value: 'purple',
        label: 'Фиолетовый',
        hex: '#a855f7',
        softHex: '#faf5ff',
        borderHex: '#d8b4fe',
        swatch: 'bg-purple-500',
        card: 'border-purple-300 bg-purple-50',
        dot: 'bg-purple-500',
    },
    {
        value: 'emerald',
        label: 'Изумрудный',
        hex: '#10b981',
        softHex: '#ecfdf5',
        borderHex: '#6ee7b7',
        swatch: 'bg-emerald-500',
        card: 'border-emerald-300 bg-emerald-50',
        dot: 'bg-emerald-500',
    },
    {
        value: 'black',
        label: 'Чёрный',
        hex: '#111827',
        softHex: '#f3f4f6',
        borderHex: '#9ca3af',
        swatch: 'bg-gray-900',
        card: 'border-gray-400 bg-gray-100',
        dot: 'bg-gray-900',
    },
    {
        value: 'pink',
        label: 'Розовый',
        hex: '#ec4899',
        softHex: '#fdf2f8',
        borderHex: '#f9a8d4',
        swatch: 'bg-pink-500',
        card: 'border-pink-300 bg-pink-50',
        dot: 'bg-pink-500',
    },
    {
        value: 'teal',
        label: 'Бирюзовый',
        hex: '#14b8a6',
        softHex: '#f0fdfa',
        borderHex: '#5eead4',
        swatch: 'bg-teal-500',
        card: 'border-teal-300 bg-teal-50',
        dot: 'bg-teal-500',
    },
    {
        value: 'indigo',
        label: 'Индиго',
        hex: '#4f46e5',
        softHex: '#eef2ff',
        borderHex: '#a5b4fc',
        swatch: 'bg-indigo-600',
        card: 'border-indigo-300 bg-indigo-50',
        dot: 'bg-indigo-600',
    },
    {
        value: 'brown',
        label: 'Коричневый',
        hex: '#8b5a3c',
        softHex: '#faf6f1',
        borderHex: '#d4b896',
        swatch: 'bg-[#8b5a3c]',
        card: 'border-[#d4b896] bg-[#faf6f1]',
        dot: 'bg-[#8b5a3c]',
    },
];

export function taskColorMeta(color) {
    return TASK_COLORS.find((item) => item.value === color) ?? null;
}

export function taskCardClass(task) {
    const colorMeta = taskColorMeta(task.color);
    if (colorMeta) {
        return colorMeta.card;
    }
    if (task.is_heavy) {
        return 'border-orange-300 bg-orange-50/60';
    }
    return '';
}

export function taskCardStyle(task) {
    const colorMeta = taskColorMeta(task.color);
    if (!colorMeta) {
        return undefined;
    }

    return {
        backgroundColor: colorMeta.softHex,
        borderColor: colorMeta.borderHex,
    };
}
