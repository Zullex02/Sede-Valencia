# 📓 Bitàcora setmanal

Bitácora conjunta del grupo **Sede València**. Cada semana recoge el objetivo, los pasos seguidos
(con capturas) y el resultado. Los diarios individuales están en esta misma carpeta
(p. ej. [Noe.md](./Noe.md)).

> 🖼️ Las capturas son **recreaciones limpias** de las fotos tomadas en el laboratorio (mismos comandos, valores y salidas).
> Debajo de cada una hay un enlace a la foto original. Ver [Imgs/readme.md](../Imgs/readme.md).

## Índice

| Semana | Contenido | Estado |
|---|---|---|
| [Setmana 1](#setmana-1) | Organització del grup i assignació de rols | ✅ Completada |
| [12-18 de octubre](#semana-12-18-de-octubre) | Práctica 2: router, Proxmox y VLANs | ✅ Completada |
| [19-25 de octubre](#semana-19-25-de-octubre) | Práctica 3: máquina virtual Ubuntu en Proxmox | ✅ Completada |
| [2-6 de noviembre](#semana-2-6-de-noviembre) | Máquinas virtuales: Ubuntu Server, Linux Mint y Windows Server 2025 | ✅ Completada |
| [Práctica 4](#practica-4) | Windows Server 2025, DHCP y DHCP Snooping · instalación de Ubuntu Server | ✅ Completada |
| [Práctica 5](#practica-5) | Conectividad a Internet · DHCP para todas las VLAN | ✅ Completada |
| [Práctica 6](#practica-6) | Servicio DNS con BIND 9 y réplica de zona en Oviedo | ✅ Completada |
| [Estado actual](#estado-actual) | DNS en marcha · pendiente clientes y mejora de las VLAN | 🔵 En curso |

### 🌐 Datos de red de la sede

Referencia rápida extraída del [esquema de red](../Imgs/practica2/capturas/p2-03-esquema-vlan.png) y de la configuración del switch.

| VLAN | Departamento | Red | Gateway (SVI del switch) | Puerto de acceso |
|---|---|---|---|---|
| 110 | Servidors | `10.1.10.0/24` | `10.1.10.1` | Gi0/1 |
| 120 | Comercial | `10.1.20.0/24` | `10.1.20.1` | Gi0/2 |
| 130 | Administració | `10.1.30.0/24` | `10.1.30.1` | Gi0/3 |
| 199 | Gestió | `10.1.99.0/24` | `10.1.99.1` | Gi0/4 |

- **Red de la sede:** `10.1.0.0/16`
- **Servidor Proxmox:** hostname `sede`, IP `10.1.10.2/24` (VLAN 110 · Servidors)

#### 🔎 Servidores DNS de la zona `valencia.pi.com`

| Equipo | Nombre DNS | Función | IP |
|---|---|---|---|
| `sede` | `ns1.valencia.pi.com` | Primario autoritativo (BIND 9.18) | `10.1.10.2` |
| `srv-oviedo` | `ns2.valencia.pi.com` | Secundario común | `192.168.1.100` |

---

## Setmana 1

> **Organització del grup i assignació de rols**

### 🎯 Objectiu

Organitzar el grup de treball i assignar els diferents rols per a començar el projecte.

### 🛠️ Treball realitzat

Durant aquesta primera setmana ens hem centrat en l'organització inicial del grup.
Hem revisat els diferents rols que hi havia dins del projecte i les funcions de cadascun:

- Cap de projecte
- Secretari
- Responsable tècnic

També hem decidit els substituts de cada rol.

Com que al principi no ens posàvem d'acord sobre l'assignació dels rols, vam decidir fer-ho mitjançant un **sorteig** per a repartir-los de manera aleatòria.

| Rol | Titular | Substitut |
|---|---|---|
| Cap de projecte | Noé Guerola Mas | Alex Martínez Hervás |
| Secretari | Miquel Ibor Lurbe | Adrián Martínez García |
| Responsable tècnic | Abdellah Bourass Et Taibi | Daniel Albelda Bonete |

### ✅ Què hem aconseguit

- Organitzar el grup de treball.
- Assignar els tres rols principals.
- Assignar un substitut per a cada rol.
- Deixar preparada l'organització inicial per començar el projecte.

### ❌ Què no hem aconseguit i per què

Durant aquesta primera setmana no hem avançat en altres parts del projecte, ja que ens hem centrat en l'organització inicial i en l'assignació dels rols.

---

## Semana 12-18 de octubre

> **Práctica 2: instalación de Proxmox, configuración de IPs y switching del laboratorio**

### 🎯 Objetivo

Instalar Proxmox, estudiar y configurar el direccionamiento IP de la sede y resolver el switching del laboratorio creando las VLAN en el switch Cisco Catalyst 3560.

### Paso 1 · Conexión al router

Lo primero es conectarnos al router por consola para verificar las interfaces y comprobar que todo responde correctamente antes de conectarnos a Proxmox.

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-01-consola-router.png" alt="Conexión por consola serie al router" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-01-consola-router.jpg">Foto original</a></sub>
</p>

> 💡 Para la conexión por consola también instalamos el emulador de terminal PuTTY (`pterm`):
>
> <p align="center">
>   <img src="../Imgs/practica2/fotos/p2-extra-instalacion-pterm.jpg" alt="Instalación del emulador de terminal PuTTY (pterm)" width="450">
> </p>

### Paso 2 · Configuración de red en Proxmox

Durante la instalación de Proxmox asignamos la configuración de red del servidor:

| Opción | Valor |
|---|---|
| Hostname | `sede` |
| Interfaz de gestión | `nic2` |
| IP | `10.1.10.2/24` |
| DNS | `8.8.8.8` |
| Sistema de ficheros | ext4 en `/dev/sda` |

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-02-resumen-proxmox.png" alt="Resumen de la instalación de Proxmox con la IP del servidor" width="800">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-02-resumen-proxmox.jpg">Foto original</a></sub>
</p>

### Paso 3 · Direccionamiento de las VLAN

Revisamos las direcciones IP que tendrá cada VLAN antes de configurarlas en el switch (ver [tabla de red](#-datos-de-red-de-la-sede)).

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-03-esquema-vlan.png" alt="Esquema de red con el direccionamiento de las VLAN" width="800">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-03-esquema-vlan.jpg">Foto original</a></sub>
</p>

### Paso 4 · Acceso al switch

Nos conectamos al switch por Telnet para poder configurar nuestras VLAN.

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-04-telnet-switch.png" alt="Acceso por Telnet al switch Catalyst 3560" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-04-telnet-switch.jpg">Foto original</a></sub>
</p>

### Paso 5 · Creación y direccionamiento de las VLAN

Creamos las VLAN 110 (Servidors), 120 (Comercial), 130 (Administració) y 199 (Gestió), y asignamos a cada interfaz VLAN su dirección IP.

```text
vlan 110
 name Servidors
vlan 120
 name Comercial
vlan 130
 name Administracio
vlan 199
 name Gestio
!
interface vlan 110
 ip address 10.1.10.1 255.255.255.0
 no shutdown
interface vlan 120
 ip address 10.1.20.1 255.255.255.0
 no shutdown
interface vlan 130
 ip address 10.1.30.1 255.255.255.0
 no shutdown
interface vlan 199
 ip address 10.1.99.1 255.255.255.0
 no shutdown
```

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-05a-crear-vlan.png" alt="Creación de las VLAN en el switch" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-05a-crear-vlan.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-05b-ip-vlan.png" alt="Asignación de IPs a las interfaces VLAN" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-05b-ip-vlan.jpg">Foto original</a></sub>
</p>

### Paso 6 · Comprobación de las VLAN

Con `show vlan brief` comprobamos que todas las VLAN se han creado correctamente y que están activas.

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-06-show-vlan-brief.png" alt="Salida del comando show vlan brief" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-06-show-vlan-brief.jpg">Foto original</a></sub>
</p>

### Paso 7 · Comprobación de las interfaces

Con `show ip interface brief` verificamos la IP y el estado de cada interfaz del switch.

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-07-show-ip-interface-brief.png" alt="Salida del comando show ip interface brief" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-07-show-ip-interface-brief.jpg">Foto original</a></sub>
</p>

### Paso 8 · Asignación de puertos y guardado

Asignamos los puertos GigabitEthernet 0/1 a 0/4 en modo acceso a las VLAN 110, 120, 130 y 199, y guardamos la configuración con `write memory`.

```text
interface GigabitEthernet 0/1
 switchport mode access
 switchport access vlan 110
 no shutdown
interface GigabitEthernet 0/2
 switchport mode access
 switchport access vlan 120
 no shutdown
interface GigabitEthernet 0/3
 switchport mode access
 switchport access vlan 130
 no shutdown
interface GigabitEthernet 0/4
 switchport mode access
 switchport access vlan 199
 no shutdown
end
write memory
```

<p align="center">
  <img src="../Imgs/practica2/capturas/p2-08-asignar-puertos.png" alt="Asignación de puertos a las VLAN y guardado de la configuración" width="600">
  <br><sub>📷 <a href="../Imgs/practica2/fotos/p2-08a-asignar-puertos.jpg">Foto original</a></sub>
</p>


### ✅ Resultado

- Proxmox instalado en el servidor `sede` con la IP `10.1.10.2/24`.
- Cuatro VLAN creadas en el switch, cada una con su interfaz y su IP.
- Puertos Gi0/1-Gi0/4 asignados a su VLAN y configuración guardada.

---

## Semana 19-25 de octubre

> **Práctica 3: creación de una máquina virtual Ubuntu en Proxmox**

### 🎯 Objetivo

Crear una máquina virtual en Proxmox, preparar la imagen ISO de Ubuntu y configurar los parámetros necesarios para su instalación.

| Parámetro | Valor |
|---|---|
| ID / nombre | `100` · `Ubuntu-Cliente` |
| Nodo | `sede` |
| ISO | Ubuntu 25.04 |
| Firmware | OVMF (UEFI) + disco EFI |
| Controlador | VirtIO SCSI |
| Disco | 32 GB en `local-lvm` |

### Paso 1 · Acceso a Proxmox

Accedemos al panel de administración de Proxmox con el usuario root para gestionar el servidor y comenzar la práctica.

<p align="center">
  <img src="../Imgs/practica3/capturas/p3-01-login-proxmox.png" alt="Acceso al panel de Proxmox" width="800">
  <br><sub>📷 <a href="../Imgs/practica3/fotos/p3-01-login-proxmox.jpg">Foto original</a></sub>
</p>

### Paso 2 · Subida de la ISO

Dentro de Proxmox, accedemos al almacenamiento local para subir la imagen ISO de Ubuntu 25.04, que utilizaremos para instalar el sistema operativo.

<p align="center">
  <img src="../Imgs/practica3/capturas/p3-02-subir-iso.png" alt="Subida de la ISO de Ubuntu al almacenamiento local" width="800">
  <br><sub>📷 <a href="../Imgs/practica3/fotos/p3-02-subir-iso.jpg">Foto original</a></sub>
</p>

### Paso 3 · Creación de la máquina virtual

Creamos una nueva máquina virtual con el identificador 100 y el nombre Ubuntu-Cliente dentro del nodo sede.

<p align="center">
  <img src="../Imgs/practica3/capturas/p3-03-crear-mv.png" alt="Asistente de creación de la máquina virtual" width="800">
  <br><sub>📷 <a href="../Imgs/practica3/fotos/p3-03-crear-mv.jpg">Foto original</a></sub>
</p>

### Paso 4 · Selección de la ISO

Seleccionamos la imagen ISO de Ubuntu que hemos subido y configuramos el tipo de sistema operativo como Linux con la versión correspondiente.

<p align="center">
  <img src="../Imgs/practica3/capturas/p3-04-seleccion-iso.png" alt="Selección de la ISO y del tipo de sistema operativo" width="800">
  <br><sub>📷 <a href="../Imgs/practica3/fotos/p3-04-seleccion-iso.jpg">Foto original</a></sub>
</p>

### Paso 5 · Configuración del sistema

Seleccionamos el firmware OVMF (UEFI), mantenemos el controlador VirtIO SCSI y activamos el disco EFI necesario para el arranque.

<p align="center">
  <img src="../Imgs/practica3/capturas/p3-05-sistema.png" alt="Configuración del firmware y del controlador" width="800">
  <br><sub>📷 <a href="../Imgs/practica3/fotos/p3-05-sistema.jpg">Foto original</a></sub>
</p>

### Paso 6 · Configuración del disco

Por último, configuramos el disco duro virtual con 32 GB en el almacenamiento local-lvm y el controlador VirtIO SCSI.

<p align="center">
  <img src="../Imgs/practica3/capturas/p3-06-disco.png" alt="Configuración del disco duro virtual" width="800">
  <br><sub>📷 <a href="../Imgs/practica3/fotos/p3-06-disco.jpg">Foto original</a></sub>
</p>

### ✅ Resultado

- Máquina virtual `100 · Ubuntu-Cliente` creada y lista para instalar Ubuntu 25.04.

---

## Semana 2-6 de noviembre

> **Instalación de las máquinas virtuales de la sede**

### 🎯 Objetivo

Instalar y configurar en Proxmox las tres máquinas virtuales de la sede.

### 🛠️ Trabajo realizado

| Máquina virtual | Función | Estado |
|---|---|---|
| Ubuntu Server | Servidor Linux | ✅ Instalada y configurada |
| Linux Mint | Cliente Linux | ✅ Instalada y configurada |
| Windows Server 2025 | Servidor Windows | ✅ Instalada y configurada |

### ⚠️ Problemas encontrados

| Problema | Detalle | Estado |
|---|---|---|
| Controlador de discos | El instalador de Windows Server 2025 no detectaba los discos. | ✅ Solucionado |
| Formateo de discos | Dificultades para formatear los discos mediante directivas de Windows. | ✅ Solucionado |

> ✅ Las incidencias de esta semana **ya están resueltas**: Windows Server 2025 detecta y formatea correctamente sus discos.

### ✅ Resultado

- [x] Configuración de Ubuntu Server terminada ([ver instalación](#instalacion-ubuntu-server)).
- [x] Configuración de Linux Mint terminada.
- [x] Incidencias de discos resueltas y Windows Server 2025 configurado.

---

<a id="practica-4"></a>

## Práctica 4 · Windows Server 2025 y DHCP

> **Despliegue de servicios con Windows Server 2025, servicio DHCP y protección con DHCP Snooping** · ✅ **Práctica completada**

### 🎯 Objetivo

Desplegar un servidor corporativo con **Windows Server 2025** que centralice los servicios de la sede, ofrezca
asignación automática de IP mediante **DHCP** y proteja la red frente a servidores DHCP no autorizados con
**DHCP Snooping** en el switch Cisco.

### 🖥️ Máquina virtual requerida

| Componente | Configuración |
|---|---|
| Sistema operativo | Windows Server 2025 |
| Firmware | UEFI |
| Disco 0 | 60 GB (sistema operativo) |
| Disco 1 / Disco 2 | 50 GB + 50 GB (datos) |
| Disco 3 | 20 GB (copias de seguridad) |
| Memoria RAM | 8 GB mínimo |
| Procesadores | 2 vCPU |

| Volumen | Finalidad |
|---|---|
| `C:` | Sistema operativo |
| `D:` | Recursos compartidos corporativos |
| `E:` | Datos departamentales |
| `F:` | Copias de seguridad |

### ✅ Tareas realizadas

| # | Tarea | Estado |
|---|---|---|
| 1 | Planificación de la infraestructura (hardware, discos, red, nombre del servidor y dominio) | ✅ Completada |
| 2 | Instalación de Windows Server 2025 en modo UEFI/GPT | ✅ Completada |
| 3 | Configuración del almacenamiento (volúmenes `D:`, `E:` y `F:`) | ✅ Completada |
| 4 | Configuración TCP/IP del servidor (10.1.10.10/24, sin puerta de enlace hasta la práctica 5) y ping al switch | ✅ Completada |
| 5 | Instalación y configuración del servicio DHCP (ámbito `VLAN110-Servidors`, 10.1.10.100 a 10.1.10.200; las opciones y la reserva se añadieron en la práctica 5) | ✅ Completada |
| 6 | Servidor DHCP no autorizado en Ubuntu Server y protección con DHCP Snooping en el switch | ✅ Completada |

<a id="instalacion-ubuntu-server"></a>

### 🐧 Instalación de Ubuntu Server

Pasos de la instalación de la máquina virtual Ubuntu Server en Proxmox. El mismo procedimiento sirve para el equipo Ubuntu Server que actúa como servidor DHCP no autorizado en la tarea 6.

> ℹ️ Estas capturas son **recreaciones** de la consola de la instalación (no hay foto original). Usan los datos reales
> de la VM 101 que salen en las fotos de la práctica 5: servidor `valencia2`, usuario `sede`, interfaz `ens18`
> (VirtIO, MAC `BC:24:11:F9:19:D2`) que se quedó **sin configurar** al acabar la instalación. El disco de 32 GB no sale en ninguna foto.
> Si algún valor no coincide, se cambia en [`generar_ubuntu.js`](../Imgs/scripts/generar_ubuntu.js) y se vuelven a generar.

#### Paso 1 · Idioma del instalador

Arrancamos la máquina virtual desde la ISO de Ubuntu Server y, desde la consola de Proxmox, elegimos **Español** como idioma de la instalación.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-01-idioma.png" alt="Idioma del instalador" width="700">
</p>

#### Paso 2 · Teclado

Seleccionamos la distribución y la variante **Spanish**.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-02-teclado.png" alt="Teclado" width="700">
</p>

#### Paso 3 · Tipo de instalación

Elegimos **Ubuntu Server** (instalación estándar, no la mínima).

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-03-tipo-instalacion.png" alt="Tipo de instalación" width="700">
</p>

#### Paso 4 · Conexiones de red

La interfaz `ens18` no consiguió IP por DHCP (*autoconfiguration failed*) y seguimos con **Continuar sin red**.
Por eso, al acabar, `ens18` estaba caída: la red se configuró después, en la [práctica 5](#practica-5), con netplan.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-04-red.png" alt="Conexiones de red" width="700">
</p>

#### Paso 5 · Almacenamiento guiado

Usamos el disco entero `/dev/sda` y lo configuramos como **grupo LVM**.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-05-almacenamiento.png" alt="Almacenamiento guiado" width="700">
</p>

#### Paso 6 · Resumen del almacenamiento

Revisamos las particiones: `/boot/efi` (la VM arranca en UEFI), `/boot` y `/` sobre un volumen lógico LVM.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-06-resumen-discos.png" alt="Resumen del almacenamiento" width="700">
</p>

#### Paso 7 · Perfil

Indicamos el nombre del servidor y el usuario administrador.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-07-perfil.png" alt="Perfil" width="700">
</p>

#### Paso 8 · SSH

Instalamos el **servidor OpenSSH** para poder administrar el servidor de forma remota.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-08-ssh.png" alt="SSH" width="700">
</p>

#### Paso 9 · Instalación completa

Esperamos a que terminen todas las fases y reiniciamos.

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-09-instalacion-completa.png" alt="Instalación completa" width="700">
</p>

#### Paso 10 · Primer inicio y comprobación

Iniciamos sesión y comprobamos el nombre del equipo, la red (`ip -br address`: `ens18` sale `DOWN`, sin IP) y los discos (`lsblk`).

<p align="center">
  <img src="../Imgs/practica4/capturas/p4-ubuntu-10-primer-inicio.png" alt="Primer inicio y comprobación" width="700">
</p>

### ✅ Resultado

- Servidor Windows Server 2025 instalado, con sus volúmenes y su configuración de red.
- Servicio DHCP funcionando: los clientes reciben su configuración IP automáticamente.
- DHCP Snooping activo en el switch: se bloquean las respuestas del servidor DHCP no autorizado (Ubuntu Server) y solo se aceptan las del servidor Windows.

---

<a id="practica-5"></a>

## Práctica 5 · Conectividad a Internet de la infraestructura

> **4 de diciembre de 2026** · Salida a Internet del Windows Server y del Ubuntu Server, y DHCP para todas las VLAN · ✅ **Práctica completada**

### 🎯 Objetivo

Conectar a Internet la infraestructura del grupo: el Windows Server con el servicio DHCP, el Ubuntu Server y los
clientes Linux. El switch Cisco de capa 3 y el router son **compartidos con otros grupos**, así que solo tocamos
nuestras VLAN (110, 120, 130 y 199) y los puertos Gi0/1 a Gi0/10.

| Equipo | Interfaz | Dirección IP | Función |
|---|---|---|---|
| Switch `SW-BIL-3560` | Vlan110 | `10.1.10.1/24` | Puerta de enlace de los servidores |
| Switch `SW-BIL-3560` | Vlan120, Vlan130, Vlan199 | `10.1.20.1`, `10.1.30.1`, `10.1.99.1` | Puertas de enlace de las otras VLAN |
| Switch `SW-BIL-3560` | Gi0/47 | `172.16.2.2/30` | Enlace con el router |
| `RouterInternet` (Cisco 2921) | Gi0/0 | `172.16.2.1/30` | Enlace con el switch |
| `RouterInternet` (Cisco 2921) | Gi0/2 | `10.2.1.150/24` (DHCP) | Salida a la red del centro |
| Proxmox (`sede`) | vmbr0 | `10.1.10.2` | Host de las máquinas virtuales |
| Windows Server (`WS2025-ASIX01`) | Ethernet | `10.1.10.10/24` (fija) | Servidor DHCP |
| Ubuntu Server (`valencia2`) | ens18 | `10.1.10.20/24` (reserva) | Servidor |
| DNS del centro | | `10.239.3.7` | Resolución de nombres |

### Paso 1 · Análisis de la red actual

Revisamos el switch: nuestras SVI ya tienen IP, pero solo la `Vlan110` está `up/up` porque es la única VLAN con equipos conectados.

```text
show ip interface brief
show ip route
show vlan brief
```

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-01-switch-show-ip-interface-brief.png" alt="show ip interface brief en el switch" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/01_switch_show_ip_interface_brief.jpg">Foto original</a></sub>
</p>

El switch tiene una ruta por defecto hacia `172.16.2.1` por Gi0/47 (el router) y nuestra red `10.1.10.0` aparece como conectada.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-02-switch-show-ip-route.png" alt="show ip route en el switch" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/02_switch_show_ip_route.jpg">Foto original</a></sub>
</p>

Los puertos Gi0/1, Gi0/2, Gi0/3, Gi0/9 y Gi0/10 están en la VLAN 110, el Gi0/4 en la 199 y del Gi0/5 al Gi0/8 en la VLAN 1.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-03-switch-show-vlan-brief.png" alt="show vlan brief" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/03_switch_show_vlan_brief.jpg">Foto original</a></sub>
</p>

El Windows Server tiene la IP fija `10.1.10.10/24`, pero **sin puerta de enlace** y con los DNS `fec0` que pone Windows cuando no hay ninguno, así que no puede salir de su red.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-04-windows-ipconfig-inicial.png" alt="ipconfig inicial del Windows Server" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/04_windows_ipconfig_inicial.jpg">Foto original</a></sub>
</p>

En Proxmox, la tarjeta de la VM está en `vmbr0` sin etiqueta VLAN: hereda la VLAN del puerto del switch donde está Proxmox (VLAN 110).

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-05-proxmox-xarxa-vm-windows.png" alt="Tarjeta de red de la VM del Windows Server" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/05_proxmox_xarxa_vm_windows.jpg">Foto original</a></sub>
</p>

### Paso 2 · Red del Windows Server

Ponemos la puerta de enlace y el DNS del centro con `netsh`:

```text
netsh interface ipv4 set address name="Ethernet" static 10.1.10.10 255.255.255.0 10.1.10.1
netsh interface ipv4 set dnsservers name="Ethernet" static 10.239.3.7 primary
```

El aviso «El servidor DNS configurado es incorrecto o no existe» sale porque `netsh` valida el DNS y en ese momento todavía no había salida. La configuración se guarda igualmente.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-06-windows-netsh.png" alt="netsh" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/06_windows_netsh_dns_error_validacio.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-07-windows-ipconfig-corregit.png" alt="ipconfig corregido" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/08_windows_ipconfig_corregit.jpg">Foto original</a></sub>
</p>

### Paso 3 · Diagnóstico de la conectividad

El Windows llega a la puerta de enlace pero **no al router**, y `tracert` se queda en el primer salto: el paquete sale, pero la respuesta no vuelve.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-08-windows-ping.png" alt="ping a la puerta de enlace y al router" width="500">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/09_windows_ping_gateway_ok_router_ko.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-09-windows-tracert.png" alt="tracert -d 8.8.8.8" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/16_windows_tracert.jpg">Foto original</a></sub>
</p>

Desde el switch, con origen en la VLAN 110, tampoco responde. Con CDP vemos que el único vecino es `RouterInternet` (Cisco 2921) en Gi0/47: salimos por el router común. La IP del switch en ese enlace es `172.16.2.2`.

```text
ping 172.16.2.1 source vlan 110
show cdp neighbors
show ip interface brief | include 0/47
```

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-10-switch-ping-cdp.png" alt="ping desde la VLAN 110 y CDP" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/10_switch_ping_source_vlan110_i_cdp.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-11-switch-gi047.png" alt="IP del switch en Gi0/47" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/11_switch_ip_gi0-47.jpg">Foto original</a></sub>
</p>

Entramos al router (`telnet 172.16.2.1`). Sale por Gi0/2 (`10.2.1.150` por DHCP) y tiene rutas hacia otras sedes, pero **ninguna hacia `10.1.x.x`**: por eso las respuestas no vuelven.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-12-router-interfaces-rutes.png" alt="Interfaces y rutas del router" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/17_router_interfaces_i_rutes.jpg">Foto original</a></sub>
</p>

El NAT usa la ACL `ACL_NAT_INTERNET`, y la línea 20 (`10.0.0.0 0.255.255.255`) ya incluye nuestra red, así que no hay que tocarla.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-13-router-nat-acl.png" alt="NAT y ACL del router" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/19_router_nat_i_acl.jpg">Foto original</a></sub>
</p>

El router llega a su puerta de enlace (`10.2.1.254`) pero ni él hace ping a `8.8.8.8` ni a `10.239.3.7`. Con `telnet 8.8.8.8 53` la conexión se **abre**: el router sí tiene Internet, lo que pasa es que **la red del centro bloquea el ping (ICMP)** hacia fuera. Por eso comprobaremos la conectividad con DNS, TCP y navegación.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-14-router-ping-gateway-dns.png" alt="ping a la puerta de enlace y al DNS del centro" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/20_router_ping_gateway_centre.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-15-router-telnet-53-dhcp.png" alt="telnet al puerto 53 y concesión DHCP" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/21_router_telnet_53_i_dhcp_lease.jpg">Foto original</a></sub>
</p>

### Paso 4 · Ruta de vuelta en el router

Añadimos en el router la ruta hacia todas nuestras VLAN (`10.1.0.0/16`) a través del switch:

```text
configure terminal
ip route 10.1.0.0 255.255.0.0 172.16.2.2
end
show ip route | include 10.1
```

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-16-router-ruta-10-1.png" alt="Ruta 10.1.0.0/16 en el router" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/22_router_ruta_10-1_afegida.jpg">Foto original</a></sub>
</p>

El ping del router al Windows falla porque el cortafuegos de Windows Server bloquea el ping entrante, pero no afecta a la salida a Internet. Desde el Windows, ahora el router responde y el DNS del centro resuelve `google.com` (`forcesafesearch.google.com` es el filtro de búsqueda segura del centro).

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-17-windows-ping-router-nslookup.png" alt="ping al router y nslookup" width="500">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/24_windows_ping_router_i_nslookup_ok.jpg">Foto original</a></sub>
</p>

> ⚠️ **Pendiente:** pedir al profesor que guarde la configuración del router (`copy running-config startup-config`). Si no, la ruta se pierde al reiniciarlo.

### Paso 5 · Servidor DHCP

El servicio no tenía ninguna opción configurada y el ámbito `10.1.10.0` ya existía, así que creamos los otros tres, uno por VLAN, con el rango `.100` a `.200` para no chocar con las IP fijas.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-18-dhcp-estat-inicial.png" alt="Estado inicial del DHCP" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/25_dhcp_estat_inicial.jpg">Foto original</a></sub>
</p>

El ámbito de la VLAN 199 se creó por error con la red `10.1.40.0`. Lo borramos y lo creamos bien como `10.1.99.0`:

```powershell
Remove-DhcpServerv4Scope -ScopeId 10.1.40.0 -Force
Add-DhcpServerv4Scope -Name "VLAN199-Gestio" -StartRange 10.1.99.100 -EndRange 10.1.99.200 -SubnetMask 255.255.255.0 -State Active
```

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-19-dhcp-ambits-errada.png" alt="Ámbitos con el error 10.1.40.0" width="500">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/27_dhcp_scopes_amb_error_10-1-40.jpg">Foto original</a></sub>
</p>

Después ponemos la puerta de enlace (opción 3) de cada ámbito y el DNS (opción 6) para todo el servidor, y corregimos la errata del nombre del ámbito 199 (`VALN199`).

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-20-dhcp-opcions.png" alt="Opciones de puerta de enlace y DNS" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/29_dhcp_opcions_router_dns.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-21-dhcp-ambits-correctes.png" alt="Ámbitos y DNS correctos" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/30_dhcp_scopes_i_dns_correctes.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-22-dhcp-opcio-router.png" alt="Puerta de enlace por ámbito" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/31_dhcp_opcio_router_per_scope.jpg">Foto original</a></sub>
</p>

| Ámbito | VLAN | Rango | Puerta de enlace |
|---|---|---|---|
| `10.1.10.0/24` | 110 Servidors | `.100` a `.200` | `10.1.10.1` |
| `10.1.20.0/24` | 120 Comercial | `.100` a `.200` | `10.1.20.1` |
| `10.1.30.0/24` | 130 Administració | `.100` a `.200` | `10.1.30.1` |
| `10.1.99.0/24` | 199 Gestió | `.100` a `.200` | `10.1.99.1` |

DNS (opción 6) `10.239.3.7` para todos. Concesión de 8 días.

> ℹ️ Los ámbitos de las VLAN 120, 130 y 199 solo funcionarán cuando el switch tenga `ip helper-address 10.1.10.10` en esas SVI, porque el servidor DHCP está en la VLAN 110.

Para la IP fija del Ubuntu Server sacamos su MAC de Proxmox (`BC:24:11:F9:19:D2`) y creamos una reserva:

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-23-proxmox-xarxa-vm-ubuntu.png" alt="Tarjeta de red de la VM del Ubuntu Server" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/32_proxmox_xarxa_vm_ubuntu.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-24-dhcp-reserva.png" alt="Reserva del Ubuntu Server" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/33_dhcp_reserva_ubuntu.jpg">Foto original</a></sub>
</p>

### Paso 6 · Ubuntu Server

La red la gestionaba cloud-init con el fichero vacío (`ethernets: {}`), así que `ens18` estaba `DOWN` y sin IP.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-25-ubuntu-netplan-cloud-init.png" alt="netplan de cloud-init vacío" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/34_ubuntu_netplan_cloud_init.jpg">Foto original</a></sub>
</p>

Desactivamos la red de cloud-init y creamos un netplan con DHCP:

```yaml
# /etc/cloud/cloud.cfg.d/99-disable-network-config.cfg
network: {config: disabled}
```

```yaml
# /etc/netplan/01-dhcp.yaml
network:
  version: 2
  ethernets:
    ens18:
      dhcp4: true
      dhcp-identifier: mac
```

Sin `dhcp-identifier: mac` cogía la IP `10.1.10.100` y no la de la reserva, porque Ubuntu se identifica ante el DHCP con un DUID y no con la MAC. Los avisos de `netplan apply` salen porque el fichero aún no tenía permisos `600`.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-27-ubuntu-dhcp-10-1-10-100.png" alt="Ubuntu con IP 10.1.10.100" width="700">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/36_ubuntu_dhcp_10-1-10-100.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-26-ubuntu-fitxers-xarxa.png" alt="Ficheros de cloud-init y netplan" width="600">
  <br><sub>Recreación (no hay foto de este paso)</sub>
</p>

```bash
sudo chmod 600 /etc/netplan/01-dhcp.yaml
sudo netplan apply
```

Ahora tiene la IP de la reserva (`10.1.10.20`) y resuelve nombres. El ping a `8.8.8.8` falla por el filtro de ICMP del centro.

<p align="center">
  <img src="../Imgs/practica5/capturas/p5-28-ubuntu-reserva-nslookup.png" alt="Ubuntu con la IP de la reserva" width="600">
  <br><sub>📷 <a href="../Imgs/practica5/fotos/37_ubuntu_reserva_10-1-10-20_nslookup.jpg">Foto original</a></sub>
</p>

### Paso 7 · Verificación

| Equipo | Configuración IP | Pruebas | Estado |
|---|---|---|---|
| Windows Server | `10.1.10.10` fija, puerta `10.1.10.1`, DNS `10.239.3.7` | `ping 10.1.10.1`, `ping 172.16.2.1`, `nslookup google.com` | ✅ |
| Ubuntu Server | `10.1.10.20` por reserva DHCP, puerta `10.1.10.1` | `ip -br a`, `ip r`, `nslookup google.com` | ✅ |
| Cliente Linux virtual | | | ⏳ Pendiente |
| Cliente Linux físico | | | ⏳ Pendiente |

### ⚠️ Incidencias y soluciones

| Incidencia | Causa | Solución |
|---|---|---|
| El Windows Server no salía de su red | No tenía puerta de enlace ni DNS | `netsh` con puerta `10.1.10.1` y DNS `10.239.3.7` |
| Desde `10.1.x.x` no se contestaba al router | Al router le faltaba la ruta de vuelta | `ip route 10.1.0.0 255.255.0.0 172.16.2.2` |
| El ping a `8.8.8.8` siempre falla | La red del centro filtra el ICMP | Comprobar con `telnet` al puerto 53, `nslookup` y navegación |
| Ámbito de la VLAN 199 con la red `10.1.40.0` | Errata en el comando | Borrado y creado de nuevo como `10.1.99.0` |
| El Ubuntu Server no tenía red | cloud-init con `ethernets` vacío | Desactivar la red de cloud-init y netplan con DHCP |
| El Ubuntu no cogía la reserva | Se identifica con DUID y no con la MAC | `dhcp-identifier: mac` en netplan |

### ✅ Resultado

- [x] Windows Server y Ubuntu Server con salida a Internet (comprobado con DNS y TCP).
- [x] Ruta `10.1.0.0/16` añadida en el router.
- [x] Un ámbito DHCP por VLAN, con su puerta de enlace y el DNS del centro.
- [x] Reserva DHCP `10.1.10.20` para el Ubuntu Server.
- [ ] Probar Internet en los clientes Linux (virtual y físico).
- [ ] Guardar la configuración del router y poner `ip helper-address` en las SVI 120, 130 y 199.

> 📄 Memoria completa: [Pràctiques 1-6 (PDF)](../Documentacio/Practiques_1-6_Seu_Valencia.pdf).

---

<a id="practica-6"></a>

## Práctica 6 · Servicio DNS y réplica de zonas

> **11 de diciembre de 2026** · BIND 9 como servidor autoritativo de `valencia.pi.com` y réplica en el servidor común de Oviedo · ✅ **Práctica completada**

### 🎯 Objetivo

Desplegar un servidor DNS **autoritativo** con **BIND 9** en el servidor de la sede (`sede`, Debian 12 con Proxmox) para la zona `valencia.pi.com`, y conseguir que el servidor común de Oviedo tenga una copia de la zona como **secundario**.

| Equipo | Nombre DNS | Función | IP |
|---|---|---|---|
| `sede` | `ns1.valencia.pi.com` | Primario autoritativo (BIND 9.18) | `10.1.10.2` |
| `srv-oviedo` | `ns2.valencia.pi.com` | Secundario común | `192.168.1.100` |
| `WS2025-ASIX01` | `dc.valencia.pi.com` | Windows Server (DHCP) y cliente de pruebas | `10.1.10.10` |
| `pc3` | `client1.valencia.pi.com` | Cliente Linux de pruebas | `10.1.10.250` |
| — | `mail.valencia.pi.com` | Servidor de correo (MX) | `10.1.10.99` |

### Paso 1 · Instalación de BIND 9

Comprobamos que `vmbr0` tiene la IP `10.1.10.2/24` (la de ns1) e instalamos BIND y las herramientas de prueba.

```bash
ip a
apt update
apt install bind9 bind9utils dnsutils
```

> ℹ️ Los errores en rojo de `apt update` son de los repositorios de pago de Proxmox (`enterprise.proxmox.com`, error 401) y no afectan a la instalación.

### Paso 2 · Configuración como servidor autoritativo

Editamos `/etc/bind/named.conf.options` para que el servidor sea **solo autoritativo**: sin recursión y, por defecto, sin permitir transferir la zona a nadie.

```text
options {
    directory "/var/cache/bind";
    listen-on { any; };
    listen-on-v6 { any; };
    allow-query { any; };
    recursion no;
    allow-transfer { none; };
    dnssec-validation auto;
};
```

En la primera prueba `named-checkconf` detectó una errata en la línea 7 (`allow-tranfer` en lugar de `allow-transfer`) y el servicio no arrancaba. Tras corregirla hubo que desbloquear el servicio, porque systemd lo había bloqueado por intentar arrancarlo demasiadas veces.

```bash
named-checkconf
systemctl reset-failed named
systemctl restart named
systemctl status named
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-05-checkconf-correcte.png" alt="BIND activo tras corregir la errata" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/05_checkconf_correcte.jpg">Foto original</a></sub>
</p>

El servicio queda `active (running)`. Las líneas `FORMERR` aparecen porque BIND consulta los servidores raíz al arrancar y la red del centro no lo permite; no afectan a la práctica.

### Paso 3 · Creación de la zona `valencia.pi.com`

Declaramos la zona como maestra en `/etc/bind/named.conf.local` y creamos el fichero de zona con el SOA, el NS y el registro A de ns1.

```text
zone "valencia.pi.com" {
    type master;
    file "/etc/bind/db.valencia.pi.com";
};
```

| Campo del SOA | Valor | Significado |
|---|---|---|
| Serie | `2026121101` | Versión de la zona (AAAAMMDDnn) |
| Refresh | `3600` | Cada cuánto revisa el secundario la serie |
| Retry | `900` | Espera para reintentar si falla |
| Expire | `604800` | Tiempo que el secundario sirve la zona sin primario (7 días) |
| TTL negativo | `300` | Tiempo que se guarda una respuesta de nombre inexistente |

```bash
named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com
systemctl restart named
dig @localhost valencia.pi.com SOA
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-09-dig-soa-localhost.png" alt="dig SOA con el flag aa" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/09_dig_soa_localhost.jpg">Foto original</a></sub>
</p>

El estado es `NOERROR` y en los flags aparece **`aa`**: el servidor es autoritativo para la zona. El aviso `recursion requested but not available` es normal porque hemos desactivado la recursión.

### Paso 4 · Delegación desde la zona padre

> ✅ **Cerrado.** Este paso no queda pendiente para nuestro grupo.

La delegación consiste en añadir en `pi.com` los NS de `valencia` (ns1 y ns2) con sus registros A de apoyo (`10.1.10.2` y `192.168.1.100`), consultar al padre y comprobar la resolución desde el cliente a través del resolvedor de pruebas.

### Paso 5 · Registros de la sede

Añadimos los registros A de los equipos, el MX y el alias `intranet`, y subimos la serie. Este es el fichero de zona **final** (con ns2, añadido en el paso 7):

```text
$TTL 3600
@       IN  SOA ns1.valencia.pi.com. admin.valencia.pi.com. (
                2026121105 ; serie
                3600       ; refresh
                900        ; retry
                604800     ; expire
                300 )      ; TTL negativo
@       IN  NS  ns1.valencia.pi.com.
ns1     IN  A   10.1.10.2
@       IN  NS  ns2.valencia.pi.com.
ns2     IN  A   192.168.1.100
dc      IN  A   10.1.10.10
client1 IN  A   10.1.10.250
mail    IN  A   10.1.10.99
@       IN  MX  10 mail.valencia.pi.com.
intranet IN CNAME ns1.valencia.pi.com.
```

```bash
named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com
rndc reload valencia.pi.com
```

### Paso 6 · Pruebas desde los clientes

Desde el **Windows Server** (`10.1.10.10`) consultamos directamente a ns1 con `nslookup`:

```text
nslookup ns1.valencia.pi.com 10.1.10.2
nslookup client1.valencia.pi.com 10.1.10.2
nslookup -type=CNAME intranet.valencia.pi.com 10.1.10.2
nslookup -type=MX valencia.pi.com 10.1.10.2
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-12-nslookup-windows.png" alt="Consultas nslookup desde el Windows Server" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/12_nslookup_windows.jpg">Foto original</a></sub>
</p>

La línea `Servidor: UnKnown` es normal porque no tenemos zona inversa; la dirección del servidor consultado es `10.1.10.2`.

Desde el **cliente Linux** (`10.1.10.250`) hacemos las pruebas con `dig`:

```bash
dig @10.1.10.2 dc.valencia.pi.com
dig @10.1.10.2 intranet.valencia.pi.com
dig @10.1.10.2 valencia.pi.com MX
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-13-dig-client-a-cname.png" alt="Consultas dig desde el cliente Linux" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/13_dig_client_a_cname.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-14-dig-client-mx.png" alt="Consulta MX con dig desde el cliente Linux" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/14_dig_client_mx.jpg">Foto original</a></sub>
</p>

| Nombre consultado | Tipo | Valor obtenido | Cliente | Herramienta | Estado |
|---|---|---|---|---|---|
| `ns1.valencia.pi.com` | A | `10.1.10.2` | `10.1.10.10` | nslookup | ✅ |
| `client1.valencia.pi.com` | A | `10.1.10.250` | `10.1.10.10` | nslookup | ✅ |
| `intranet.valencia.pi.com` | CNAME | `ns1.valencia.pi.com` | `10.1.10.10` | nslookup | ✅ |
| `valencia.pi.com` | MX | `10 mail.valencia.pi.com` (`10.1.10.99`) | `10.1.10.10` | nslookup | ✅ |
| `dc.valencia.pi.com` | A | `10.1.10.10` | `10.1.10.250` | dig | ✅ |
| `intranet.valencia.pi.com` | CNAME | `ns1.valencia.pi.com` (`10.1.10.2`) | `10.1.10.250` | dig | ✅ |
| `valencia.pi.com` | MX | `10 mail.valencia.pi.com` (`10.1.10.99`) | `10.1.10.250` | dig | ✅ |

En todas las respuestas la línea `SERVER` muestra `10.1.10.2` y aparece el flag `aa`.

### Paso 7 · Restricción de la transferencia y secundario de Oviedo

Primero comprobamos que un cliente cualquiera **no** puede copiar la zona:

```bash
dig @10.1.10.2 valencia.pi.com AXFR
journalctl -u named | grep -i "denied"
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-15-axfr-denegat.png" alt="Transferencia AXFR denegada al cliente" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/15_axfr_denegat_client.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-16-log-axfr-denied.png" alt="Rechazo de la transferencia en el registro de ns1" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/16_log_axfr_denied.jpg">Foto original</a></sub>
</p>

El cliente recibe `Transfer failed` por el `allow-transfer { none; }` global, y en el registro de ns1 se ve el rechazo de la petición del cliente `10.1.10.250`.

Después autorizamos la transferencia **solo** al secundario de Oviedo y le enviamos avisos `NOTIFY` cuando cambie la zona. Esta opción de la zona sustituye a la global. También añadimos ns2 a la zona (ver fichero del paso 5) y subimos la serie a `2026121103`.

```text
zone "valencia.pi.com" {
    type master;
    file "/etc/bind/db.valencia.pi.com";
    allow-transfer { 192.168.1.100; };
    also-notify { 192.168.1.100; };
    notify yes;
};
```

```bash
named-checkconf
named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com
systemctl restart named
ping -c4 192.168.1.100
```

El ping responde sin pérdidas (4 enviados, 4 recibidos), así que hay conectividad entre los dos servidores.

En **Oviedo** se ha dado de alta la zona como esclava, con ns1 (`10.1.10.2`) como maestro. El fichero se guarda en `/var/cache/bind`, que es donde BIND puede escribir. En el mismo fichero está también la zona `bilbao.pi.com` de otro grupo.

```text
zone "valencia.pi.com" {
    type slave;
    masters { 10.1.10.2; };
    file "/var/cache/bind/db.valencia.pi.com";
};
```

```bash
named-checkconf
systemctl restart named
nc -zv 10.1.10.2 53
journalctl -u named | grep -i "valencia"
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-21a-oviedo-transferencia.png" alt="Transferencia de zona completada en Oviedo" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/21a_oviedo_transferencia.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-21b-oviedo-dig-soa.png" alt="Oviedo responde el SOA con autoridad" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/21b_oviedo_dig_soa.jpg">Foto original</a></sub>
</p>

Oviedo llega al puerto 53 TCP de ns1 (`succeeded`) y la transferencia termina bien: `transferred serial 2026121103` y `Transfer completed`. Las líneas `denied` de las 08:47 son anteriores al alta de la zona. Con `dig @localhost valencia.pi.com SOA` en Oviedo se comprueba que responde con autoridad (`aa`) y la serie `2026121103`.

### Paso 8 · Copia y actualización de la zona

Cambiamos `client1` en ns1 (de `10.1.10.250` a `10.1.10.251`), subimos la serie a `2026121104` y recargamos la zona. Después consultamos los dos servidores desde el cliente:

```bash
named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com
rndc reload valencia.pi.com
dig @10.1.10.2 valencia.pi.com SOA +short
dig @192.168.1.100 valencia.pi.com SOA +short
dig @10.1.10.2 client1.valencia.pi.com +short
dig @192.168.1.100 client1.valencia.pi.com +short
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-26-soa-despres.png" alt="Los dos servidores devuelven la serie y la IP nuevas" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/26_soa_despres.jpg">Foto original</a></sub>
</p>

Oviedo recibe el `NOTIFY`, descarga la zona nueva (`transferred serial 2026121104`) y los dos servidores devuelven la misma serie y la IP nueva de `client1`: el cambio se propaga solo al secundario. Después dejamos `client1` otra vez con `10.1.10.250` (serie `2026121105`) y comprobamos que Oviedo también tiene el valor correcto.

| Momento | Serie en ns1 | Serie en Oviedo | `client1` |
|---|---|---|---|
| Antes del cambio | `2026121103` | `2026121103` | `10.1.10.250` |
| Después del cambio | `2026121104` | `2026121104` | `10.1.10.251` |
| Valor restaurado | `2026121105` | `2026121105` | `10.1.10.250` |

### Paso 9 · Disponibilidad con el primario parado

Paramos BIND en ns1 y preguntamos a los dos servidores desde el cliente:

```bash
systemctl stop named
dig @10.1.10.2 intranet.valencia.pi.com
dig @192.168.1.100 intranet.valencia.pi.com
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-30-primari-parat.png" alt="ns1 parado y Oviedo respondiendo con autoridad" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/30_primari_parat.jpg">Foto original</a></sub>
</p>

ns1 no responde (`connection refused`), pero **Oviedo sigue respondiendo con autoridad** (`aa`) y devuelve `intranet` y la IP de ns1. Después arrancamos ns1 de nuevo (`systemctl start named`) y vuelve a responder con la serie `2026121105`.

### Paso 10 · Validación de las cuatro zonas

Desde el cliente consultamos al secundario el SOA y el registro ns1 de cada zona:

```bash
for z in valencia madrid sevilla bilbao; do
  echo "== $z"
  dig @192.168.1.100 $z.pi.com SOA +short
  dig @192.168.1.100 ns1.$z.pi.com +short
done
```

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-32-quatre-zones.png" alt="Validación de las zonas en el secundario" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/32_quatre_zones.jpg">Foto original</a></sub>
</p>

<p align="center">
  <img src="../Imgs/practica6/capturas/p6-34-primari-madrid-timeout.png" alt="El primario de Madrid no responde (timed out)" width="700">
  <br><sub>📷 <a href="../Imgs/practica6/fotos/34_primari_madrid_timeout.jpg">Foto original</a></sub>
</p>

| Zona | Serie en el primario | Serie en el secundario | Registro comprobado | Estado |
|---|---|---|---|---|
| `valencia.pi.com` | `2026121105` | `2026121105` | `ns1.valencia.pi.com` → `10.1.10.2` | ✅ |
| `madrid.pi.com` | ❌ No accesible (timed out) | `2026121102` | `ns1.madrid.pi.com` → `10.2.10.10` | ⚠️ Correcto solo en el secundario |
| `sevilla.pi.com` | No disponible | No disponible | El grupo aún no había llegado a este punto | ⏳ Pendiente |
| `bilbao.pi.com` | `2026121102` | `2026121102` | `ns1.bilbao.pi.com` → `10.4.20.20` | ✅ |

### ⚠️ Incidencias y soluciones

| Incidencia | Causa | Solución |
|---|---|---|
| `named` no arrancaba | Errata `allow-tranfer` en la línea 7 de `named.conf.options` | Detectada con `named-checkconf` y corregida |
| El servicio seguía bloqueado tras corregir | systemd lo bloquea tras demasiados reinicios fallidos | `systemctl reset-failed named` y reiniciar |
| Errores rojos en `apt update` | Repositorios de pago de Proxmox (error 401) | Ignorados, no afectan a BIND |
| Líneas `FORMERR` al arrancar BIND | La red del centro no deja consultar los servidores raíz | Ignoradas, no afectan a la práctica |
| `denied` en Oviedo a las 08:47 | Eran de antes de dar de alta la zona esclava | Desaparecen al configurar el secundario |
| No se puede configurar la delegación | No sabíamos quién gestiona `pi.com` | ✅ Cerrado |
| El primario de Madrid da `timed out` | No es accesible desde nuestro cliente | ✅ Cerrado |

### ✅ Resultado

- [x] BIND 9 instalado en `sede` como servidor autoritativo (sin recursión).
- [x] Zona `valencia.pi.com` con SOA, NS, A, MX y CNAME, comprobada con `named-checkzone`.
- [x] Pruebas correctas desde el Windows Server (`nslookup`) y desde el cliente Linux (`dig`).
- [x] Transferencia de zona restringida al secundario de Oviedo (`192.168.1.100`) y `NOTIFY` activo.
- [x] Oviedo mantiene la copia y se actualiza sola al subir la serie.
- [x] Con ns1 parado, Oviedo sigue respondiendo con autoridad.

> 📄 Memoria completa: [Pràctica 6 (PDF)](../Documentacio/Practica_6_DNS_Seu_Valencia.pdf) · [Word](../Documentacio/Practica_6_DNS_Seu_Valencia.docx) · incluida también en el [PDF general de las prácticas 1-6](../Documentacio/Practiques_1-6_Seu_Valencia.pdf).

---

<a id="estado-actual"></a>

## Estado actual del proyecto

> **Actualizado el 18 de diciembre de 2026** · 🟢 **Estado correcto**

Las prácticas 1 a 6 están terminadas. Los servidores ya tienen salida a Internet, el DHCP tiene un ámbito para cada VLAN y la zona `valencia.pi.com` está publicada en `ns1` y replicada en Oviedo.

La documentación está al día: la memoria de las prácticas 1 a 6 está en el [PDF general](../Documentacio/Practiques_1-6_Seu_Valencia.pdf) y las capturas de la práctica 6 son recreaciones limpias de las fotos del laboratorio.

| Componente | Estado |
|---|---|
| Servidor Proxmox (`sede`) | ✅ Funcionando |
| Switch Catalyst 3560 y VLAN 110, 120, 130 y 199 | ✅ Funcionando |
| Ruta `10.1.0.0/16` en el router | ✅ Añadida · ⚠️ falta guardarla |
| MV Windows Server 2025 · DHCP | ✅ Internet y ámbitos para las cuatro VLAN |
| MV Ubuntu Server | ✅ Internet e IP por reserva DHCP (`10.1.10.20`) |
| Clientes Linux (virtual y físico) | ⏳ Falta probar Internet |
| DHCP Snooping | ✅ Activo |
| DNS primario `ns1` (BIND 9 en `sede`) | ✅ Zona `valencia.pi.com` autoritativa |
| DNS secundario `ns2` (Oviedo) | ✅ Réplica automática de la zona (serie `2026121105`) |
| Memoria de las prácticas 1 a 6 | ✅ [PDF general](../Documentacio/Practiques_1-6_Seu_Valencia.pdf) actualizado |

### 🎯 Siguiente objetivo: mejorar las VLAN

Ahora el grupo se centra en **mejorar la configuración de las VLAN** de la sede. Líneas de trabajo previstas:

- [ ] Revisar la asignación de puertos de acceso de cada VLAN y documentarla en una tabla.
- [ ] Llevar las VLAN hasta Proxmox (enlace troncal 802.1Q y bridge con VLAN) para que cada máquina virtual esté en su VLAN.
- [ ] Hacer que el DHCP de Windows Server llegue a todas las VLAN (`ip helper-address 10.1.10.10` en las SVI 120, 130 y 199). Los ámbitos ya están creados.
- [ ] Probar Internet en los clientes Linux (`ip -br a`, `ip r`, `nslookup google.com`, `sudo apt update`).
- [ ] Ajustar DHCP Snooping a las VLAN de la sede.
- [ ] Guardar y documentar la configuración final del switch (`show running-config`).
