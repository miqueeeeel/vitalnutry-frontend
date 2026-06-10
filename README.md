# 🍽️ Recipe Deals — Frontend

Aplicación web desarrollada con **Angular 19** para la gestión y visualización de recetas, planificación de comidas y consulta nutricional. Consume la API REST [`api-nutricion`](../back-project/api-nutricion/README.md).
<img width="1334" height="896" alt="image" src="https://github.com/user-attachments/assets/e9df0202-7f23-465d-85d8-db1070b8c3e9" />

---

## 🛠️ Stack Tecnológico

| Tecnología              | Versión   | Descripción                             |
|-------------------------|-----------|-----------------------------------------|
| **Angular**             | ^19.0.6   | Framework frontend principal            |
| **Angular Material**    | ^19.2.18  | Componentes UI accesibles               |
| **Angular CDK**         | ^19.2.18  | Primitivas de interacción UI            |
| **Bootstrap**           | ^5.3.6    | Sistema de grillas y estilos base       |
| **ngx-bootstrap**       | ^19.0.2   | Componentes Bootstrap para Angular      |
| **Font Awesome**        | ^6.7.2    | Librería de iconos                      |
| **ApexCharts**          | ^4.7.0    | Gráficos y visualización de datos       |
| **ng-apexcharts**       | ^1.15.0   | Wrapper Angular de ApexCharts           |
| **crypto-js**           | ^4.2.0    | Utilidades criptográficas               |
| **TypeScript**          | ^5.6.3    | Lenguaje de programación                |

---

## 📁 Estructura del Proyecto

```
src/
├── index.html                   # HTML raíz de la SPA
├── main.ts                      # Punto de entrada Angular
├── global_styles.css            # Estilos globales de la aplicación
├── custom-theme.scss            # Tema personalizado Angular Material
├── environments/                # Variables de entorno (dev/prod)
└── app/
    ├── app.routes.ts            # Definición de rutas
    ├── app.config.ts            # Configuración de la aplicación
    ├── components/              # Componentes de la UI
    │   ├── home/                # Página principal
    │   ├── header/              # Barra de navegación
    │   ├── footer/              # Pie de página
    │   ├── login/               # Formulario de inicio de sesión
    │   ├── registro/            # Formulario de registro
    │   ├── recipe-list/         # Listado de recetas
    │   ├── recipe-detail/       # Detalle de una receta
    │   ├── recipe-form/         # Formulario para crear/editar receta
    │   ├── crear-receta/        # Vista de creación de receta
    │   ├── grupos/              # Grupos alimenticios
    │   ├── recetas/             # Vista de recetas
    │   └── buscar-alimentos/    # Buscador de alimentos
    ├── models/                  # Interfaces y modelos de datos
    │   ├── receta.model.ts
    │   ├── Ingrediente.model.ts
    │   ├── Info-nutricional.interface.ts
    │   ├── InformacionNutricionalRecetas.interface.ts
    │   ├── recetaIngredientes.interface.ts
    │   ├── categorias.interface.ts
    │   └── usuario.interface.ts
    ├── services/                # Servicios HTTP (comunicación con la API)
    │   ├── receta.service.ts
    │   ├── grupos.service.ts
    │   ├── ingredientes.service.ts
    │   ├── categorias.service.ts
    │   └── usuario.service.ts
    ├── config/                  # Configuración de la aplicación
    └── shared/                  # Utilidades y módulos compartidos
```

---

## 🔗 Rutas de la Aplicación

| Ruta                 | Componente           | Descripción                              |
|----------------------|----------------------|------------------------------------------|
| `/`                  | `HomeComponent`      | Página principal                         |
| `/recetas`           | `RecipeListComponent`| Listado de todas las recetas             |
| `/recetas/nueva`     | `RecipeFormComponent`| Formulario para crear una receta         |
| `/recetas/:id`       | `RecipeDetailComponent` | Detalle de una receta concreta        |
| `/plan-de-comida`    | `RecipeListComponent`| Planificación de comidas                 |
| `/categorias`        | `RecipeListComponent`| Vista por categorías                     |
| `/categoria/:id`     | `RecipeListComponent`| Recetas de una categoría específica      |
| `/nuevas`            | `RecipeListComponent`| Recetas más recientes                    |
| `/populares`         | `RecipeListComponent`| Recetas más populares                    |
| `/grupos`            | `GruposComponent`    | Grupos alimenticios                      |
| `/buscar-alimentos`  | `BuscarAlimentosComponent` | Buscador de alimentos             |
| `/crear-receta`      | `CrearRecetaComponent` | Crear una nueva receta                 |
| `/login`             | `LoginComponent`     | Iniciar sesión                           |
| `/registro`          | `RegistroComponent`  | Registro de nuevo usuario                |

---

## 🚀 Instalación y Puesta en Marcha

### Prerrequisitos

- Node.js >= 18
- Angular CLI >= 19 (`npm install -g @angular/cli`)
- El backend [`api-nutricion`](../back-project/api-nutricion/README.md) corriendo en `http://localhost:3000`

### Pasos

```bash
# 1. Instalar dependencias
npm install

# 2. Iniciar servidor de desarrollo
npm start
# o equivalente:
ng serve
```

La aplicación estará disponible en: **http://localhost:4200**

```bash
# 3. Compilar para producción
npm run build
```

---

## 🌐 Conexión con el Backend

Los servicios en `src/app/services/` apuntan a la API en:

```
http://localhost:3000/api/v1
```

Asegúrate de que el servidor NestJS esté en ejecución antes de levantar el frontend.

---

## 📜 Scripts Disponibles

| Script         | Descripción                           |
|----------------|---------------------------------------|
| `npm start`    | Inicia el servidor de desarrollo      |
| `npm run build`| Compila la aplicación para producción |
| `ng serve`     | Alias de `npm start`                  |
| `ng build`     | Alias de `npm run build`              |
