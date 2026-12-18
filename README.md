<p align="center">
  <img src="./assets/banner.svg" alt="Sede València · Infraestructura de xarxa i servidors" width="100%">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Proxmox_VE-E57000?style=for-the-badge&logo=proxmox&logoColor=white" alt="Proxmox VE">
  <img src="https://img.shields.io/badge/Cisco_Catalyst-1BA0D7?style=for-the-badge&logo=cisco&logoColor=white" alt="Cisco Catalyst">
  <img src="https://img.shields.io/badge/Windows_Server_2025-0078D4?style=for-the-badge&logo=windows&logoColor=white" alt="Windows Server 2025">
  <img src="https://img.shields.io/badge/Ubuntu_Server-E95420?style=for-the-badge&logo=ubuntu&logoColor=white" alt="Ubuntu Server">
  <img src="https://img.shields.io/badge/Linux_Mint-87CF3E?style=for-the-badge&logo=linuxmint&logoColor=white" alt="Linux Mint">
  <img src="https://img.shields.io/badge/BIND_9-DNS-0891B2?style=for-the-badge" alt="BIND 9 DNS">
</p>

<p align="center">
  <img src="https://img.shields.io/badge/pràctiques-1--6_completades-22c55e?style=flat-square" alt="Pràctiques 1-6 completades">
  <img src="https://img.shields.io/badge/ara-millorar_les_VLAN-facc15?style=flat-square" alt="Ara: millorar les VLAN">
  <img src="https://img.shields.io/badge/xarxa-10.1.0.0%2F16-38bdf8?style=flat-square" alt="Xarxa 10.1.0.0/16">
  <img src="https://img.shields.io/github/last-commit/Zullex02/Sede-Valencia?style=flat-square&label=última%20actualització" alt="Última actualització">
</p>

<p align="center">
  <a href="./Bitacora/Setmanal.md"><b>📓 Bitàcora</b></a> ·
  <a href="./Documentacio/Practiques_1-6_Seu_Valencia.pdf"><b>📄 Memòria PDF</b></a> ·
  <a href="#-topologia"><b>🌐 Topologia</b></a> ·
  <a href="#-equip"><b>👥 Equip</b></a> ·
  <a href="./Imgs/readme.md"><b>🖼️ Imatges</b></a>
</p>

---

## 🚀 Sobre el projecte

Desplegament de la infraestructura de xarxa i servidors de la **seu de València**:

- 🖥️ **Proxmox VE** com a hipervisor (`sede` · `10.1.10.2`).
- 🔀 Switch **Cisco Catalyst 3560** de capa 3 amb quatre **VLAN** i DHCP Snooping.
- 🪟 **Windows Server 2025** amb el servei **DHCP** (un àmbit per VLAN).
- 🐧 **Ubuntu Server** i clients **Linux Mint**.
- 🌍 **Connexió a Internet** a través del router del centre (Cisco 2921 amb NAT).
- 🔎 **DNS autoritatiu** amb **BIND 9** per a `valencia.pi.com` (`ns1` a `sede`) i rèplica al secundari comú d'Oviedo (`ns2`).

## 🌐 Topologia

<p align="center">
  <img src="./assets/topologia.svg" alt="Topologia de xarxa: Internet, router, secundari DNS d'Oviedo, switch 3560, quatre VLAN i servidor Proxmox amb el DNS ns1, Windows Server i Ubuntu Server" width="100%">
</p>

<details>
<summary><b>📋 Taula de direccionament</b></summary>
<br>

| VLAN | Departament | Xarxa | Porta d'enllaç | Port |
|:---:|---|---|---|:---:|
| 🔵 110 | Servidors | `10.1.10.0/24` | `10.1.10.1` | Gi0/1 |
| 🟣 120 | Comercial | `10.1.20.0/24` | `10.1.20.1` | Gi0/2 |
| 🟢 130 | Administració | `10.1.30.0/24` | `10.1.30.1` | Gi0/3 |
| 🩷 199 | Gestió | `10.1.99.0/24` | `10.1.99.1` | Gi0/4 |

| Equip | Adreça |
|---|---|
| Proxmox `sede` · DNS primari `ns1.valencia.pi.com` | `10.1.10.2` |
| Windows Server `WS2025-ASIX01` (DHCP) · `dc.valencia.pi.com` | `10.1.10.10` |
| Ubuntu Server `valencia2` | `10.1.10.20` (reserva) |
| Client Linux `pc3` · `client1.valencia.pi.com` | `10.1.10.250` |
| DNS secundari `srv-oviedo` · `ns2.valencia.pi.com` | `192.168.1.100` |
| Switch ↔ router | `172.16.2.2` ↔ `172.16.2.1` (`/30`) |
| DNS del centre | `10.239.3.7` |

</details>

## 📈 Progrés

<p align="center">
  <img src="./assets/progres.svg" alt="Progrés: Setmana 1, pràctiques 2, 3, 4, 5 i 6 completades; ara millorant les VLAN" width="100%">
</p>

| | Setmana | Contingut |
|:---:|---|---|
| ✅ | [Setmana 1](./Bitacora/Setmanal.md#setmana-1) | Organització del grup i assignació de rols |
| ✅ | [Pràctica 2](./Bitacora/Setmanal.md#semana-12-18-de-octubre) | Router, Proxmox, IPs i VLANs al switch |
| ✅ | [Pràctica 3](./Bitacora/Setmanal.md#semana-19-25-de-octubre) | Màquina virtual Ubuntu a Proxmox |
| ✅ | [2-6 de novembre](./Bitacora/Setmanal.md#semana-2-6-de-noviembre) | Màquines virtuals: Ubuntu Server, Linux Mint i Windows Server 2025 |
| ✅ | [Pràctica 4](./Bitacora/Setmanal.md#practica-4) | Windows Server 2025, DHCP i DHCP Snooping · instal·lació d'Ubuntu Server |
| ✅ | [Pràctica 5](./Bitacora/Setmanal.md#practica-5) | Connectivitat a Internet i DHCP per a totes les VLAN |
| ✅ | [Pràctica 6](./Bitacora/Setmanal.md#practica-6) | Servei DNS amb BIND 9 i rèplica de la zona a Oviedo |
| 🔵 | [Estat actual](./Bitacora/Setmanal.md#estado-actual) | DNS en marxa · falta provar els clients i millorar les VLAN |

## 👥 Equip

<table align="center">
  <tr>
    <td align="center" width="33%">
      <img src="./assets/equip/noe.svg" width="80" alt="NG"><br>
      <b>Noé Guerola Mas</b><br>
      <sub>👑 Cap de projecte</sub><br>
      <a href="./Bitacora/Noe.md">📓 Bitàcora</a>
    </td>
    <td align="center" width="33%">
      <img src="./assets/equip/miquel.svg" width="80" alt="MI"><br>
      <b>Miquel Ibor Lurbe</b><br>
      <sub>📝 Secretari</sub><br>
      <a href="./Bitacora/Miquel.md">📓 Bitàcora</a>
    </td>
    <td align="center" width="33%">
      <img src="./assets/equip/abdellah.svg" width="80" alt="AB"><br>
      <b>Abdellah Bourass Et Taibi</b><br>
      <sub>🔧 Responsable tècnic</sub><br>
      <a href="./Bitacora/Abdellah.md">📓 Bitàcora</a>
    </td>
  </tr>
  <tr>
    <td align="center">
      <img src="./assets/equip/alex.svg" width="80" alt="AM"><br>
      <b>Alex Martínez Hervás</b><br>
      <sub>Substitut del cap de projecte</sub><br>
      <a href="./Bitacora/Alex.md">📓 Bitàcora</a>
    </td>
    <td align="center">
      <img src="./assets/equip/adrian.svg" width="80" alt="AD"><br>
      <b>Adrián Martínez García</b><br>
      <sub>Substitut del secretari</sub><br>
      <a href="./Bitacora/Adrian.md">📓 Bitàcora</a>
    </td>
    <td align="center">
      <img src="./assets/equip/daniel.svg" width="80" alt="DA"><br>
      <b>Daniel Albelda Bonete</b><br>
      <sub>Substitut del responsable tècnic</sub><br>
      <a href="./Bitacora/Daniel.md">📓 Bitàcora</a>
    </td>
  </tr>
</table>

## 🛠️ Eines de treball

<p align="center">
  <img src="https://img.shields.io/badge/WhatsApp-comunicació-25D366?style=flat-square&logo=whatsapp&logoColor=white" alt="WhatsApp">
  <img src="https://img.shields.io/badge/Word-documentació-2B579A?style=flat-square&logo=microsoftword&logoColor=white" alt="Microsoft Word">
  <img src="https://img.shields.io/badge/Draw.io-diagrames-F08705?style=flat-square&logo=diagramsdotnet&logoColor=white" alt="Draw.io">
  <img src="https://img.shields.io/badge/GitHub-repositori-181717?style=flat-square&logo=github&logoColor=white" alt="GitHub">
  <img src="https://img.shields.io/badge/GitHub_Projects-tasques-8957e5?style=flat-square&logo=github&logoColor=white" alt="GitHub Projects">
</p>

## 📄 Documentació

| Document | Contingut |
|---|---|
| 📕 [Pràctiques 1-6 (PDF)](./Documentacio/Practiques_1-6_Seu_Valencia.pdf) | Memòria pas a pas de les pràctiques 1 a 6 |
| 📘 [Pràctica 6 · DNS (PDF)](./Documentacio/Practica_6_DNS_Seu_Valencia.pdf) · [Word](./Documentacio/Practica_6_DNS_Seu_Valencia.docx) | Memòria de la pràctica 6: BIND 9 i rèplica de la zona |
| 📓 [Bitàcora setmanal](./Bitacora/Setmanal.md) | Seguiment setmanal amb captures de cada pas |
| 🖼️ [Imatges](./Imgs/readme.md) | Fotos originals del laboratori i captures netes |

<details>
<summary><b>📁 Estructura del repositori</b></summary>

```
Sede-Valencia/
├── assets/             ← portada, topologia i gràfics animats del README
├── Bitacora/
│   ├── Setmanal.md     ← bitàcora conjunta del grup
│   └── <Nom>.md        ← diari individual de cada membre
├── Documentacio/       ← memòries de les pràctiques (PDF i Word)
└── Imgs/               ← vegeu Imgs/readme.md
    ├── practica2 … practica6/   ← fotos originals i captures netes de cada pràctica
    └── scripts/                 ← scripts que generen les captures
```

</details>

<p align="center">
  <img src="./assets/peu.svg" alt="" width="100%">
</p>
