# 🖼️ Imatges

Captures i fotos de les pràctiques. El nom segueix el format `pX-NN-descripcio.jpg`,
on `pX` és la pràctica i `NN` el pas on s'utilitza a la [bitàcora setmanal](../Bitacora/Setmanal.md).

## 🖥️ Captures recreades (`capturas/`)

La carpeta [`capturas/`](./capturas) conté versions netes, en format PNG, de les fotos dels punts
importants: els mateixos comandos, valors i eixides, però sense reflexos ni persones de fons.
Són les que s'utilitzen a la [bitàcora setmanal](../Bitacora/Setmanal.md), amb un enllaç a la foto original.

- Es generen amb [`capturas/generar.js`](./capturas/generar.js) (Node + Playwright): `node generar.js <carpeta_eixida>`.
- `p4-NN-*.png`: pràctica 4 (Windows Server, DHCP i DHCP Snooping) per a la memòria en PDF. Es generen amb
  [`capturas/generar_p4.js`](./capturas/generar_p4.js). No hi ha fotos de la pràctica 4: les dades reals (VM 102 amb Intel E1000,
  IP sense porta d'enllaç, àmbit `VLAN110-Servidors` sense opcions, switch `SW-BIL-3560`) s'han tret de les fotos de la pràctica 5.
  Els discs, els volums, el servidor DHCP fals, el client i el DHCP Snooping mantenen els valors planificats.
- `p4-ubuntu-NN-*.png`: instal·lació d'Ubuntu Server (pràctica 4). No hi ha foto original: es generen amb
  [`capturas/generar_ubuntu.js`](./capturas/generar_ubuntu.js) amb les dades reals de la VM 101 (`valencia2`, usuari `sede`, `ens18` sense xarxa).
- `p5-NN-*.png`: pràctica 5 (connectivitat a Internet). Es generen amb
  [`capturas/generar_p5.js`](./capturas/generar_p5.js) a partir de les fotos de [`p5/`](./p5).
  La `p5-26` (fitxers de cloud-init i netplan) no té foto: és el contingut dels fitxers que vam crear.
- `p6-NN-*.png`: pràctica 6 (servei DNS). Es generen amb [`capturas/generar_p6.js`](./capturas/generar_p6.js)
  a partir de les fotos de [`p6/`](./p6), amb el mateix número de foto, i després es redueixen a 128 colors.
  Les línies que la foto talla per la dreta (el SOA complet, els logs de `apt`) es completen amb el valor que es veu en altres captures,
  s'omet el progrés de descàrrega d'`apt` i una línia mig tapada pel cursor (`systemctl st… named`) a la foto 31.
- `p2-08-asignar-puertos.png` substitueix les dues fotos `p2-08a` i `p2-08b`.
- A les captures s'han omés els errors de teclat (contrasenyes fallides, `erxit`, `show ip brief`) i,
  al resum de Proxmox, el correu electrònic.

## Pràctica 2 · Router, Proxmox i VLANs (12-18 d'octubre)

| Fitxer | Contingut |
|---|---|
| `p2-01-consola-router.jpg` | Connexió per consola sèrie al router (`microcom`) |
| `p2-02-resumen-proxmox.jpg` | Resum de la instal·lació de Proxmox VE (IP, gateway, DNS) |
| `p2-03-esquema-vlan.jpg` | Esquema de xarxa i direccionament de les VLANs |
| `p2-04-telnet-switch.jpg` | Accés per Telnet al switch Catalyst 3560 |
| `p2-05a-crear-vlan.jpg` | Creació de les VLANs 110, 120, 130 i 199 |
| `p2-05b-ip-vlan.jpg` | Assignació d'IPs a les interfícies VLAN |
| `p2-06-show-vlan-brief.jpg` | Comprovació amb `show vlan brief` |
| `p2-07-show-ip-interface-brief.jpg` | Comprovació amb `show ip interface brief` |
| `p2-08a-asignar-puertos.jpg` | Assignació de ports a cada VLAN i `write memory` |
| `p2-08b-asignar-puertos.jpg` | Una altra foto de l'assignació de ports |
| `p2-extra-instalacion-pterm.jpg` | Instal·lació de l'emulador de terminal PuTTY (pterm) |

## Pràctica 3 · Màquina virtual Ubuntu a Proxmox (19-25 d'octubre)

| Fitxer | Contingut |
|---|---|
| `p3-01-login-proxmox.jpg` | Accés al panell de Proxmox com a root |
| `p3-02-subir-iso.jpg` | Pujada de la ISO d'Ubuntu 25.04 |
| `p3-03-crear-mv.jpg` | Creació de la MV 100 «Ubuntu-Cliente» |
| `p3-04-seleccion-iso.jpg` | Selecció de la ISO i del tipus de SO |
| `p3-05-sistema.jpg` | Configuració del sistema (OVMF/UEFI, VirtIO SCSI) |
| `p3-06-disco.jpg` | Configuració del disc de 32 GB |

## Pràctica 5 · Connectivitat a Internet (4 de desembre)

Les 37 fotos originals estan a la carpeta [`p5/`](./p5) (reduïdes a 1400 px). La bitàcora utilitza les captures
recreades `capturas/p5-*.png` i enllaça cada una amb la seua foto.

| Fotos | Contingut |
|---|---|
| `01` a `03` | Estat del switch: `show ip interface brief`, `show ip route`, `show vlan brief` |
| `04` a `09` | Windows Server: `ipconfig`, xarxa de la VM a Proxmox, `netsh` i proves de `ping` |
| `10` a `14` | Switch: `ping` des de la VLAN 110, CDP, Gi0/47 i proves de NAT i ACL (que estan al router) |
| `15` | `ping 8.8.8.8` des del PC del laboratori (el centre filtra l'ICMP) |
| `16` | Windows Server: `tracert -d 8.8.8.8` |
| `17` a `23` | Router: interfícies, rutes, NAT, ACL, `telnet 8.8.8.8 53` i ruta `10.1.0.0/16` |
| `24` | Windows Server: `ping` al router i `nslookup` correctes |
| `25` a `33` | Servidor DHCP: àmbits, opcions i reserva de l'Ubuntu Server |
| `34` a `37` | Ubuntu Server: cloud-init, netplan amb DHCP i IP de la reserva |

## Pràctica 6 · Servei DNS i rèplica de zones (11 de desembre)

Les 35 fotos originals estan a la carpeta [`p6/`](./p6) (reduïdes a 1400 px), amb l'esquema DNS de la seu (`esquema.png`).
La bitàcora i la [memòria](../Documentacio/Practica_6_DNS_Seu_Valencia.pdf) utilitzen les captures recreades `capturas/p6-*.png`.

| Fotos | Contingut |
|---|---|
| `01` a `05` | `sede`: IP de `vmbr0`, instal·lació de BIND 9, estat del servei i errata `allow-tranfer` |
| `06` a `11` | Zona `valencia.pi.com`: `named.conf.local`, fitxer de zona, `named-checkzone`, `dig` SOA i registres de la seu |
| `12` a `14` | Proves des del Windows Server (`nslookup`) i des del client Linux (`dig`) |
| `15` a `20` | AXFR denegat, `allow-transfer` i `also-notify` per a Oviedo, ns2 a la zona i `ping` a Oviedo |
| `21a` a `21b` | Oviedo: zona esclava, transferència completada i SOA amb autoritat |
| `22` a `28` | Canvi de `client1` i sèrie, NOTIFY a Oviedo i valor restaurat |
| `29` a `31` | Primari parat: Oviedo continua responent; primari arrancat de nou |
| `32` a `34` | Validació de les quatre zones al secundari i primaris de Bilbao i Madrid |
