#!/bin/bash

echo "=================================================="
echo "  VERIFICACIÓN DE INSTALACIÓN - Cypress E2E"
echo "=================================================="
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Verificar Node.js
echo "1️⃣  Verificando Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node -v)
    echo -e "${GREEN}✓${NC} Node.js instalado: $NODE_VERSION"
else
    echo -e "${RED}✗${NC} Node.js NO encontrado"
    exit 1
fi

# Verificar npm
echo ""
echo "2️⃣  Verificando npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm -v)
    echo -e "${GREEN}✓${NC} npm instalado: v$NPM_VERSION"
else
    echo -e "${RED}✗${NC} npm NO encontrado"
    exit 1
fi

# Verificar dependencias
echo ""
echo "3️⃣  Verificando dependencias instaladas..."
if [ -d "node_modules" ]; then
    echo -e "${GREEN}✓${NC} Carpeta node_modules existe"
    
    if [ -d "node_modules/cypress" ]; then
        echo -e "${GREEN}✓${NC} Cypress instalado"
    else
        echo -e "${RED}✗${NC} Cypress NO encontrado en node_modules"
        echo -e "${YELLOW}→${NC} Ejecuta: npm install"
        exit 1
    fi
    
    if [ -d "node_modules/typescript" ]; then
        echo -e "${GREEN}✓${NC} TypeScript instalado"
    else
        echo -e "${RED}✗${NC} TypeScript NO encontrado"
        exit 1
    fi
else
    echo -e "${RED}✗${NC} node_modules NO existe"
    echo -e "${YELLOW}→${NC} Ejecuta: npm install"
    exit 1
fi

# Verificar archivos de configuración
echo ""
echo "4️⃣  Verificando archivos de configuración..."
FILES=("cypress.config.ts" "tsconfig.json" "package.json")
for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo -e "${GREEN}✓${NC} $file existe"
    else
        echo -e "${RED}✗${NC} $file NO encontrado"
    fi
done

# Verificar estructura de Cypress
echo ""
echo "5️⃣  Verificando estructura de Cypress..."
DIRS=("cypress/e2e" "cypress/pages" "cypress/support")
for dir in "${DIRS[@]}"; do
    if [ -d "$dir" ]; then
        echo -e "${GREEN}✓${NC} $dir/ existe"
    else
        echo -e "${RED}✗${NC} $dir/ NO encontrado"
    fi
done

# Verificar archivos de prueba
echo ""
echo "6️⃣  Verificando archivos de prueba..."
if [ -f "cypress/e2e/flujo-compra.cy.ts" ]; then
    echo -e "${GREEN}✓${NC} cypress/e2e/flujo-compra.cy.ts existe"
else
    echo -e "${RED}✗${NC} Archivo de prueba NO encontrado"
fi

# Verificar Page Objects
PAGE_OBJECTS=("HomePage.ts" "ProductPage.ts" "CartPage.ts" "CheckoutPage.ts")
for po in "${PAGE_OBJECTS[@]}"; do
    if [ -f "cypress/pages/$po" ]; then
        echo -e "${GREEN}✓${NC} cypress/pages/$po existe"
    else
        echo -e "${RED}✗${NC} cypress/pages/$po NO encontrado"
    fi
done

# Verificar documentación
echo ""
echo "7️⃣  Verificando documentación..."
DOCS=("README.txt" "README.md" "CONCLUSIONES.txt" "INICIO-RAPIDO.txt" "INSTRUCCIONES-GIT.txt")
for doc in "${DOCS[@]}"; do
    if [ -f "$doc" ]; then
        echo -e "${GREEN}✓${NC} $doc existe"
    else
        echo -e "${YELLOW}⚠${NC} $doc NO encontrado"
    fi
done

# Verificar binarios de Cypress
echo ""
echo "8️⃣  Verificando binarios de Cypress..."
if npx cypress verify &> /dev/null; then
    echo -e "${GREEN}✓${NC} Binarios de Cypress verificados correctamente"
else
    echo -e "${YELLOW}⚠${NC} Binarios de Cypress no verificados"
    echo -e "${YELLOW}→${NC} Ejecuta: npx cypress install"
fi

# Resumen final
echo ""
echo "=================================================="
echo -e "${GREEN}✅ VERIFICACIÓN COMPLETADA${NC}"
echo "=================================================="
echo ""
echo "📌 Siguiente paso:"
echo "   npm run cypress:open    → Modo interactivo"
echo "   npm test                → Ejecutar pruebas"
echo ""
echo "📚 Documentación:"
echo "   README.txt              → Documentación completa"
echo "   INICIO-RAPIDO.txt       → Guía de inicio rápido"
echo ""

