import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import axios from 'axios';
import { useEffect, useRef, useState } from 'react';

const today = new Date().toISOString().split('T')[0];

export default function Create({ categories }) {
    const { data, setData, post, processing, errors } = useForm({
        expense_category_id: '',
        spent_on: today,
        amount: '',
        note: '',
    });
    const [checking, setChecking] = useState(false);
    const [matches, setMatches] = useState([]);
    const [periodLabel, setPeriodLabel] = useState('');
    const [checkError, setCheckError] = useState('');
    const requestId = useRef(0);

    const amountReady = data.amount !== '' && Number(data.amount) >= 0.01;
    const canCheck = Boolean(data.expense_category_id) && amountReady && Boolean(data.spent_on);

    useEffect(() => {
        if (!canCheck) {
            requestId.current += 1;
            setChecking(false);
            setMatches([]);
            setPeriodLabel('');
            setCheckError('');
            return undefined;
        }

        const currentRequest = requestId.current + 1;
        requestId.current = currentRequest;
        setChecking(true);
        setCheckError('');

        const timer = window.setTimeout(() => {
            axios
                .get(route('expenses.duplicates'), {
                    params: {
                        expense_category_id: data.expense_category_id,
                        amount: data.amount,
                        spent_on: data.spent_on,
                    },
                })
                .then((response) => {
                    if (requestId.current !== currentRequest) {
                        return;
                    }

                    setMatches(response.data.matches ?? []);
                    setPeriodLabel(
                        [response.data.period_start, response.data.period_end].filter(Boolean).join(' — '),
                    );
                })
                .catch(() => {
                    if (requestId.current !== currentRequest) {
                        return;
                    }

                    setMatches([]);
                    setPeriodLabel('');
                    setCheckError('Не удалось проверить похожие расходы.');
                })
                .finally(() => {
                    if (requestId.current === currentRequest) {
                        setChecking(false);
                    }
                });
        }, 300);

        return () => {
            window.clearTimeout(timer);
            requestId.current += 1;
        };
    }, [canCheck, data.expense_category_id, data.amount, data.spent_on]);

    const submit = (e) => {
        e.preventDefault();
        if (checking) {
            return;
        }
        post(route('expenses.store'));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-semibold leading-tight text-gray-800">Новый расход</h2>}
        >
            <Head title="Новый расход" />

            <div className="py-8">
                <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
                    <div className="rounded-lg bg-white p-6 shadow-sm">
                        <form onSubmit={submit} className="grid gap-4 md:grid-cols-2">
                            <div>
                                <InputLabel htmlFor="expense_category_id" value="Категория" />
                                <select
                                    id="expense_category_id"
                                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                    value={data.expense_category_id}
                                    onChange={(e) => setData('expense_category_id', e.target.value)}
                                >
                                    <option value="">Выберите категорию</option>
                                    {categories.map((category) => (
                                        <option key={category.id} value={category.id}>
                                            {category.name}
                                        </option>
                                    ))}
                                </select>
                                <InputError message={errors.expense_category_id} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel htmlFor="spent_on" value="Дата" />
                                <TextInput
                                    id="spent_on"
                                    type="date"
                                    className="mt-1 block w-full"
                                    value={data.spent_on}
                                    onChange={(e) => setData('spent_on', e.target.value)}
                                />
                                <InputError message={errors.spent_on} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel htmlFor="amount" value="Сумма" />
                                <TextInput
                                    id="amount"
                                    type="number"
                                    step="0.01"
                                    className="mt-1 block w-full"
                                    value={data.amount}
                                    onChange={(e) => setData('amount', e.target.value)}
                                />
                                <InputError message={errors.amount} className="mt-1" />
                            </div>
                            <div>
                                <InputLabel htmlFor="note" value="Комментарий" />
                                <TextInput
                                    id="note"
                                    className="mt-1 block w-full"
                                    value={data.note}
                                    onChange={(e) => setData('note', e.target.value)}
                                />
                                <InputError message={errors.note} className="mt-1" />
                            </div>
                            {checking ? (
                                <p className="text-sm text-gray-500 md:col-span-2">Проверяем похожие расходы…</p>
                            ) : null}
                            {checkError ? (
                                <p className="text-sm text-red-600 md:col-span-2">{checkError}</p>
                            ) : null}
                            {matches.length > 0 ? (
                                <div className="rounded-md border border-amber-200 bg-amber-50 p-3 md:col-span-2">
                                    <p className="text-sm font-medium text-amber-900">
                                        В периоде {periodLabel} уже есть расход с такой суммой в этой категории
                                    </p>
                                    <ul className="mt-2 space-y-1 text-sm text-amber-900">
                                        {matches.map((match) => (
                                            <li key={match.id}>
                                                {match.spent_on} · {Number(match.amount).toFixed(2)}
                                                {match.note ? ` · ${match.note}` : ''}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : null}
                            <div className="flex items-center gap-2 md:col-span-2">
                                <PrimaryButton disabled={processing || checking}>Создать</PrimaryButton>
                                <Link href={route('expenses.index')} className="rounded-md border px-3 py-2 text-sm">
                                    Назад
                                </Link>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
