Comandos Usados
npm init -y
---> Crea el archivo package.json para iniciar la configuracion del proyecto.

npm install express mysql2 body-parser cors
---> Instala las herramientas: Express (para el servidor), mysql2 (para conectar la base de datos),
body-parser (para leer los datos del formulario) y cors (para dar permisos de conexion).

node server.js
---> Enciende el servidor para que empiece a funcionar en el localhost.

Como configurar la Base de Datos en Laragon
Sigue esta ruta para crear la base de datos y la tabla:

Abrir Laragon ---> Clic en Iniciar Todo ---> Clic en el boton Base de datos (se abre HeidiSQL)
---> Clic en Abrir (entra con usuario root) ---> Ir a la pestana Consulta --->
Pegar el codigo SQL ---> Apretar F9 (o el boton de Play) para ejecutar.

Codigo SQL utilizado:  

SQL
CREATE DATABASE formularioDB;
USE formularioDB;

CREATE TABLE contactos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    mensaje TEXT NOT NULL
);
