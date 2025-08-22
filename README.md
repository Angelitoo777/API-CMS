<p align="center">
    <img src="https://raw.githubusercontent.com/PKief/vscode-material-icon-theme/ec559a9f6bfd399b82bb44393651661b08aaf7ba/icons/folder-markdown-open.svg" align="center" width="30%">
</p>
<p align="center"><h1 align="center">API-CMS</h1></p>
<p align="center">
	<em><code>❯ Un sistema de gestión de contenido (CMS) basado en API, simple y modular, construido con Node.js, Express y Sequelize.</code></em>
</p>
<p align="center">
	<!-- Shields.io badges disabled, using skill icons. --></p>
<p align="center">Construido con las siguientes herramientas y tecnologías:</p>
<p align="center">
	<a href="https://skillicons.dev">
		<img src="https://skillicons.dev/icons?i=express,md,sequelize,jsonwebtoken,zod">
	</a></p>
<br>

## Tabla de Contenidos

-📍 Descripción General

-👾 Funcionalidades

-📁 Estructura del Proyecto
  - 📂 Índice del Proyecto

-🚀 Empezando
  - ☑️ Prerrequisitos
  - ⚙️ Instalación
  - 🤖 Uso

---

## 📍 Descripción General

<code>❯ API-CMS es una solución CMS "headless" o sin cabeza que proporciona una API RESTful para gestionar contenido de manera flexible. A diferencia de los CMS tradicionales, se enfoca exclusivamente en la capa de datos, permitiendo a los desarrolladores utilizar cualquier tecnología de frontend (como React, Vue o Angular) para consumir el contenido. Es ideal para proyectos que requieren una separación completa entre la lógica del backend y la presentación visual.

</code>

---

## 👾 Funcionalidades

<code>❯ Las funcionalidades clave de este CMS incluyen:

Gestión de Contenido (CRUD): Permite crear, leer, actualizar y eliminar artículos, publicaciones o cualquier tipo de contenido.

Gestión de Usuarios: Módulos para la creación y autenticación de usuarios.

Autenticación Basada en Tokens: Utiliza JSON Web Tokens (JWT) para asegurar las rutas de la API.

Autorización con Roles (Admin): Restringe el acceso a ciertas funcionalidades solo a usuarios con permisos de administrador.

Validación de Datos: Asegura que los datos entrantes cumplan con los formatos y requisitos esperados antes de ser procesados.

Estructura Modular: El código está organizado en carpetas lógicas (controladores, modelos, rutas) para facilitar la escalabilidad y el mantenimiento.</code>

---

## 📁 Estructura del Proyecto

```sh
└── API-CMS/
    ├── README.md
    ├── app.js
    ├── controllers
    │   ├── cms.controller.js
    │   └── users.controller.js
    ├── db
    │   └── mysql.db.js
    ├── middlewares
    │   ├── admin.middleware.js
    │   └── auth.middleware.js
    ├── models
    │   ├── associations.models.js
    │   ├── cms.models.js
    │   └── user.model.js
    ├── package-lock.json
    ├── package.json
    ├── routes
    │   ├── cms.routes.js
    │   └── user.routes.js
    └── validations
        ├── cms.validation.js
        └── user.validations.js
```


### 📂 Índice del Proyecto
<details open>
	<summary><b><code>API-CMS/</code></b></summary>
	<details> <!-- __root__ Submodule -->
		<summary><b>__root__</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/app.js'>app.js</a></b></td>
				<td><code>❯ El punto de entrada principal de la aplicación. Aquí se configura y se inicia el servidor Express.</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/package-lock.json'>package-lock.json</a></b></td>
				<td><code>❯ Registra las versiones exactas de las dependencias instaladas, asegurando que las instalaciones futuras sean consistentes./code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/package.json'>package.json</a></b></td>
				<td><code>❯ Contiene los metadatos del proyecto y las dependencias (por ejemplo, Express y Sequelize), así como los scripts para iniciar y probar la aplicación.</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- middlewares Submodule -->
		<summary><b>middlewares</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/middlewares/auth.middleware.js'>auth.middleware.js</a></b></td>
				<td><code>❯ Un middleware para la autenticación de usuarios. Verifica la validez del token JWT en cada solicitud.</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/middlewares/admin.middleware.js'>admin.middleware.js</a></b></td>
				<td><code>❯ Un middleware de autorización que verifica si el usuario autenticado tiene permisos de administrador.</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- controllers Submodule -->
		<summary><b>controllers</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/controllers/cms.controller.js'>cms.controller.js</a></b></td>
				<td><code>❯ Contiene la lógica para manejar las solicitudes CRUD para el contenido del CMS.</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/controllers/users.controller.js'>users.controller.js</a></b></td>
				<td><code>❯ Contiene la lógica para la gestión de usuarios, incluyendo registro, inicio de sesión y perfiles.</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- models Submodule -->
		<summary><b>models</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/models/user.model.js'>user.model.js</a></b></td>
				<td><code>❯ Define el modelo de datos para la tabla 'Users' utilizando Sequelize.</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/models/cms.models.js'>cms.models.js</a></b></td>
				<td><code>❯ Define el modelo de datos para las publicaciones o el contenido del CMS.</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/models/associations.models.js'>associations.models.js</a></b></td>
				<td><code>❯ Define las relaciones entre los modelos de la base de datos (por ejemplo, un usuario puede tener muchas publicaciones).</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- routes Submodule -->
		<summary><b>routes</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/routes/user.routes.js'>user.routes.js</a></b></td>
				<td><code>❯ Contiene las rutas de la API para las operaciones relacionadas con los usuarios.</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/routes/cms.routes.js'>cms.routes.js</a></b></td>
				<td><code>❯ Contiene las rutas de la API para las operaciones relacionadas con el contenido del CMS.</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- validations Submodule -->
		<summary><b>validations</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/validations/user.validations.js'>user.validations.js</a></b></td>
				<td><code>❯ Define las reglas de validación para los datos de entrada del usuario (por ejemplo, formato de correo electrónico, longitud de contraseña).</code></td>
			</tr>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/validations/cms.validation.js'>cms.validation.js</a></b></td>
				<td><code>❯ Define las reglas de validación para el contenido del CMS.</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
	<details> <!-- db Submodule -->
		<summary><b>db</b></summary>
		<blockquote>
			<table>
			<tr>
				<td><b><a href='https://github.com/Angelitoo777/API-CMS/blob/master/db/mysql.db.js'>mysql.db.js</a></b></td>
				<td><code>❯ Contiene la configuración y la conexión a la base de datos MySQL utilizando Sequelize.</code></td>
			</tr>
			</table>
		</blockquote>
	</details>
</details>

---
## 🚀 Empezando

### ☑️ Prerrequisitos

Antes de empezar con API-CMS, asegúrate de que tu entorno de ejecución cumpla con los siguientes requisitos:

- **Lenguaje de Programación:** JavaScript

- **Gestor de Paquetes:** Npm

- **Base de Datos:** MySQL


### ⚙️ Instalación

Instala API-CMS usando uno de los siguientes métodos:

Construir desde el código fuente:

1. Clona el repositorio de API-CMS:
```sh
❯ git clone https://github.com/Angelitoo777/API-CMS
```

2. Navega al directorio del proyecto:
```sh
❯ cd API-CMS
```

3. Instala las dependencias del proyecto:


**Usando `npm`** &nbsp; [<img align="center" src="https://img.shields.io/badge/npm-CB3837.svg?style={badge_style}&logo=npm&logoColor=white" />](https://www.npmjs.com/)
```sh
❯ npm install
```




### 🤖 Uso
Ejecuta API-CMS usando el siguiente comando:
**Usando `npm`** &nbsp; [<img align="center" src="https://img.shields.io/badge/npm-CB3837.svg?style={badge_style}&logo=npm&logoColor=white" />](https://www.npmjs.com/)

```sh
❯ npm run dev
```
---
