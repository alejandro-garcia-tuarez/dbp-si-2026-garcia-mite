# Desarrollo Basado en Plataformas

## Información académica

- Universidad: Universidad Técnica de Manabí.
- Carrera: Ingeniería de Software.
- Asignatura: Desarrollo Basado en Plataformas.
- Docente: Ing. Tatiana Zambrano.


## Descripción

Repositorio colaborativo de prácticas de la asignatura
Desarrollo Basado en Plataformas de la Universidad Técnica
de Manabí.

## Integrantes

- Alejandro García - GitHub: alejandro-garcia-tuarez
- Leandro Mite - GitHub: leandromite-07

## Objetivo

Aplicar el control de versiones con Git y GitHub mediante
el desarrollo colaborativo de proyectos de software.

## Práctica Clase 10 - API REST

Desarrollo de una aplicación web de registro y consulta
de usuarios mediante una arquitectura cliente-servidor.

Cada integrante desarrolló su propia aplicación completa,
incluyendo frontend, backend y base de datos.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript
- Node.js
- Express
- SQLite3
- bcryptjs
- Git y GitHub

## Estructura del repositorio

- garcia/clase10-mi-primer-backend/
- mite/clase10-mi-primer-backend/

## Funcionalidades

- Registro de usuarios.
- Consulta de usuarios registrados.
- Validación de campos obligatorios.
- Validación de correos duplicados.
- Protección de contraseñas mediante hashing.
- Persistencia de datos en SQLite.

## Endpoints de la API REST

| Método | Endpoint | Descripción |
|---|---|---|
| GET | /api/mensaje | Comprobar la API |
| POST | /api/usuarios | Registrar usuarios |
| GET | /api/usuarios | Listar usuarios |

## Instalación y ejecución

1. Clonar el repositorio:

   git clone https://github.com/alejandro-garcia-tuarez/dbp-si-2026-garcia-mite.git

2. Ingresar a la carpeta del proyecto de cualquiera
   de los integrantes.

3. Instalar las dependencias:

   npm install

4. Iniciar el servidor:

   node server.js

5. Abrir en el navegador:

   http://localhost:3000

La base de datos usuarios.db se genera automáticamente.

## Trabajo colaborativo

Cada integrante desarrolló su aplicación de manera
individual dentro de un repositorio compartido,
utilizando commits descriptivos para registrar sus avances.
