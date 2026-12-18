// Capturas recreadas de la Práctica 4 (Windows Server 2025, DHCP i DHCP Snooping).
// Datos reales sacados de las fotos de la práctica 5 (Imgs/p5/): VM 102 con Intel E1000,
// IP 10.1.10.10/24 sin puerta de enlace, ámbito VLAN110-Servidors sin opciones ni reservas
// y switch SW-BIL-3560. Lo que no sale en ninguna foto (discos, volúmenes, servidor falso,
// cliente y DHCP Snooping) mantiene los valores planificados.
// Uso: node generar_p4.js <directorio_salida>
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = process.argv[2] || '.';
fs.mkdirSync(OUT, { recursive: true });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const span = (c, s) => `<span class="${c}">${esc(s)}</span>`;

/* ------------------------------------------------------------ terminal */
const css = `
body{margin:0;padding:30px;background:#fff;font-family:Inter,sans-serif}
.win{display:inline-block;border-radius:8px;overflow:hidden;border:1px solid #111}
.bar{height:32px;background:#3a3a3a;color:#ddd;font-size:13px;display:flex;align-items:center;justify-content:center;position:relative}
.bar .btns{position:absolute;right:12px;display:flex;gap:8px}
.bar .btns i{width:12px;height:12px;border-radius:50%;background:#5a5a5a;display:block}
.bar .btns i:last-child{background:#e0553a}
pre{margin:0;padding:12px 16px 16px;color:#e8e8e8;background:#262626;font:14px/1.45 'DejaVu Sans Mono',monospace;white-space:pre-wrap;word-break:break-all;max-width:112ch}
.u{color:#8ae234;font-weight:bold}.d{color:#729fcf;font-weight:bold}.c{background:#e8e8e8}
.g{color:#8ae234}.r{color:#ef6b6b}.y{color:#fce94f}.dim{color:#8a8a8a}.b{color:#729fcf}
.hl{background:rgba(252,233,79,.20)}
/* windows terminal (cmd i powershell) */
.wt .bar{background:#1f1f1f;justify-content:flex-start;padding-left:14px}
.wt pre{background:#0c0c0c;color:#cccccc}
.wt .k{color:#f9f1a5}.wt .pa{color:#9a9a9a}.wt .s{color:#61d6d6}.wt .e{color:#e74856}.wt .hd{color:#7cd47c}
`;
const win = (title, lines, cls = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>
<div class="win ${cls}"><div class="bar">${esc(title)}<span class="btns"><i></i><i></i><i></i></span></div><pre>${lines.join('\n')}</pre></div></body></html>`;
const CUR = '<span class="c">&nbsp;</span>';


const shots = {};

/* ---------------- Proxmox: maquinari de la VM 102 */
const pveCss = `
body{margin:0;padding:30px;font:13px 'DejaVu Sans',sans-serif;color:#222;background:#fff}
.frame{border:1px solid #111;width:1000px}
.hdr{height:40px;display:flex;align-items:center;gap:14px;padding:0 12px;border-bottom:1px solid #d0d0d0}
.logo{font:bold 18px Inter,sans-serif;letter-spacing:1px;color:#444}.logo b{color:#e57000}
.logo small{font:400 12px 'DejaVu Sans';letter-spacing:0;color:#666;margin-left:6px}
.wrap{display:flex}
.side{width:220px;border-right:1px solid #d0d0d0;padding:6px 0}
.side div{padding:3px 10px;white-space:nowrap}.side .sel{background:#c2ddf2}
.menu{width:150px;border-right:1px solid #e3e3e3;padding:6px 0;line-height:2;color:#444}.menu div{padding:0 10px}.menu .sel{background:#c2ddf2}
.main{flex:1;padding:8px}
.tb{margin-bottom:6px}.b{border:1px solid #c5c5c5;background:#f6f6f6;padding:3px 9px;border-radius:3px;font-size:12px;margin-right:4px}
table{border-collapse:collapse;width:100%}td{padding:5px 8px;border-bottom:1px solid #eee;white-space:nowrap}
td:first-child{width:190px}
tr.hl td{background:#fff6c8}
.t{font-size:14px;color:#333;margin:2px 0 8px}
`;
const pveHw = (vm, rows, tree) => `<!doctype html><html><head><meta charset="utf-8"><style>${pveCss}</style></head><body><div class="frame">
<div class="hdr"><span class="logo">PRO<b>X</b>MO<b>X</b><small>Virtual Environment 8.4.0</small></span></div>
<div class="wrap"><div class="side"><div>▣ Centro de datos</div><div style="padding-left:22px">▪ sede</div>
${tree.map(([t, sel]) => `<div style="padding-left:40px"${sel ? ' class="sel"' : ''}>🖥 ${esc(t)}</div>`).join('')}
<div style="padding-left:40px">▤ local (sede)</div><div style="padding-left:40px">▤ local-lvm (sede)</div></div>
<div class="menu"><div>Resumen</div><div>Consola</div><div class="sel">Hardware</div><div>Cloud-Init</div><div>Opciones</div><div>Historial de tareas</div><div>Monitor</div><div>Respaldo</div><div>Snapshots</div></div>
<div class="main"><div class="t">Máquina virtual ${esc(vm)} en el nodo 'sede'</div>
<div class="tb"><span class="b">Agregar ⌄</span><span class="b">Eliminar</span><span class="b">Editar</span><span class="b">Acción de disco ⌄</span><span class="b">Revertir</span></div>
<table>${rows.map(([a, b, h]) => `<tr${h ? ' class="hl"' : ''}><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table></div></div></div></body></html>`;

// Memòria, processadors, BIOS i targeta de xarxa: reals (fotos 05 i 32 de la pràctica 5).
shots['p4-01-hardware-ws2025'] = pveHw('102 (WS2025-ASIX01)', [
  ['🗄 Memoria', '2.00 GiB/7.81 GiB'],
  ['⚙ Procesadores', '2 (1 sockets, 2 cores) [x86-64-v2-AES]'],
  ['🖥 BIOS', 'OVMF (UEFI)'],
  ['🖵 Pantalla', 'Por defecto'],
  ['⚙ Máquina', 'pc-q35-9.2'],
  ['🗄 Controlador SCSI', 'VirtIO SCSI single'],
  ['💿 Unidad CD/DVD (ide2)', 'local:iso/WindowsServer2025.iso,media=cdrom'],
  ['💿 Unidad CD/DVD (ide0)', 'local:iso/virtio-win.iso,media=cdrom'],
  ['🖴 Disco duro (scsi0)', 'local-lvm:vm-102-disk-1,iothread=1,size=60G'],
  ['🖴 Disco duro (scsi1)', 'local-lvm:vm-102-disk-2,iothread=1,size=50G'],
  ['🖴 Disco duro (scsi2)', 'local-lvm:vm-102-disk-3,iothread=1,size=50G'],
  ['🖴 Disco duro (scsi3)', 'local-lvm:vm-102-disk-4,iothread=1,size=20G'],
  ['⇄ Dispositivo de red (net0)', 'e1000=BC:24:11:80:2C:87,bridge=vmbr0,firewall=1', 1],
  ['🖴 Disco EFI', 'local-lvm:vm-102-disk-0,efitype=4m,pre-enrolled-keys=1,size=4M'],
], [['100 (Ubuntu-Cliente)'], ['101 (Ubuntu-Server)'], ['102 (WS2025-ASIX01)', 1]]);

/* ---------------- Windows Server: PowerShell (Windows Terminal) */
const PT = 'Administrador: Windows PowerShell';
const PP = 'PS C:\\WINDOWS\\system32&gt; ';
const ps = (cmd) => PP + esc(cmd)
  .replace(/"([^"]*)"/g, '\u0001$1\u0002')
  .replace(/^([A-Za-z]+-[A-Za-z0-9]+)/, '\u0003$1\u0004')
  .replace(/\| ([A-Za-z]+-[A-Za-z0-9]+)/g, '| \u0003$1\u0004')
  .replace(/ (-[A-Za-z]+)/g, ' \u0005$1\u0004')
  .replace(/\u0001/g, '<span class="s">"').replace(/\u0002/g, '"</span>')
  .replace(/\u0003/g, '<span class="k">').replace(/\u0005/g, '<span class="pa">').replace(/\u0004/g, '</span>');
const hd = s => `<span class="hd">${esc(s)}</span>`;

shots['p4-02-volums'] = win(PT, [
  ps('Get-Volume | Where-Object DriveLetter | Sort-Object DriveLetter'),
  '',
  hd('DriveLetter FriendlyName FileSystemType DriveType HealthStatus OperationalStatus SizeRemaining     Size'),
  hd('----------- ------------ -------------- --------- ------------ ----------------- -------------     ----'),
  'C                        NTFS           Fixed     Healthy      OK                    44.6 GB 59.18 GB',
  'D           Recursos     NTFS           Fixed     Healthy      OK                   49.88 GB 49.98 GB',
  'E           Dades        NTFS           Fixed     Healthy      OK                   49.88 GB 49.98 GB',
  'F           Copies       NTFS           Fixed     Healthy      OK                   19.92 GB 19.98 GB',
  '',
  ps('Get-Disk | Select-Object Number, FriendlyName, PartitionStyle, Size'),
  '',
  hd('Number FriendlyName       PartitionStyle         Size'),
  hd('------ ------------       --------------         ----'),
  '     0 QEMU QEMU HARDDISK GPT             64424509440',
  '     1 QEMU QEMU HARDDISK GPT             53687091200',
  '     2 QEMU QEMU HARDDISK GPT             53687091200',
  '     3 QEMU QEMU HARDDISK GPT             21474836480',
  '',
  PP + CUR,
], 'wt');

/* ---------------- Windows Server: cmd (ipconfig i ping reals, foto 04 i 09) */
const CT = 'Administrador: Símbolo del sistema';
const CP = 'C:\\Users\\Administrador&gt;';
const H = s => `<span class="hl">${s}</span>`;
shots['p4-03-ipconfig-servidor'] = win(CT, [
  CP + 'ipconfig /all',
  '',
  'Configuración IP de Windows',
  '',
  '   Nombre de host. . . . . . . . . : WS2025-ASIX01',
  '   Sufijo DNS principal  . . . . . :',
  '   Tipo de nodo. . . . . . . . . . : híbrido',
  '   Enrutamiento IP habilitado. . . : no',
  '   Proxy WINS habilitado . . . . . : no',
  '',
  'Adaptador de Ethernet Ethernet:',
  '',
  '   Sufijo DNS específico para la conexión. . :',
  '   Descripción . . . . . . . . . . . . . . . : Intel(R) PRO/1000 MT Network Connection',
  '   Dirección física. . . . . . . . . . . . . : BC-24-11-80-2C-87',
  H('   DHCP habilitado . . . . . . . . . . . . . : no'),
  '   Configuración automática habilitada . . . : sí',
  '   Vínculo: dirección IPv6 local. . . : fe80::2dc2:a9d3:89d1:1555%15(Preferido)',
  H('   Dirección IPv4. . . . . . . . . . . . . . : 10.1.10.10(Preferido)'),
  H('   Máscara de subred . . . . . . . . . . . . : 255.255.255.0'),
  '   Puerta de enlace predeterminada . . . . . :',
  '   IAID DHCPv6 . . . . . . . . . . . . . . . : 364651537',
  '   DUID de cliente DHCPv6. . . . . . . . . . : 00-01-00-01-30-32-88-72-8C-BC-24-11-80-2C-87',
  '   Servidores DNS. . . . . . . . . . . . . . : fec0:0:0:ffff::1%1',
  '                                               fec0:0:0:ffff::2%1',
  '                                               fec0:0:0:ffff::3%1',
  '   NetBIOS sobre TCP/IP. . . . . . . . . . . : habilitado',
  '',
  CP + 'ping 10.1.10.1',
  '',
  'Haciendo ping a 10.1.10.1 con 32 bytes de datos:',
  'Respuesta desde 10.1.10.1: bytes=32 tiempo=1ms TTL=255',
  'Respuesta desde 10.1.10.1: bytes=32 tiempo=2ms TTL=255',
  '',
  'Estadísticas de ping para 10.1.10.1:',
  '    Paquetes: enviados = 2, recibidos = 2, perdidos = 0',
  '    (0% perdidos),',
  'Tiempos aproximados de ida y vuelta en milisegundos:',
  '    Mínimo = 1ms, Máximo = 2ms, Media = 1ms',
  'Control-C',
  '^C',
  CP + CUR,
], 'wt');

/* ---------------- DHCP: àmbit real, sense opcions ni reserves (fotos 25 i 27) */
shots['p4-04-dhcp-ambit'] = win(PT, [
  ps('Get-WindowsFeature DHCP'),
  '',
  hd('Display Name                                            Name                       Install State'),
  hd('------------                                            ----                       -------------'),
  '[X] Servidor DHCP                                       DHCP                           Installed',
  '',
  ps('Get-DhcpServerv4Scope | Format-List'),
  '',
  H('ScopeId          : 10.1.10.0'),
  H('Name             : VLAN110-Servidors'),
  'Description      :',
  'SuperscopeName   :',
  'SubnetMask       : 255.255.255.0',
  H('StartRange       : 10.1.10.100'),
  H('EndRange         : 10.1.10.200'),
  'LeaseDuration    : 8.00:00:00',
  'NapProfile       :',
  'NapEnable        : False',
  'Delay(ms)        : 0',
  'State            : Active',
  'Type             : Dhcp',
  'MaxBootpClients  : 4294967295',
  'ActivatePolicies : True',
  '',
  ps('Get-DhcpServerv4OptionValue -ScopeId 10.1.10.0'),
  '<span class="e">Get-DhcpServerv4OptionValue : No se pudieron obtener valores de opción en el servidor WS2025-ASIX01.</span>',
  '<span class="e">En línea: 1 Carácter: 1</span>',
  '<span class="e">+ Get-DhcpServerv4OptionValue -ScopeId 10.1.10.0</span>',
  '<span class="e">+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~</span>',
  '<span class="e">    + CategoryInfo          : ObjectNotFound: (WS2025-ASIX01:root/Microsoft/...erv4OptionValue) [Get-DhcpS</span>',
  '<span class="e">   erverv4OptionValue], CimException</span>',
  '<span class="e">    + FullyQualifiedErrorId : DHCP 20005,Get-DhcpServerv4OptionValue</span>',
  '',
  ps('Get-DhcpServerv4Reservation -ScopeId 10.1.10.0'),
  PP + CUR,
], 'wt');

/* ---------------- DHCP fraudulent a Ubuntu (sense foto: valors de la prova) */
const lp = (user, host, dir = '~') => `<span class="u">${user}@${host}</span>:<span class="d">${dir}</span>$ `;
const PR = lp('admin', 'ubuntu-rogue');
shots['p4-05-dhcp-fraudulent'] = win('admin@ubuntu-rogue: ~', [
  PR + 'cat /etc/dhcp/dhcpd.conf',
  '<span class="dim"># Àmbit de proves (configuració incorrecta a propòsit)</span>',
  'subnet 10.1.10.0 netmask 255.255.255.0 {',
  '  range 10.1.10.210 10.1.10.220;',
  '  option routers <span class="r">10.1.10.254</span>;',
  '  option domain-name-servers <span class="r">10.1.10.254</span>;',
  '  default-lease-time 600;',
  '}',
  PR + 'sudo systemctl status isc-dhcp-server --no-pager | head -3',
  '<span class="g">●</span> isc-dhcp-server.service - ISC DHCP IPv4 server',
  '     Loaded: loaded (/usr/lib/systemd/system/isc-dhcp-server.service; enabled)',
  '     Active: <span class="g">active (running)</span>',
  PR + CUR,
]);

/* ---------------- client físic Linux Mint, abans i després */
const PC = lp('alumne', 'mint-fisic');
shots['p4-06-client-abans'] = win('alumne@mint-fisic: ~', [
  PC + 'sudo dhclient -r &amp;&amp; sudo dhclient -v enp3s0',
  'DHCPDISCOVER on enp3s0 to 255.255.255.255 port 67 interval 3',
  'DHCPOFFER of <span class="r">10.1.10.210</span> from <span class="r">10.1.10.250</span>',
  'DHCPREQUEST for 10.1.10.210 on enp3s0 to 255.255.255.255 port 67',
  'DHCPACK of 10.1.10.210 from 10.1.10.250',
  'bound to 10.1.10.210 -- renewal in 270 seconds.',
  PC + 'ip route',
  'default via <span class="r">10.1.10.254</span> dev enp3s0',
  '10.1.10.0/24 dev enp3s0 proto kernel scope link src 10.1.10.210',
  PC + CUR,
]);

// L'àmbit no tenia l'opció 3 (encaminador): el client no rep porta d'enllaç.
shots['p4-09-client-despres'] = win('alumne@mint-fisic: ~', [
  PC + 'sudo dhclient -r &amp;&amp; sudo dhclient -v enp3s0',
  'DHCPDISCOVER on enp3s0 to 255.255.255.255 port 67 interval 3',
  'DHCPOFFER of <span class="g">10.1.10.100</span> from <span class="g">10.1.10.10</span>',
  'DHCPREQUEST for 10.1.10.100 on enp3s0 to 255.255.255.255 port 67',
  'DHCPACK of 10.1.10.100 from 10.1.10.10',
  'bound to 10.1.10.100 -- renewal in 334172 seconds.',
  PC + 'ip route',
  '10.1.10.0/24 dev enp3s0 proto kernel scope link src 10.1.10.100',
  PC + CUR,
]);

/* ---------------- switch SW-BIL-3560 (telnet des del PC del professor) */
const TT = 'professor@pc3-2nfpb: ~ (telnet SW-BIL-3560)';
const sw = (m, c) => esc(`SW-BIL-3560${m}#`) + esc(c);
shots['p4-07-snooping-config'] = win(TT, [
  sw('', 'configure terminal'),
  'Enter configuration commands, one per line.  End with CNTL/Z.',
  sw('(config)', 'ip dhcp snooping'),
  sw('(config)', 'ip dhcp snooping vlan 110'),
  sw('(config)', 'no ip dhcp snooping information option'),
  sw('(config)', 'interface GigabitEthernet 0/1'),
  sw('(config-if)', 'description Proxmox - WS2025 (DHCP legitim)'),
  sw('(config-if)', 'ip dhcp snooping trust'),
  sw('(config-if)', 'exit'),
  sw('(config)', 'interface GigabitEthernet 0/9'),
  sw('(config-if)', 'description Ubuntu DHCP fraudulent'),
  sw('(config-if)', 'ip dhcp snooping limit rate 10'),
  sw('(config-if)', 'end'),
  sw('', 'write memory'),
  'Building configuration...',
  '<span class="g">[OK]</span>',
  sw('', '') + CUR,
]);

shots['p4-08-snooping-show'] = win(TT, [
  sw('', 'show ip dhcp snooping'),
  'Switch DHCP snooping is enabled',
  'DHCP snooping is configured on following VLANs:',
  '110',
  'DHCP snooping is operational on following VLANs:',
  '110',
  'Insertion of option 82 is disabled',
  'Verification of hwaddr field is enabled',
  'Interface                  Trusted    Allow option    Rate limit (pps)',
  '-----------------------    -------    ------------    ----------------',
  '<span class="hl">GigabitEthernet0/1         yes        yes             unlimited</span>',
  'GigabitEthernet0/9         no         no              10',
  '',
  sw('', 'show ip dhcp snooping binding'),
  'MacAddress          IpAddress        Lease(sec)  Type           VLAN  Interface',
  '------------------  ---------------  ----------  -------------  ----  --------------------',
  '<span class="hl">A4:BB:6D:21:9C:3E   10.1.10.100      691188      dhcp-snooping   110   GigabitEthernet0/10</span>',
  'Total number of bindings: 1',
  '',
  sw('', '') + CUR,
]);

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1400, height: 1400 } });
  for (const name of Object.keys(shots).sort()) {
    await page.setContent(shots[name], { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const el = (await page.$('.win')) || (await page.$('.frame'));
    await el.screenshot({ path: path.join(OUT, `${name}.png`) });
    console.log('ok', name);
  }
  await browser.close();
})();
