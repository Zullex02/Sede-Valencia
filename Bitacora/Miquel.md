# Diario de trabajo · Miquel Ibor Lurbe

**Rol:** Secretario

## Semana del 12 al 16 de octubre

### Objetivo
Organizar la infraestructura inicial de la sede, instalar Proxmox y configurar las VLAN del switch.

### Trabajo realizado
Durante esta semana participé en las primeras tareas de configuración de la infraestructura de red.

- Comprobamos la conexión con el router mediante consola.
- Instalamos Proxmox en el servidor de la sede.
- Configuramos el hostname `sede` y la IP `10.1.10.2/24`.
- Revisamos el esquema de direccionamiento de las VLAN.
- Accedimos al switch Cisco Catalyst 3560 mediante Telnet.
- Creamos las VLAN 110, 120, 130 y 199.
- Asignamos las direcciones IP correspondientes a cada VLAN.
- Configuramos los puertos del switch y guardamos los cambios.

Como secretario, fui recogiendo la información de las tareas y las configuraciones realizadas para mantener documentado el progreso del grupo.

### Resultado
Conseguimos instalar Proxmox y dejar configuradas las cuatro VLAN del switch, con sus respectivas direcciones IP y puertos asignados.

---

## Semana del 19 al 23 de octubre

### Objetivo
Crear una máquina virtual Ubuntu en Proxmox y preparar su configuración para la instalación del sistema operativo.

### Trabajo realizado
Durante esta semana trabajamos con el panel de administración de Proxmox.

- Accedimos al servidor utilizando el usuario root.
- Subimos la ISO de Ubuntu 25.04 al almacenamiento local.
- Creamos la máquina virtual con el ID `100` y el nombre `Ubuntu-Cliente`.
- Seleccionamos la imagen ISO correspondiente.
- Configuramos el firmware OVMF (UEFI).
- Seleccionamos el controlador VirtIO SCSI.
- Creamos un disco virtual de 32 GB en `local-lvm`.

Como secretario, fui organizando los datos de configuración de la máquina virtual y anotando los pasos realizados para poder documentarlos posteriormente.

### Resultado
Conseguimos crear correctamente la máquina virtual Ubuntu-Cliente en Proxmox y dejarla preparada para instalar el sistema operativo.

---

## Semana del 2 al 6 de noviembre

### Objetivo
Instalar y configurar las máquinas virtuales necesarias para completar la infraestructura de la sede.

### Trabajo realizado
Durante esta semana trabajamos en la instalación de los tres sistemas operativos previstos:

- **Ubuntu Server:** instalación y configuración del servidor Linux.
- **Linux Mint:** instalación y configuración del equipo cliente.
- **Windows Server 2025:** instalación y configuración del servidor Windows.

También tuvimos algunos problemas durante el proceso:

- El instalador de Windows Server 2025 no detectaba los discos duros.
- Tuvimos dificultades para formatear los discos mediante las directivas de Windows.

Después de revisar la configuración, conseguimos solucionar ambas incidencias y completar la instalación.

Como secretario, me encargué de recopilar la información de los avances, los problemas encontrados y las soluciones aplicadas para mantener actualizada la documentación del proyecto.

### Resultado
Conseguimos instalar y configurar las tres máquinas virtuales, solucionar los problemas relacionados con los discos y dejar preparada la
