import '../css/app.css';
import './bootstrap';

import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';

const appName = import.meta.env.VITE_APP_NAME || 'Laravel';

createInertiaApp({
    title: (title) => `${title} - ${appName}`,
    resolve: (name) =>
        resolvePageComponent(
            `./Pages/${name}.jsx`,
            import.meta.glob('./Pages/**/*.jsx'),
        ),
    setup({ el, App, props }) {
        const root = createRoot(el);

        root.render(<App {...props} />);
    },
    progress: {
        color: '#4f46e5',
    },
});

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        const hadController = Boolean(navigator.serviceWorker.controller);

        navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' })
            .then((registration) => registration.update())
            .catch((err) => {
                console.log('Service Worker registration failed: ', err);
            });

        navigator.serviceWorker.addEventListener('controllerchange', () => {
            if (hadController) {
                window.location.reload();
            }
        });
    });
}

