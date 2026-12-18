<<<<<<< HEAD
# Astro Starter Kit: Basics

```sh
npm create astro@latest -- --template basics
```

> 🧑‍🚀 **Seasoned astronaut?** Delete this file. Have fun!

## 🚀 Project Structure

Inside of your Astro project, you'll see the following folders and files:

```text
/
├── public/
│   └── favicon.svg
├── src
│   ├── assets
│   │   └── astro.svg
│   ├── components
│   │   └── Welcome.astro
│   ├── layouts
│   │   └── Layout.astro
│   └── pages
│       └── index.astro
└── package.json
```

To learn more about the folder structure of an Astro project, refer to [our guide on project structure](https://docs.astro.build/en/basics/project-structure/).

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 👀 Want to learn more?

Feel free to check [our documentation](https://docs.astro.build) or jump into our [Discord server](https://astro.build/chat).
=======
navidad es una aplicación web de felicitación navideña desarrollada con Astro y React. Su objetivo es transmitir el espíritu de la Navidad mediante un diseño atractivo, colores navideños y elementos interactivos.

La página incluye un mensaje de felicitación, una tarjeta navideña personalizada, una lista de buenos deseos y un árbol de Navidad interactivo.

Tecnologías utilizadas

Astro: framework principal para crear la estructura de la página.

React: utilizado para desarrollar componentes interactivos.

HTML y CSS: para la estructura y el diseño visual.

JavaScript: para gestionar las interacciones.

Componentes utilizados

Layout.astro: Diseño general de la aplicación.

Header.astro: Cabecera y navegación.

Arbol.astro: Sección principal de bienvenida.

Card.astro: Tarjeta con el mensaje de felicitación.

Deseos.astro: Lista de buenos deseos navideños.

Footer.astro: Pie de página.

Arbol.jsx: Árbol de Navidad interactivo desarrollado con React.

El componente Arbol.jsx utiliza el estado de React (useState) para permitir la interacción con las luces, la nieve y el regalo.

Además, se utiliza la directiva client:load de Astro para cargar el componente React en el navegador y permitir su funcionamiento interactivo.

Instalación y ejecución

1. Requisitos previos

Es necesario tener instalado:

Node.js.

npm.

2. Instalar las dependencias

Abre una terminal en la carpeta del proyecto y ejecuta:

npm install

3. Iniciar el servidor de desarrollo

Ejecuta el siguiente comando:

npm run dev

4. Abrir la aplicación

Cuando el servidor esté iniciado, abre en el navegador la siguiente dirección:

http://localhost:4321/

Para detener el servidor, pulsa Ctrl + C en la terminal.

Estructura del proyecto

christmas-magic/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── Header.astro
│   │   ├── Arbol.astro
│   │   ├── Card.astro
│   │   ├── Deseos.astro
│   │   ├── Footer.astro
│   │   └── Arbol.jsx
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   └── index.astro
│   └── styles/
│       └── global.css
├── package.json
└── README.md

Características principales

Diseño navideño con colores verde, rojo y dorado.

Mensaje de felicitación de Navidad.

Tarjeta navideña personalizable mediante props.

Árbol de Navidad interactivo con React.

Efectos e interacciones en los elementos navideños.

Diseño adaptable a móviles, tablets y ordenadores.

Componentes organizados y reutilizables.
>>>>>>> f530c92d90c249af5311cb7fffce84174ba0fec7
