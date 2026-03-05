import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray, open } from 'k6/data';

// Abrir CSV de manera segura
const users = new SharedArray('users', function () {
    const csv = open('data/users.csv'); // ruta relativa a la raíz
    if (!csv) {
        throw new Error(
            "ERROR: No se pudo abrir 'data/users.csv'. " +
            "Verifica que el archivo exista y que estés ejecutando k6 desde la raíz del proyecto."
        );
    }
    return csv
        .split('\n')
        .slice(1)
        .map(line => {
            const [user, passwd] = line.split(',');
            return { user, passwd };
        });
});

export const options = {
    scenarios: {
        login_test: {
            executor: 'constant-arrival-rate',
            rate: 20,       // 20 TPS
            timeUnit: '1s',
            duration: '1m',
            preAllocatedVUs: 50,
            maxVUs: 100,
        },
    },
    thresholds: {
        http_req_duration: ['p(95)<1500'],
        http_req_failed: ['rate<0.03'],
    },
};

export default function () {
    const user = users[Math.floor(Math.random() * users.length)];

    const payload = JSON.stringify({
        username: user.user,
        password: user.passwd
    });

    const params = {
        headers: { 'Content-Type': 'application/json' },
    };

    // Cambia esta URL por la de tu CURL
    const res = http.post('https://api.demo.com/login', payload, params);

    check(res, {
        'status is 200': r => r.status === 200,
        'response < 1.5s': r => r.timings.duration < 1500,
    });

    sleep(1);
}