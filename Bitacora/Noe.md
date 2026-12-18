# 📔 Diario de trabajo · Noé Guerola Mas

| | |
|---|---|
| **Rol** | Cap de projecte |
| **Substitut** | Alex Martínez Hervás |
| **Bitácora del grupo** | [Setmanal.md](./Setmanal.md) |

## Índice

- [Semana del 12 al 16 de octubre · Organización en subgrupos](#semana-del-12-al-16-de-octubre)
- [Semana del 19 al 23 de octubre · Reparto de tareas y reinstalación de Proxmox](#semana-del-19-al-23-de-octubre)
- [Semana del 2 al 6 de noviembre · Máquinas virtuales](#semana-del-2-al-6-de-noviembre)
- [Práctica 4 · Windows Server 2025 y DHCP](#practica-4)
- [Práctica 5 · Conectividad a Internet](#practica-5)
- [Práctica 6 · Servicio DNS y réplica de zonas](#practica-6)
- [Estado actual del proyecto](#estado-actual)
- [Resumen de responsabilidades](#resumen-de-responsabilidades)

---

## Semana del 12 al 16 de octubre

> **Organización del equipo en dos subgrupos** · Trabajo del grupo: [Práctica 2](./Setmanal.md#semana-12-18-de-octubre)

### Qué he hecho

Al asumir el cargo de responsable del grupo, he dividido el equipo en **dos subgrupos** con funciones diferenciadas:

| Subgrupo | Función |
|---|---|
| 🔍 **Investigación** | Investigar los pasos futuros y documentar los procedimientos necesarios para consultarlos y aplicarlos cuando haga falta. |
| 🛠️ **Instalación** | Instalar y configurar los elementos necesarios para llevar a cabo la práctica. |

### Por qué

- **Planificar mejor** el trabajo y anticiparnos a posibles problemas.
- **Trabajar en paralelo**: la investigación y la instalación avanzan de forma simultánea, optimizando el tiempo disponible.
- **Aprender de todo**: los subgrupos **rotan cada semana**, de modo que todos los integrantes participan en ambas áreas y adquieren conocimientos y habilidades diferentes.

---

## Semana del 19 al 23 de octubre

> **Reparto de tareas y reinstalación de Proxmox** · Trabajo del grupo: [MV Ubuntu en Proxmox](./Setmanal.md#semana-19-25-de-octubre)

### Qué he hecho

- **Supervisión del equipo:** he seguido el trabajo de cada integrante para repartir las tareas de forma equitativa, teniendo en cuenta las capacidades, los conocimientos y las cualidades de cada persona.
- **Reinstalación del servidor Proxmox:** necesaria para continuar con la configuración del entorno de trabajo.

### Resultado

- Un reparto de tareas que mejora la organización, favorece la colaboración y permite que cada miembro contribuya de forma eficaz.
- Un servidor Proxmox limpio que sirve de base para las siguientes instalaciones y configuraciones.

---

## Semana del 2 al 6 de noviembre

> **Instalación de las máquinas virtuales**

### Qué he hecho

- **Coordinación:** he dirigido las operaciones del equipo para recopilar información sobre el estado del trabajo.
- **Instalación de tres máquinas virtuales** en Proxmox:

| Máquina virtual | Función | Estado |
|---|---|---|
| Ubuntu Server | Servidor Linux | ✅ Instalada y configurada |
| Linux Mint | Cliente Linux | ✅ Instalada y configurada |
| Windows Server 2025 | Servidor Windows | ✅ Instalada y configurada |

### Problemas encontrados

| Problema | Detalle | Estado |
|---|---|---|
| Controlador de discos | Durante la instalación de Windows Server 2025 el instalador no detectaba los discos. | ✅ Solucionado |
| Formateo de discos | Dificultades para formatear los discos mediante directivas de Windows. | ✅ Solucionado |

### Resultado

- [x] Configuración de Ubuntu Server terminada ([ver instalación](./Setmanal.md#instalacion-ubuntu-server)).
- [x] Configuración de Linux Mint terminada.
- [x] Incidencias de discos resueltas y Windows Server 2025 configurado.

---

<a id="practica-4"></a>

## Práctica 4 · Windows Server 2025 y DHCP

> **Despliegue de servicios con Windows Server 2025** · ✅ **Completada** · Trabajo del grupo: [Práctica 4](./Setmanal.md#practica-4)

### Qué he hecho

- **Coordinación:** he organizado al equipo para cubrir las seis tareas de la práctica y he seguido su avance.
- **Cierre de incidencias:** los problemas de discos de Windows Server 2025 de la semana anterior quedaron resueltos, lo que nos permitió completar la instalación y la configuración del servidor.

### Resultado

| Tarea | Estado |
|---|---|
| Planificación de la infraestructura | ✅ |
| Instalación de Windows Server 2025 (UEFI/GPT) | ✅ |
| Configuración del almacenamiento | ✅ |
| Configuración TCP/IP | ✅ |
| Servicio DHCP | ✅ |
| DHCP no autorizado en Ubuntu Server y DHCP Snooping | ✅ |

La práctica 4 se ha realizado **de forma completa**.

---

<a id="practica-5"></a>

## Práctica 5 · Conectividad a Internet

> **4 de diciembre de 2026** · ✅ **Completada** (falta probar los clientes Linux) · Trabajo del grupo: [Práctica 5](./Setmanal.md#practica-5)

### Qué he hecho

- **Coordinación:** como el switch y el router son compartidos con otros grupos, he organizado el trabajo para tocar solo nuestras VLAN (110, 120, 130 y 199) y nuestros puertos (Gi0/1 a Gi0/10).
- **Diagnóstico de la red:** seguimos el camino de los paquetes desde el Windows Server hasta el router para encontrar dónde se perdían.
- **Configuración:** ruta de vuelta en el router, ámbitos DHCP para las cuatro VLAN, reserva para el Ubuntu Server y red del Ubuntu con netplan.

### Problemas encontrados

| Problema | Causa | Estado |
|---|---|---|
| El Windows Server no salía de su red | No tenía puerta de enlace ni DNS | ✅ Solucionado con `netsh` |
| Las respuestas no volvían a `10.1.x.x` | Al router le faltaba la ruta hacia nuestra red | ✅ Solucionado con `ip route 10.1.0.0 255.255.0.0 172.16.2.2` |
| El ping a `8.8.8.8` siempre falla | La red del centro bloquea el ICMP hacia fuera | ✅ Comprobamos Internet con DNS y TCP |
| Ámbito de la VLAN 199 creado con `10.1.40.0` | Errata al escribir el comando | ✅ Borrado y creado como `10.1.99.0` |
| El Ubuntu Server no tenía red | cloud-init dejaba `ethernets` vacío | ✅ Red de cloud-init desactivada y netplan con DHCP |
| El Ubuntu no cogía la IP de la reserva | Se identificaba con DUID y no con la MAC | ✅ `dhcp-identifier: mac` en netplan |

### Resultado

| Tarea | Estado |
|---|---|
| Análisis de la red (switch, router y servidores) | ✅ |
| Red del Windows Server | ✅ |
| Ruta de vuelta en el router | ✅ (falta que el profesor la guarde) |
| Ámbitos DHCP para las cuatro VLAN | ✅ |
| Ubuntu Server con IP por reserva e Internet | ✅ |
| Prueba de Internet en los clientes Linux | ⏳ Pendiente |

---

<a id="practica-6"></a>

## Práctica 6 · Servicio DNS y réplica de zonas

> **11 de diciembre de 2026** · 🟡 **Completada con pendientes** · Trabajo del grupo: [Práctica 6](./Setmanal.md#practica-6)

### Qué he hecho

- **Coordinación:** he organizado el trabajo de la práctica: instalación de BIND 9 en `sede`, creación de la zona `valencia.pi.com`, pruebas desde los clientes y réplica en el servidor común de Oviedo.
- **Coordinación con otras sedes:** como el secundario de Oviedo es compartido, he organizado con los otros grupos el alta de nuestra zona esclava y las pruebas de transferencia.
- **Supervisión:** he seguido las incidencias (errata en `named.conf.options`, servicio bloqueado por systemd) hasta que quedaron resueltas.

### Problemas encontrados

| Problema | Causa | Estado |
|---|---|---|
| `named` no arrancaba | Errata `allow-tranfer` en `named.conf.options` | ✅ Detectada con `named-checkconf` y corregida |
| El servicio seguía bloqueado tras corregir | systemd lo bloquea tras demasiados reinicios fallidos | ✅ `systemctl reset-failed named` |
| `denied` en los registros de Oviedo | Eran de antes de dar de alta la zona esclava | ✅ Desaparecen al configurar el secundario |
| No se puede hacer la delegación | No sabemos quién gestiona la zona padre `pi.com` | ⏳ Pendiente |
| El primario de Madrid da `timed out` | No es accesible desde nuestro cliente | ⏳ Pendiente de revisar con el otro grupo |

### Resultado

| Tarea | Estado |
|---|---|
| BIND 9 en `sede` como servidor autoritativo (`ns1`) | ✅ |
| Zona `valencia.pi.com` (SOA, NS, A, MX y CNAME) | ✅ |
| Pruebas desde el Windows Server y el cliente Linux | ✅ |
| Réplica en Oviedo (`ns2`) con `NOTIFY` | ✅ (serie `2026121105`) |
| Oviedo responde con ns1 parado | ✅ |
| Delegación desde `pi.com` | ⏳ Pendiente |

---

<a id="estado-actual"></a>

## Estado actual del proyecto

> **18 de diciembre de 2026** · 🟡 **Estado correcto con pendientes**

- Las prácticas 1 a 6 están terminadas. Los servidores tienen salida a Internet y la zona `valencia.pi.com` está publicada en `ns1` y replicada en Oviedo (`ns2`).
- Queda pendiente la delegación desde `pi.com`, revisar con los otros grupos el primario de Madrid y la zona de Sevilla en Oviedo, probar Internet en los clientes Linux, que el profesor guarde la configuración del router y poner `ip helper-address` en el switch.
- El siguiente objetivo del grupo sigue siendo **mejorar las VLAN** de la sede. Como cap de projecte, me encargo de repartir y supervisar estas tareas ([líneas de trabajo](./Setmanal.md#estado-actual)).

---

## Resumen de responsabilidades

Como cap de projecte, mis tareas principales durante el proyecto han sido:

1. **Organizar** el equipo (subgrupos de investigación e instalación con rotación semanal).
2. **Repartir** las tareas de forma equitativa según el perfil de cada integrante.
3. **Supervisar y coordinar** el trabajo del grupo.
4. **Participar en la parte técnica**: reinstalación de Proxmox e instalación de las máquinas virtuales.
5. **Hacer seguimiento de las incidencias** hasta resolverlas y mantener actualizado el estado del proyecto.
