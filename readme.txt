PRUEBA DE PERFORMANCE LOGIN API

Tecnologías utilizadas
- K6 version 0.48
- NodeJS 18 (opcional)
- Sistema operativo Windows 10

API utilizada
https://fakestoreapi.com/auth/login

Estructura del proyecto

performance-login-test
data/users.csv
scripts/login-test.js
reports/
readme.txt
conclusiones.txt


PASOS PARA EJECUTAR

1. Instalar K6

Windows
choco install k6

Mac
brew install k6

Linux
sudo apt install k6


2. Clonar repositorio

git clone <repositorio>

3. Entrar al proyecto

cd performance-login-test

4. Ejecutar prueba

k6 run scripts/login-test.js


5. Generar reporte

k6 run scripts/login-test.js --summary-export=reports/textSummary.json


La prueba ejecutará múltiples usuarios virtuales realizando login contra la API.
Se validará que el tiempo de respuesta sea menor a 1.5 segundos y la tasa de error menor al 3%.