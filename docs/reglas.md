# Reglas de puntuación

| Criterio | Puntos |
|---|---|
| 12 caracteres o más | 2 |
| Mayúsculas y minúsculas | 1 |
| Al menos un número | 1 |
| Al menos un símbolo (el espacio cuenta) | 1 |

## Casos que valen 0
- Tiene menos de 6 caracteres.
- Está entre las 1,000 más frecuentes, tal cual o al pasarla a minúsculas.

## Resultado
| Puntos | Nivel |
|---|---|
| 0 a 2 | Débil |
| 3 o 4 | Media |
| 5 | Fuerte |

## Casos de prueba
| Escribe | Esperado |
|---|---|
| `password123` | Débil |
| `Ab1!` | Débil |
| `Ab1!xy` | Media |
| `Correcto-Caballo-7` | Fuerte |

## Límites
La regla es simplificada. No detecta nombres, fechas ni todos los patrones. En la práctica, usa claves largas, distintas en cada cuenta, y un gestor de contraseñas.
