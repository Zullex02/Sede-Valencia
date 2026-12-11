Diario de trabajo · Miquel Ibor Lurbe

Rol: Secretario

Semana del 12 al 16 de octubre

Objetivo

Organizar la infraestructura inicial de la sede, instalar Proxmox y configurar las VLAN del switch.

Trabajo realizado

Durante esta semana participé en las primeras tareas de configuración de la infraestructura de red.

* Comprobamos la conexión con el router mediante consola.
* Instalamos Proxmox en el servidor de la sede.
* Configuramos el hostname sede y la IP 10.1.10.2/24.
* Revisamos el esquema de direccionamiento de las VLAN.
* Accedimos al switch Cisco Catalyst 3560 mediante Telnet.
* Creamos las VLAN 110, 120, 130 y 199.
* Asignamos las direcciones IP correspondientes a cada VLAN.
* Configuramos los puertos del switch y guardamos los cambios.

Como secretario, fui recogiendo la información de las tareas y las configuraciones realizadas para mantener documentado el progreso del grupo.

Resultado

Conseguimos instalar Proxmox y dejar configuradas las cuatro VLAN del switch, con sus respectivas direcciones IP y puertos asignados.

⸻

Semana del 19 al 23 de octubre

Objetivo

Crear una máquina virtual Ubuntu en Proxmox y preparar su configuración para la instalación del sistema operativo.

Trabajo realizado

Durante esta semana trabajamos con el panel de administración de Proxmox.

* Accedimos al servidor utilizando el usuario root.
* Subimos la ISO de Ubuntu 25.04 al almacenamiento local.
* Creamos la máquina virtual con el ID 100 y el nombre Ubuntu-Cliente.
* Seleccionamos la imagen ISO correspondiente.
* Configuramos el firmware OVMF (UEFI).
* Seleccionamos el controlador VirtIO SCSI.
* Creamos un disco virtual de 32 GB en local-lvm.

Como secretario, fui organizando los datos de configuración de la máquina virtual y anotando los pasos realizados para poder documentarlos posteriormente.

Resultado

Conseguimos crear correctamente la máquina virtual Ubuntu-Cliente en Proxmox y dejarla preparada para instalar el sistema operativo.

⸻

Semana del 2 al 6 de noviembre

Objetivo

Instalar y configurar las máquinas virtuales necesarias para completar la infraestructura de la sede.

Trabajo realizado

Durante esta semana trabajamos en la instalación de los tres sistemas operativos previstos:

* Ubuntu Server: instalación y configuración del servidor Linux.
* Linux Mint: instalación y configuración del equipo cliente.
* Windows Server 2025: instalación y configuración del servidor Windows.

También tuvimos algunos problemas durante el proceso:

* El instalador de Windows Server 2025 no detectaba los discos duros.
* Tuvimos dificultades para formatear los discos mediante las directivas de Windows.

Después de revisar la configuración, conseguimos solucionar ambas incidencias y completar la instalación.

Como secretario, me encargué de recopilar la información de los avances, los problemas encontrados y las soluciones aplicadas para mantener actualizada la documentación del proyecto.

Resultado

Conseguimos instalar, configurar las tres máquinas virtuales y solucionar los problemas relacionados con los discos.

⸻

Semana del 9 al 13 de noviembre

Objetivo

Configurar Windows Server 2025 y preparar los servicios necesarios para la administración de la red de la sede.

Trabajo realizado

Durante esta semana continuamos trabajando en la configuración del servidor Windows.

* Configuramos Windows Server 2025 en modo UEFI/GPT.
* Organizamos los discos y creamos los volúmenes D:, E: y F:.
* Configuramos la dirección IP fija 10.1.10.10/24.
* Instalamos y configuramos el servicio DHCP.
* Creamos el ámbito correspondiente a la VLAN 110.
* Instalamos Ubuntu Server para utilizarlo como servidor DHCP no autorizado.
* Configuramos DHCP Snooping en el switch Cisco para bloquear servidores DHCP no autorizados.

Como secretario, fui recopilando las configuraciones y los pasos realizados para mantener documentado el trabajo del grupo.

Resultado

Conseguimos configurar Windows Server 2025, instalar el servicio DHCP y activar DHCP Snooping para mejorar la seguridad de la red.

⸻

Semana del 30 de noviembre al 4 de diciembre

Objetivo

Conseguir que los servidores de la sede tuvieran conexión a Internet y ampliar la configuración DHCP a todas las VLAN.

Trabajo realizado

Durante esta semana trabajamos en la configuración de la red y en la solución de los problemas de conectividad.

* Revisamos las interfaces y las rutas del switch Cisco.
* Comprobamos la asignación de los puertos a las diferentes VLAN.
* Configuramos la puerta de enlace y el DNS del centro en Windows Server 2025.
* Realizamos pruebas de conectividad mediante ping, tracert y nslookup.
* Detectamos que faltaba una ruta de retorno en el router hacia nuestra red 10.1.0.0/16.
* Añadimos la ruta estática a través del switch.
* Revisamos la configuración NAT del router.
* Creamos los ámbitos DHCP correspondientes a las VLAN 120, 130 y 199.
* Configuramos las puertas de enlace de cada ámbito y el DNS del centro (10.239.3.7).
* Creamos una reserva DHCP para Ubuntu Server utilizando su dirección MAC.
* Configuramos Netplan en Ubuntu Server para que recibiera automáticamente su dirección IP.
* Comprobamos que Ubuntu recibía correctamente la IP reservada 10.1.10.20.

También encontramos algunos problemas, como la configuración incorrecta inicial del ámbito de la VLAN 199 y la identificación DHCP de Ubuntu, que conseguimos solucionar.

Como secretario, fui recopilando los comandos, las incidencias y las soluciones aplicadas para mantener actualizada la documentación de la práctica.

Resultado

Conseguimos que Windows Server 2025 y Ubuntu Server tuvieran salida a Internet y dejamos configurados los cuatro ámbitos DHCP, uno para cada VLAN.

⸻

Semana del 7 al 10 de diciembre

Objetivo

Revisar el estado de la infraestructura y preparar las siguientes mejoras de la red de la sede.

Trabajo realizado

Durante esta semana revisamos el funcionamiento general de los servidores y las VLAN después de completar las cinco primeras prácticas.

* Comprobamos que Proxmox y las máquinas virtuales funcionaban correctamente.
* Revisamos la configuración de las cuatro VLAN.
* Verificamos que Windows Server 2025 y Ubuntu Server tenían salida a Internet.
* Comprobamos que los cuatro ámbitos DHCP estaban creados.
* Revisamos las tareas que todavía quedaban pendientes para mejorar la infraestructura.
* Identificamos la necesidad de configurar un enlace troncal 802.1Q entre el switch y Proxmox.
* También dejamos pendiente configurar ip helper-address 10.1.10.10 en las VLAN 120, 130 y 199.

Como secretario, me encargué de recopilar los resultados obtenidos y actualizar la información del proyecto, dejando registradas las tareas pendientes para las siguientes sesiones.

Resultado

Conseguimos completar las cinco primeras prácticas y dejar funcionando los servidores principales con conexión a Internet.

Todavía queda pendiente comprobar la conectividad de los clientes Linux, guardar permanentemente la configuración del router y mejorar la segmentación de las VLAN.
