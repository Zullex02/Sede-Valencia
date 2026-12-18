# 🖼️ Imatges

Captures i fotos de les pràctiques, organitzades en una carpeta per pràctica.

```
Imgs/
├── practica2/   capturas/ (PNG recreades) · fotos/ (originals)
├── practica3/   capturas/ · fotos/
├── practica4/   capturas/ (no hi ha fotos originals)
├── practica5/   capturas/ · fotos/
├── practica6/   capturas/ · fotos/
└── scripts/     generadors de les captures (Node + Playwright)
```

| Pràctica | Captures recreades | Fotos originals |
|---|---|---|
| 2 · Router, Proxmox i VLANs | [practica2/capturas](./practica2/capturas) | [practica2/fotos](./practica2/fotos) |
| 3 · Màquina virtual Ubuntu | [practica3/capturas](./practica3/capturas) | [practica3/fotos](./practica3/fotos) |
| 4 · Windows Server i DHCP | [practica4/capturas](./practica4/capturas) | — |
| 5 · Connectivitat a Internet | [practica5/capturas](./practica5/capturas) | [practica5/fotos](./practica5/fotos) |
| 6 · Servei DNS | [practica6/capturas](./practica6/capturas) | [practica6/fotos](./practica6/fotos) |

El nom segueix el format `pX-NN-descripcio`, on `pX` és la pràctica i `NN` el pas on s'utilitza a la
[bitàcora setmanal](../Bitacora/Setmanal.md).

## 🖥️ Captures recreades

Les carpetes `capturas/` tenen versions netes, en format PNG, de les fotos dels punts importants:
els mateixos comandos, valors i eixides, però sense reflexos ni persones de fons. Són les que s'utilitzen
a la [bitàcora setmanal](../Bitacora/Setmanal.md), amb un enllaç a la foto original.

- Pràctiques 2 i 3: es generen amb [`scripts/generar.js`](./scripts/generar.js): `node generar.js <carpeta_eixida>`.
- Pràctica 4 (`p4-NN-*.png`): es generen amb [`scripts/generar_p4.js`](./scripts/generar_p4.js). No hi ha fotos de la pràctica 4:
  les dades reals (VM 102 amb Intel E1000, IP sense porta d'enllaç, àmbit `VLAN110-Servidors` sense opcions, switch `SW-BIL-3560`)
  s'han tret de les fotos de la pràctica 5. Els discs, els volums, el servidor DHCP fals, el client i el DHCP Snooping mantenen
  els valors planificats.
- Pràctica 4, Ubuntu Server (`p4-ubuntu-NN-*.png`): no hi ha foto original. Es generen amb
  [`scripts/generar_ubuntu.js`](./scripts/generar_ubuntu.js) amb les dades reals de la VM 101 (`valencia2`, usuari `sede`, `ens18` sense xarxa).
- Pràctica 5 (`p5-NN-*.png`): es generen amb [`scripts/generar_p5.js`](./scripts/generar_p5.js) a partir de les fotos
  de [`practica5/fotos`](./practica5/fotos). La `p5-26` (fitxers de cloud-init i netplan) no té foto: és el contingut dels fitxers que vam crear.
- Pràctica 6 (`p6-NN-*.png`): es generen amb [`scripts/generar_p6.js`](./scripts/generar_p6.js) a partir de les fotos
  de [`practica6/fotos`](./practica6/fotos), amb el mateix número de foto. Les línies que la foto talla per la dreta
  (el SOA complet, els logs de `apt`) es completen amb el valor que es veu en altres captures, s'omet el progrés de descàrrega
  d'`apt` i una línia mig tapada pel cursor (`systemctl st… named`) a la foto 31.
- `p2-08-asignar-puertos.png` substitueix les dues fotos `p2-08a` i `p2-08b`.
- A les captures s'han omés els errors de teclat (contrasenyes fallides, `erxit`, `show ip brief`) i,
  al resum de Proxmox, el correu electrònic.

## Pràctica 2 · Router, Proxmox i VLANs (12-18 d'octubre)

Fotos a [`practica2/fotos`](./practica2/fotos) i captures recreades a [`practica2/capturas`](./practica2/capturas).

| Fitxer | Contingut |
|---|---|
| `practica2/fotos/p2-01-consola-router.jpg` | Connexió per consola sèrie al router (`microcom`) |
| `practica2/fotos/p2-02-resumen-proxmox.jpg` | Resum de la instal·lació de Proxmox VE (IP, gateway, DNS) |
| `practica2/fotos/p2-03-esquema-vlan.jpg` | Esquema de xarxa i direccionament de les VLANs |
| `practica2/fotos/p2-04-telnet-switch.jpg` | Accés per Telnet al switch Catalyst 3560 |
| `practica2/fotos/p2-05a-crear-vlan.jpg` | Creació de les VLANs 110, 120, 130 i 199 |
| `practica2/fotos/p2-05b-ip-vlan.jpg` | Assignació d'IPs a les interfícies VLAN |
| `practica2/fotos/p2-06-show-vlan-brief.jpg` | Comprovació amb `show vlan brief` |
| `practica2/fotos/p2-07-show-ip-interface-brief.jpg` | Comprovació amb `show ip interface brief` |
| `practica2/fotos/p2-08a-asignar-puertos.jpg` | Assignació de ports a cada VLAN i `write memory` |
| `practica2/fotos/p2-08b-asignar-puertos.jpg` | Una altra foto de l'assignació de ports |
| `practica2/fotos/p2-extra-instalacion-pterm.jpg` | Instal·lació de l'emulador de terminal PuTTY (pterm) |

## Pràctica 3 · Màquina virtual Ubuntu a Proxmox (19-25 d'octubre)

Fotos a [`practica3/fotos`](./practica3/fotos) i captures recreades a [`practica3/capturas`](./practica3/capturas).

| Fitxer | Contingut |
|---|---|
| `practica3/fotos/p3-01-login-proxmox.jpg` | Accés al panell de Proxmox com a root |
| `practica3/fotos/p3-02-subir-iso.jpg` | Pujada de la ISO d'Ubuntu 25.04 |
| `practica3/fotos/p3-03-crear-mv.jpg` | Creació de la MV 100 «Ubuntu-Cliente» |
| `practica3/fotos/p3-04-seleccion-iso.jpg` | Selecció de la ISO i del tipus de SO |
| `practica3/fotos/p3-05-sistema.jpg` | Configuració del sistema (OVMF/UEFI, VirtIO SCSI) |
| `practica3/fotos/p3-06-disco.jpg` | Configuració del disc de 32 GB |

## Pràctica 5 · Connectivitat a Internet (4 de desembre)

Les 37 fotos originals estan a la carpeta [`practica5/fotos`](./practica5/fotos) (reduïdes a 1400 px). La bitàcora utilitza les captures
recreades de [`practica5/capturas`](./practica5/capturas) i enllaça cada una amb la seua foto.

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

Les 35 fotos originals estan a la carpeta [`practica6/fotos`](./practica6/fotos) (reduïdes a 1400 px), amb l'esquema DNS de la seu (`esquema.png`).
La bitàcora i la [memòria](../Documentacio/Practica_6_DNS_Seu_Valencia.pdf) utilitzen les captures recreades de [`practica6/capturas`](./practica6/capturas).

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
