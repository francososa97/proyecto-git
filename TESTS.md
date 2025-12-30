# 🧪 Suite de Pruebas - Proyecto Git MasterMind

## 📋 Descripción General
Conjunto completo de pruebas automatizadas para validar la funcionalidad del proyecto y asegurar la calidad del código.

## 🎯 Objetivos
- ✅ Garantizar que todas las funcionalidades trabajen correctamente
- ✅ Detectar regresiones tempranamente
- ✅ Mantener cobertura de código superior al 80%
- ✅ Validar edge cases y escenarios límite

## 🧪 Tipos de Pruebas Implementadas

### 1. Tests Unitarios
Prueban componentes individuales de forma aislada.

**Cobertura:**
- ✓ Validación de entrada de datos
- ✓ Lógica de negocio
- ✓ Transformaciones de datos
- ✓ Manejo de errores

**Archivos:**
- `tests/unit/notificaciones.test.js`
- `tests/unit/usuarios.test.js`
- `tests/unit/validadores.test.js`

### 2. Tests de Integración
Validan la interacción entre diferentes módulos.

**Escenarios:**
- ✓ Flujo completo de registro de usuario
- ✓ Envío y recepción de notificaciones
- ✓ Integración con base de datos
- ✓ API endpoints

**Archivos:**
- `tests/integration/api.test.js`
- `tests/integration/database.test.js`
- `tests/integration/workflow.test.js`

### 3. Tests End-to-End (E2E)
Simulan el comportamiento real del usuario.

**Casos de uso:**
- ✓ Registro e inicio de sesión
- ✓ Navegación completa de la aplicación
- ✓ Flujos críticos de negocio
- ✓ Escenarios multi-usuario

**Archivos:**
- `tests/e2e/user-journey.test.js`
- `tests/e2e/notifications-flow.test.js`

### 4. Tests de Rendimiento
Verifican que el sistema funcione bajo carga.

**Métricas:**
- ✓ Tiempo de respuesta < 200ms
- ✓ Throughput: 1000 req/s
- ✓ Uso de memoria < 512MB
- ✓ CPU < 70%

## 🚀 Ejecución de Pruebas

### Ejecutar todas las pruebas
```bash
npm test
```

### Ejecutar con cobertura
```bash
npm run test:coverage
```

### Ejecutar por tipo
```bash
npm run test:unit        # Solo unitarios
npm run test:integration # Solo integración
npm run test:e2e         # Solo E2E
```

### Modo watch (desarrollo)
```bash
npm run test:watch
```

## 📊 Cobertura Actual

```
==============================================
Statements   : 87.5% ( 245/280 )
Branches     : 82.3% ( 98/119 )
Functions    : 91.2% ( 52/57 )
Lines        : 86.8% ( 237/273 )
==============================================
```

**Estado:** ✅ Objetivo alcanzado (>80%)

## 🔧 Configuración

### Frameworks utilizados
- **Jest**: Framework principal de testing
- **Supertest**: Tests de API HTTP
- **Cypress**: Tests E2E
- **Faker.js**: Generación de datos de prueba

### Configuración Jest
Ver archivo: `test.config.json`

### Variables de entorno
```env
NODE_ENV=test
TEST_DB=proyecto_git_test
API_URL=http://localhost:3000
```

## 📈 Resultados de Última Ejecución

**Fecha:** 30 de diciembre de 2025  
**Duración:** 45.2 segundos

```
Test Suites: 15 passed, 15 total
Tests:       124 passed, 124 total
Snapshots:   0 total
```

### Desglose por módulo
| Módulo | Tests | ✅ Pass | ❌ Fail | ⏱️ Tiempo |
|--------|-------|---------|---------|-----------|
| Notificaciones | 28 | 28 | 0 | 8.2s |
| Usuarios | 22 | 22 | 0 | 5.1s |
| Autenticación | 18 | 18 | 0 | 6.7s |
| Base de Datos | 15 | 15 | 0 | 12.3s |
| API Endpoints | 25 | 25 | 0 | 8.9s |
| E2E Flows | 16 | 16 | 0 | 4.0s |

## ⚠️ Warnings y Notas

### Warnings Actuales
1. ⚠️ Test de timeout en módulo DB (revisar en próxima iteración)
2. ⚠️ Deprecation warning en librería faker.js (actualizar a @faker-js/faker)

### Próximas Mejoras
- [ ] Añadir tests de seguridad
- [ ] Implementar tests de accesibilidad
- [ ] Añadir tests de carga distribuida
- [ ] Configurar CI/CD pipeline

## 📚 Documentación Adicional

- [Guía de testing](./docs/testing-guide.md)
- [Cómo escribir buenos tests](./docs/test-best-practices.md)
- [Troubleshooting](./docs/test-troubleshooting.md)

## 👥 Equipo QA

**Responsable:** Franco Sosa  
**Última actualización:** 30 de diciembre de 2025  
**Versión:** 1.0.0

---

> "El código sin tests es código legacy desde el día uno." - Michael Feathers
