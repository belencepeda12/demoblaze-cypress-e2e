# 🧪 Pruebas E2E Automatizadas - DemoBlaze

[![Cypress](https://img.shields.io/badge/cypress-17202C?style=for-the-badge&logo=cypress&logoColor=white)](https://www.cypress.io/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Node](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)

Pruebas End-to-End (E2E) automatizadas para el flujo completo de compra en [DemoBlaze](https://www.demoblaze.com/) usando **Cypress.io** con **TypeScript**.

---

## 📋 Descripción del Proyecto

Este proyecto automatiza el flujo completo de compra en la plataforma de e-commerce de demostración **DemoBlaze**, implementando las mejores prácticas de testing automatizado:

- ✅ **Page Object Model (POM)** para código mantenible
- ✅ **TypeScript** para type safety
- ✅ **Cypress** para pruebas E2E rápidas y confiables
- ✅ **Documentación completa** en español

---

## 🎯 Flujo de Prueba

El test automatizado cubre el siguiente flujo:

1. **Agregar productos al carrito**
   - Navegar a la categoría "Phones"
   - Seleccionar "Samsung Galaxy S6"
   - Agregar al carrito
   - Navegar a la categoría "Laptops"
   - Seleccionar "Sony Vaio i5"
   - Agregar al carrito

2. **Visualizar el carrito**
   - Verificar que ambos productos están presentes
   - Validar el precio total

3. **Completar el formulario de compra**
   - Llenar todos los campos requeridos
   - Nombre, país, ciudad, tarjeta de crédito, mes, año

4. **Finalizar la compra**
   - Confirmar la compra
   - Verificar mensaje de éxito
   - Validar detalles de la transacción

---

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 14 o superior
- npm (Node Package Manager)

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/demoblaze-cypress-e2e.git

# Navegar a la carpeta del proyecto
cd demoblaze-cypress-e2e

# Instalar dependencias
npm install
```

### Ejecución

#### Modo Interactivo (Recomendado)

```bash
npm run cypress:open
```

Abre la interfaz gráfica de Cypress donde puedes:
- Seleccionar el navegador
- Ver las pruebas disponibles
- Ejecutar pruebas individuales
- Observar la ejecución en tiempo real

#### Modo Headless (CI/CD)

```bash
npm test
```

Ejecuta todas las pruebas sin interfaz gráfica y genera videos automáticamente.

#### Otras opciones

```bash
# Ejecutar con navegador visible
npm run test:headed

# Ejecutar en Chrome específicamente
npm run test:chrome

# Ejecutar en Firefox
npm run test:firefox

# Ejecutar prueba específica
npm run test:spec cypress/e2e/flujo-compra.cy.ts
```

---

## 📁 Estructura del Proyecto

```
demoblaze-cypress-e2e/
│
├── cypress/
│   ├── e2e/
│   │   └── flujo-compra.cy.ts          # Prueba principal del flujo de compra
│   │
│   ├── pages/                          # Page Object Model
│   │   ├── HomePage.ts                 # Página principal
│   │   ├── ProductPage.ts              # Página de producto
│   │   ├── CartPage.ts                 # Página del carrito
│   │   └── CheckoutPage.ts             # Página de checkout
│   │
│   ├── support/
│   │   ├── e2e.ts                      # Configuración global
│   │   └── commands.ts                 # Comandos personalizados
│   │
│   ├── videos/                         # Videos (auto-generados)
│   └── screenshots/                    # Screenshots (auto-generados)
│
├── cypress.config.ts                   # Configuración de Cypress
├── tsconfig.json                       # Configuración de TypeScript
├── package.json                        # Dependencias y scripts
├── .gitignore                          # Archivos ignorados
│
└── 📚 Documentación
    ├── README.md                       # Este archivo
    ├── README.txt                      # Documentación completa
    ├── CONCLUSIONES.txt                # Análisis técnico
    ├── INICIO-RAPIDO.txt               # Guía rápida
    └── INSTRUCCIONES-GIT.txt           # Guía de Git/GitHub
```

---

## 🛠️ Tecnologías Utilizadas

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| **Cypress** | 15.x | Framework de testing E2E |
| **TypeScript** | 5.x | Lenguaje de programación con tipado |
| **Node.js** | 14+ | Entorno de ejecución |
| **npm** | - | Gestor de paquetes |

---

## 📊 Características Principales

### ✨ Page Object Model (POM)

Separación clara entre la lógica de prueba y los selectores de la UI:

```typescript
// Ejemplo de uso
const homePage = new HomePage();
homePage.visit();
homePage.selectPhonesCategory();
homePage.selectProduct('Samsung galaxy s6');
```

### 🎯 TypeScript

Tipado estático para prevenir errores:

```typescript
interface CheckoutData {
  name: string;
  country: string;
  city: string;
  creditCard: string;
  month: string;
  year: string;
}
```

### 📹 Videos y Screenshots

- Videos automáticos de cada ejecución
- Capturas de pantalla en caso de fallos
- Facilita el debugging

### 🔄 Comandos Personalizados

```typescript
cy.acceptAlert();          // Acepta alertas automáticamente
cy.waitAndClick(selector); // Espera y hace clic de forma segura
```

---

## 📈 Pruebas Incluidas

### 1. Flujo Completo de Compra ✅
Prueba principal que automatiza todo el proceso de compra.

### 2. Validación de Formulario Vacío ⚠️
Verifica que se muestre una alerta si se intenta comprar sin llenar el formulario.

### 3. Navegación entre Categorías 🧭
Valida que se puede navegar correctamente entre diferentes categorías de productos.

---

## 📚 Documentación

| Archivo | Descripción |
|---------|-------------|
| **README.txt** | Documentación técnica completa con instrucciones detalladas |
| **CONCLUSIONES.txt** | Análisis técnico, lecciones aprendidas y mejores prácticas |
| **INICIO-RAPIDO.txt** | Guía de inicio rápido para comenzar en minutos |
| **INSTRUCCIONES-GIT.txt** | Cómo subir el proyecto a GitHub paso a paso |

---

## 🎓 Mejores Prácticas Implementadas

- ✅ **Page Object Model** para mantenibilidad
- ✅ **TypeScript** para type safety
- ✅ **Selectores robustos** que no dependen de la estructura
- ✅ **Esperas inteligentes** sin sleeps arbitrarios
- ✅ **Logs descriptivos** con emojis para mejor legibilidad
- ✅ **Validaciones exhaustivas** en cada paso
- ✅ **Código limpio y documentado**
- ✅ **Separación de responsabilidades**

---

## 🔍 Comandos Útiles

```bash
# Abrir Cypress en modo interactivo
npm run cypress:open

# Ejecutar todas las pruebas
npm test

# Ejecutar con navegador visible
npm run test:headed

# Ejecutar en Chrome
npm run test:chrome

# Ver versión de Cypress instalada
npx cypress version

# Limpiar cache de Cypress
npx cypress cache clear
```

---

## 📸 Resultados

Después de ejecutar las pruebas, encontrarás:

- **Videos**: `cypress/videos/` - Grabación completa de cada prueba
- **Screenshots**: `cypress/screenshots/` - Capturas en caso de fallos
- **Logs**: En la terminal con información detallada

---

## 🚧 Solución de Problemas

### Error de instalación

```bash
npm cache clean --force
rm -rf node_modules
npm install
```

### Prueba falla por timeout

- Verificar conexión a internet
- Verificar que DemoBlaze esté disponible
- Aumentar timeout en `cypress.config.ts`

### Elementos no encontrados

- DemoBlaze puede haber cambiado su estructura
- Actualizar selectores en los Page Objects

---

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'feat: agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📝 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia ISC.

---

## 👨‍💻 Autor

Desarrollado con ❤️ usando Cypress

---

## 🔗 Enlaces Útiles

- [Documentación de Cypress](https://docs.cypress.io/)
- [DemoBlaze - Sitio de Pruebas](https://www.demoblaze.com/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)
- [Node.js](https://nodejs.org/)

---

## ⭐ Dale una estrella

Si este proyecto te fue útil, considera darle una ⭐ en GitHub.

---

**¿Preguntas?** Abre un [issue](../../issues) y con gusto te ayudaré.

🎉 **¡Happy Testing!**
