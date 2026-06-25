# Sistema de Gestión de Beneficiarios – Proyecto Web CRUD

## Descripción del Proyecto

Este proyecto corresponde al desarrollo de una aplicación web orientada a la gestión de información de beneficiarios mediante operaciones CRUD (**Crear, Consultar, Actualizar y Eliminar registros**).

La aplicación permite administrar diferentes tablas de la base de datos mediante una interfaz gráfica desarrollada con **Next.js**, conectada a una base de datos **MySQL**.

Durante el desarrollo se implementaron rutas API, componentes reutilizables, conexión a base de datos y operaciones completas de persistencia de información.

---

# Objetivo General

Desarrollar una aplicación web que permita administrar información almacenada en una base de datos mediante operaciones CRUD usando tecnologías modernas de desarrollo web.

---

# Objetivos Específicos

* Crear interfaces para visualizar registros almacenados.
* Implementar formularios para insertar nuevos datos.
* Permitir la actualización de registros existentes.
* Implementar eliminación de información.
* Conectar el sistema con una base de datos MySQL.
* Aplicar arquitectura basada en rutas API.

---

# Tecnologías Utilizadas

| Tecnología  | Uso                          |
| ----------- | ---------------------------- |
| Next.js     | Framework Frontend y Backend |
| React       | Componentes                  |
| MySQL       | Base de datos                |
| Railway     | Hosting Base de Datos        |
| DBeaver     | Administración BD            |
| CSS Modules | Diseño interfaz              |
| JavaScript  | Lógica del sistema           |

---

# Estructura del Proyecto

(Insertar imagen de la estructura del proyecto)

![Estructura Proyecto](./screenshots/estructura-proyecto.png)


---

# Diseño de Base de Datos

(Insertar imagen del modelo o tablas)

![Base de Datos](./screenshots/base-datos.png)

Tablas implementadas:

### Localidad

| Campo        |
| ------------ |
| Id_Localidad |
| Localidad    |

### Modalidad

| Campo          |
| -------------- |
| ID_MODALIDAD   |
| MODALIDADCORTE |

### Etnia

| Campo        |
| ------------ |
| ETNIA_ID     |
| GRUPO_ETNICO |

### Universidad

| Campo              |
| ------------------ |
| CODIGO_SNIES       |
| NOMBRE_INSTITUCION |

---

# Funcionalidades Implementadas

## Consultas (READ)

✔ Consultar Localidades
✔ Consultar Modalidades
✔ Consultar Universidades
✔ Consultar Etnias

---

## Inserciones (INSERT)

✔ Crear Modalidades
✔ Crear Universidades
✔ Crear Localidades
✔ Crear Etnias

---

## Actualizaciones (UPDATE)

✔ Actualizar Localidades
✔ Actualizar Etnias
✔ Actualizar Modalidades
✔ Actualizar Universidades

---

## Eliminaciones (DELETE)

✔ Eliminar Modalidades
✔ Eliminar Universidades
✔ Eliminar Etnias
✔ Eliminar Localidades

---

# Evidencias del Sistema

## Página Principal

![Inicio](./screenshots/inicio.png)

---

## Vista Localidades

![Localidades](./screenshots/localidades.png)

---

## Vista Modalidades

![Modalidades](./screenshots/modalidades.png)

---

## Vista Etnias

![Etnias](./screenshots/etnias.png)

---

## Vista Universidades

![Universidades](./screenshots/universidades.png)

---

# Instalación del Proyecto

Clonar repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Instalar dependencias:

```bash
npm install
```

Ejecutar:

```bash
npm run dev
```

Abrir navegador:

```plaintext
http://localhost:3000
```

---

# Resultados Obtenidos

Se logró construir una aplicación funcional conectada a una base de datos relacional que permite administrar registros mediante operaciones CRUD completas.

La interfaz desarrollada facilita la interacción con los datos y demuestra el funcionamiento de consultas, inserciones, actualizaciones y eliminaciones desde una aplicación web moderna.

---

# Conclusión

El desarrollo de este proyecto permitió aplicar conocimientos relacionados con desarrollo web, conexión a bases de datos y construcción de interfaces dinámicas.

Se fortalecieron habilidades en el uso de **Next.js**, creación de rutas API, consumo de servicios y administración de información almacenada en **MySQL**.

Además, se comprendió la importancia de mantener una estructura organizada del proyecto y de implementar operaciones CRUD como base para sistemas de información más complejos.

---

# Autor

**Nombre:** Denis Yuliet Morales Diaz
**Programa:** Análisis y Desarrollo de Software
