// Capturas recreadas de la Práctica 5 (connectivitat a Internet).
// Se han transcrito de las fotos de Imgs/p5/. Uso: node generar_p5.js <directorio_salida>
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

/* ---------------- switch i router (telnet des del PC del professor) */
const TT = 'professor@pc3-2nfpb: ~ (telnet SW-BIL-3560)';
const sw = c => esc('SW-BIL-3560#') + esc(c);
const rt = (c, m = '') => esc(`RouterInternet${m}#`) + esc(c);
const MINE = ['Vlan110', 'Vlan120', 'Vlan130', 'Vlan199'];

const ipRow = (i, ip, m, st, pr) => (i.padEnd(23) + ip.padEnd(16) + 'YES ' + m.padEnd(7) + st.padEnd(22) + pr).trimEnd();
const swIf = [
  ['Vlan1', 'unassigned', 'NVRAM', 'administratively down', 'down'],
  ['Vlan10', '10.10.10.1', 'NVRAM', 'up', 'down'],
  ['Vlan20', '10.20.20.1', 'NVRAM', 'up', 'down'],
  ['Vlan30', '10.30.30.1', 'NVRAM', 'up', 'down'],
  ['Vlan110', '10.1.10.1', 'NVRAM', 'up', 'up'],
  ['Vlan120', '10.1.20.1', 'NVRAM', 'up', 'down'],
  ['Vlan130', '10.1.30.1', 'NVRAM', 'up', 'down'],
  ['Vlan140', '10.20.140.1', 'NVRAM', 'up', 'down'],
  ['Vlan199', '10.1.99.1', 'NVRAM', 'up', 'down'],
  ['Vlan210', '10.2.10.254', 'NVRAM', 'up', 'up'],
  ['Vlan220', '10.2.20.254', 'NVRAM', 'up', 'down'],
  ['Vlan230', '10.2.30.1', 'NVRAM', 'up', 'down'],
  ['Vlan299', '10.2.99.254', 'NVRAM', 'up', 'up'],
  ['Vlan310', '10.3.10.1', 'NVRAM', 'up', 'up'],
  ['Vlan320', '10.3.20.1', 'NVRAM', 'up', 'up'],
  ['Vlan330', '10.3.30.1', 'NVRAM', 'up', 'up'],
  ['Vlan399', '10.3.99.1', 'NVRAM', 'up', 'up'],
  ['Vlan410', '10.4.10.1', 'NVRAM', 'up', 'down'],
  ['Vlan420', '10.4.20.1', 'NVRAM', 'up', 'up'],
  ['Vlan430', '10.4.30.1', 'NVRAM', 'up', 'down'],
  ['Vlan490', '10.4.90.2', 'NVRAM', 'up', 'down'],
  ...[1, 2, 3, 4, 5, 6].map(n => [`GigabitEthernet0/${n}`, 'unassigned', 'unset', 'down', 'down']),
];
shots['p5-01-switch-show-ip-interface-brief'] = win(TT, [
  sw('show ip interface brief'),
  'Interface              IP-Address      OK? Method Status                Protocol',
  ...swIf.map(r => { const s = esc(ipRow(...r)); return MINE.includes(r[0]) ? `<span class="hl">${s}</span>` : s; }),
  '<span class="dim"> --More-- </span>',
]);

const CODES_SW = [
  'Codes: C - connected, S - static, R - RIP, M - mobile, B - BGP',
  '       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area',
  '       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2',
  '       E1 - OSPF external type 1, E2 - OSPF external type 2',
  '       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2',
  '       ia - IS-IS inter area, * - candidate default, U - per-user static route',
  '       o - ODR, P - periodic downloaded static route',
];
shots['p5-02-switch-show-ip-route'] = win(TT, [
  sw('show ip route'),
  ...CODES_SW,
  '',
  'Gateway of last resort is 172.16.2.1 to network 0.0.0.0',
  '',
  '     172.16.0.0/30 is subnetted, 1 subnets',
  'C       172.16.2.0 is directly connected, GigabitEthernet0/47',
  '     10.0.0.0/24 is subnetted, 8 subnets',
  '<span class="hl">C       10.1.10.0 is directly connected, Vlan110</span>',
  'C       10.2.10.0 is directly connected, Vlan210',
  'C       10.3.10.0 is directly connected, Vlan310',
  'C       10.3.30.0 is directly connected, Vlan330',
  'C       10.4.20.0 is directly connected, Vlan420',
  'C       10.3.20.0 is directly connected, Vlan320',
  'C       10.3.99.0 is directly connected, Vlan399',
  'C       10.2.99.0 is directly connected, Vlan299',
  '<span class="hl">S*   0.0.0.0/0 [1/0] via 172.16.2.1</span>',
  sw('') + CUR,
]);

const vrow = (id, name, ports = '') => (id.padEnd(5) + name.padEnd(33) + 'active'.padEnd(10) + ports).trimEnd();
const vlans = [
  ['1', 'default', 'Gi0/5, Gi0/6, Gi0/7, Gi0/8, Gi0/20, Gi0/24, Gi0/41'],
  ['2', 'VLAN0002'], ['10', 'gestio_profes', 'Gi0/21'], ['20', 'STORAGE_PROXMOX'], ['30', 'VLAN_SERVIDORES'],
  ['50', 'DMZ'], ['99', 'linux'], ['100', 'RI_MGMT'], ['101', 'RI_Cretors'], ['102', 'RI_Scada'], ['103', 'RI_SGE'],
  ['104', 'RI_Iluminacion'], ['105', 'RI_Codificacion'], ['106', 'RI_Depuradora'],
  ['110', 'SERVIDORS', 'Gi0/1, Gi0/2, Gi0/3, Gi0/9, Gi0/10'], ['120', 'Comercial'], ['130', 'Administracio'],
  ['140', 'PRACTIQUES_ASIX2'],
  ...[141, 142, 143, 144, 145, 146, 147, 148, 149].map(n => [String(n), `VLAN0${n}`]),
  ['170', 'Seg_Int_Macrolan'], ['180', 'VLAN0180'], ['199', 'Gestio', 'Gi0/4'],
  ['210', 'ServidoresMad', 'Gi0/11, Gi0/12, Gi0/13, Gi0/15'], ['220', 'ComercialMad', 'Gi0/17'],
  ['230', 'ProduccioMad', 'Gi0/14, Gi0/18'], ['299', 'GestionMad', 'Gi0/16, Gi0/19'],
  ['310', 'SERVIDOR-Sevilla', 'Gi0/23'], ['320', 'RRHH-Sevilla', 'Gi0/25, Gi0/26'],
  ['330', 'DIRECCION-Sevilla', 'Gi0/27, Gi0/28'], ['399', 'GESTION-Sevilla', 'Gi0/29, Gi0/30'],
  ['410', 'SERVIDORES_BILBAO', 'Gi0/31, Gi0/40'], ['420', 'TIC_BILBAO', 'Gi0/32, Gi0/33, Gi0/37, Gi0/38'],
  ['430', 'ID_BILBAO', 'Gi0/34'], ['490', 'GESTION_BILBAO', 'Gi0/35, Gi0/36, Gi0/39'],
  ['900', 'TRANSIT_2921'], ['901', 'TRANSIT_2901'],
];
shots['p5-03-switch-show-vlan-brief'] = win(TT, [
  sw('show vlan brief'),
  '',
  'VLAN Name                             Status    Ports',
  '---- -------------------------------- --------- -------------------------------',
  ...vlans.map(r => { const s = esc(vrow(...r)); return ['1', '110', '120', '130', '199'].includes(r[0]) ? `<span class="hl">${s}</span>` : s; }),
  '<span class="dim"> --More-- </span>',
]);

/* ---------------- Windows Server: cmd */
const CT = 'Administrador: Símbolo del sistema';
const CP = 'C:\\Users\\Administrador&gt;';
const ipcfg = (gw, dns) => [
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
  '   DHCP habilitado . . . . . . . . . . . . . : no',
  '   Configuración automática habilitada . . . : sí',
  '   Vínculo: dirección IPv6 local. . . : fe80::2dc2:a9d3:89d1:1555%15(Preferido)',
  '   Dirección IPv4. . . . . . . . . . . . . . : 10.1.10.10(Preferido)',
  '   Máscara de subred . . . . . . . . . . . . : 255.255.255.0',
  `<span class="hl">   Puerta de enlace predeterminada . . . . . : ${gw}</span>`,
  '   IAID DHCPv6 . . . . . . . . . . . . . . . : 364651537',
  '   DUID de cliente DHCPv6. . . . . . . . . . : 00-01-00-01-30-32-88-72-8C-BC-24-11-80-2C-87',
  ...dns.map((d, i) => i === 0 ? `<span class="hl">   Servidores DNS. . . . . . . . . . . . . . : ${d}</span>` : `<span class="hl">                                               ${d}</span>`),
  '   NetBIOS sobre TCP/IP. . . . . . . . . . . : habilitado',
  '',
  CP + CUR,
];
shots['p5-04-windows-ipconfig-inicial'] = win(CT, ipcfg('', ['fec0:0:0:ffff::1%1', 'fec0:0:0:ffff::2%1', 'fec0:0:0:ffff::3%1']), 'wt');

shots['p5-06-windows-netsh'] = win(CT, [
  CP + 'netsh interface ipv4 set address name="Ethernet" static 10.1.10.10 255.255.255.0 10.1.10.1',
  '',
  CP + 'netsh interface ipv4 set dnsservers name="Ethernet" static 10.239.3.7 primary',
  'El servidor DNS configurado es incorrecto o no existe.',
  '',
  CP + CUR,
], 'wt');

shots['p5-07-windows-ipconfig-corregit'] = win(CT, ipcfg('10.1.10.1', ['10.239.3.7']), 'wt');

shots['p5-08-windows-ping'] = win(CT, [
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
  CP + 'ping 172.16.2.1',
  '',
  'Haciendo ping a 172.16.2.1 con 32 bytes de datos:',
  '<span class="e">Tiempo de espera agotado para esta solicitud.</span>',
  '<span class="e">Tiempo de espera agotado para esta solicitud.</span>',
], 'wt');

shots['p5-09-windows-tracert'] = win(CT, [
  CP + 'tracert -d 8.8.8.8',
  '',
  'Traza a 8.8.8.8 sobre caminos de 30 saltos como máximo.',
  '',
  '  1     1 ms    &lt;1 ms     2 ms  10.1.10.1',
  '  2     *        *        *     Tiempo de espera agotado para esta solicitud.',
  '  3     *        *        *     Tiempo de espera agotado para esta solicitud.',
  '  4  ^C',
  CP + CUR,
], 'wt');

/* ---------------- switch i router: diagnòstic */
shots['p5-10-switch-ping-cdp'] = win(TT, [
  'User Access Verification',
  '',
  'Password:',
  'SW-BIL-3560&gt;enable',
  'Password:',
  sw('ping 172.16.2.1 source vlan 110'),
  '',
  'Type escape sequence to abort.',
  'Sending 5, 100-byte ICMP Echos to 172.16.2.1, timeout is 2 seconds:',
  'Packet sent with a source address of 10.1.10.1',
  '.....',
  '<span class="r">Success rate is 0 percent (0/5)</span>',
  sw('show cdp neighbors'),
  'Capability Codes: R - Router, T - Trans Bridge, B - Source Route Bridge',
  '                  S - Switch, H - Host, I - IGMP, r - Repeater, P - Phone,',
  '                  D - Remote, C - CVTA, M - Two-port Mac Relay',
  '',
  'Device ID        Local Intrfce     Holdtme    Capability  Platform  Port ID',
  '<span class="hl">RouterInternet   Gig 0/47          177            R B S I CISCO2921 Gig 0/0</span>',
  sw('') + CUR,
]);

shots['p5-11-switch-gi047'] = win(TT, [
  sw('show ip interface brief | include 0/47'),
  '<span class="hl">GigabitEthernet0/47    172.16.2.2      YES NVRAM  up                    up</span>',
  sw('') + CUR,
]);

const TR = 'professor@pc3-2nfpb: ~ (telnet 172.16.2.1)';
shots['p5-12-router-interfaces-rutes'] = win(TR, [
  rt('show ip interface brief'),
  'Interface                      IP-Address      OK? Method Status                Protocol',
  'Embedded-Service-Engine0/0     unassigned      YES NVRAM  administratively down down',
  'GigabitEthernet0/0             172.16.2.1      YES NVRAM  up                    up',
  'GigabitEthernet0/1             unassigned      YES NVRAM  administratively down down',
  '<span class="hl">GigabitEthernet0/2             10.2.1.150      YES DHCP   up                    up</span>',
  'NVI0                           172.16.2.1      YES unset  up                    up',
  rt('show ip route'),
  'Codes: L - local, C - connected, S - static, R - RIP, M - mobile, B - BGP',
  '       D - EIGRP, EX - EIGRP external, O - OSPF, IA - OSPF inter area',
  '       N1 - OSPF NSSA external type 1, N2 - OSPF NSSA external type 2',
  '       E1 - OSPF external type 1, E2 - OSPF external type 2',
  '       i - IS-IS, su - IS-IS summary, L1 - IS-IS level-1, L2 - IS-IS level-2',
  '       ia - IS-IS inter area, * - candidate default, U - per-user static route',
  '       o - ODR, P - periodic downloaded static route, H - NHRP, l - LISP',
  '       a - application route',
  '       + - replicated route, % - next hop override',
  '',
  'Gateway of last resort is 10.2.1.254 to network 0.0.0.0',
  '',
  'S*    0.0.0.0/0 [254/0] via 10.2.1.254',
  '      10.0.0.0/8 is variably subnetted, 8 subnets, 2 masks',
  'C        10.2.1.0/24 is directly connected, GigabitEthernet0/2',
  'L        10.2.1.150/32 is directly connected, GigabitEthernet0/2',
  'S        10.2.10.0/24 [1/0] via 172.16.2.2',
  'S        10.2.20.0/24 [1/0] via 172.16.2.2',
  'S        10.2.30.0/24 [1/0] via 172.16.2.2',
  'S        10.2.99.0/24 [1/0] via 172.16.2.2',
  'S        10.10.10.0/24 [1/0] via 172.16.2.2',
  'S        10.20.20.0/24 [1/0] via 172.16.2.2',
  '      172.16.0.0/16 is variably subnetted, 2 subnets, 2 masks',
  'C        172.16.2.0/30 is directly connected, GigabitEthernet0/0',
  'L        172.16.2.1/32 is directly connected, GigabitEthernet0/0',
  'S     192.168.1.0/24 [1/0] via 172.16.2.2',
  rt('') + CUR,
]);

shots['p5-13-router-nat-acl'] = win(TR, [
  rt('ping 8.8.8.8'),
  'Type escape sequence to abort.',
  'Sending 5, 100-byte ICMP Echos to 8.8.8.8, timeout is 2 seconds:',
  '.....',
  '<span class="r">Success rate is 0 percent (0/5)</span>',
  rt('show running-config | include ip nat'),
  ' ip nat inside',
  ' ip nat outside',
  'ip nat inside source list ACL_NAT_INTERNET interface GigabitEthernet0/2 overload',
  rt('show access-lists'),
  'Standard IP access list ACL_NAT_INTERNET',
  '    10 permit 192.168.1.0, wildcard bits 0.0.0.255',
  '<span class="hl">    20 permit 10.0.0.0, wildcard bits 0.255.255.255 (198 matches)</span>',
  '    30 permit 10.2.1.0, wildcard bits 0.0.0.255',
  '    40 permit 172.16.2.0, wildcard bits 0.0.0.255 (9 matches)',
  '    50 permit 172.16.3.0, wildcard bits 0.0.0.255',
  rt('') + CUR,
]);

shots['p5-14-router-ping-gateway-dns'] = win(TR, [
  rt('ping 10.2.1.254'),
  'Type escape sequence to abort.',
  'Sending 5, 100-byte ICMP Echos to 10.2.1.254, timeout is 2 seconds:',
  '!!!!!',
  '<span class="g">Success rate is 100 percent (5/5), round-trip min/avg/max = 1/1/4 ms</span>',
  rt('ping 10.239.3.7'),
  'Type escape sequence to abort.',
  'Sending 5, 100-byte ICMP Echos to 10.239.3.7, timeout is 2 seconds:',
  '.....',
  '<span class="r">Success rate is 0 percent (0/5)</span>',
  rt('') + CUR,
]);

shots['p5-15-router-telnet-53-dhcp'] = win(TR, [
  rt('telnet 8.8.8.8 53'),
  'Trying 8.8.8.8, 53 ... <span class="g">Open</span>',
  '&amp;x',
  '[Connection to 8.8.8.8 closed by foreign host]',
  rt(''),
  rt('disconnect'),
  '% No current connection',
  rt('show dhcp lease'),
  'Temp IP addr: 10.2.1.150  for peer on Interface: GigabitEthernet0/2',
  'Temp  sub net mask: 255.255.255.0',
  '   DHCP Lease server: 10.2.1.254, state: 5 Bound',
  '   DHCP transaction id: 45',
  '   Lease: 43200 secs,  Renewal: 21600 secs,  Rebind: 37800 secs',
  'Temp default-gateway addr: 10.2.1.254',
  '   Next timer fires after: 05:13:48',
  '   Retry count: 0   Client-ID: cisco-8843.e17e.d322-Gi0/2',
  '   Client-ID hex dump: 636973636F2D383834332E653137652E',
  '                       643332322D4769302F32',
  '   Hostname: RouterInternet',
  rt('') + CUR,
]);

shots['p5-16-router-ruta-10-1'] = win(TR, [
  rt('configure terminal'),
  'Enter configuration commands, one per line.  End with CNTL/Z.',
  rt('ip route 10.1.0.0 255.255.0.0 172.16.2.2', '(config)'),
  rt('end', '(config)'),
  rt('show ip route | include 10.1'),
  '<span class="hl">S        10.1.0.0/16 [1/0] via 172.16.2.2</span>',
  'S        10.10.10.0/24 [1/0] via 172.16.2.2',
  rt('ping 10.1.10.10'),
  'Type escape sequence to abort.',
  'Sending 5, 100-byte ICMP Echos to 10.1.10.10, timeout is 2 seconds:',
  '.....',
  'Success rate is 0 percent (0/5)',
  rt('') + CUR,
]);

shots['p5-17-windows-ping-router-nslookup'] = win(CT, [
  CP + 'ping 172.16.2.1',
  '',
  'Haciendo ping a 172.16.2.1 con 32 bytes de datos:',
  'Respuesta desde 172.16.2.1: bytes=32 tiempo=1ms TTL=254',
  'Respuesta desde 172.16.2.1: bytes=32 tiempo&lt;1m TTL=254',
  'Respuesta desde 172.16.2.1: bytes=32 tiempo&lt;1m TTL=254',
  'Respuesta desde 172.16.2.1: bytes=32 tiempo=1ms TTL=254',
  '',
  'Estadísticas de ping para 172.16.2.1:',
  '    Paquetes: enviados = 4, recibidos = 4, perdidos = 0',
  '    (0% perdidos),',
  'Tiempos aproximados de ida y vuelta en milisegundos:',
  '    Mínimo = 0ms, Máximo = 1ms, Media = 0ms',
  '',
  CP + 'nslookup google.com',
  'Servidor:  UnKnown',
  'Address:  10.239.3.7',
  '',
  'Respuesta no autoritativa:',
  'Nombre:  forcesafesearch.google.com',
  'Addresses:  2001:4860:4802:32::78',
  '          216.239.38.120',
  'Aliases:  google.com',
  '',
  CP + CUR,
], 'wt');

/* ---------------- Windows Server: PowerShell (DHCP) */
const PT = 'Administrador: Windows PowerShell';
const PP = 'PS C:\\WINDOWS\\system32&gt; ';
// pinta un comandament de PowerShell: cmdlet groc, paràmetres grisos, cadenes cian
const ps = (cmd) => PP + esc(cmd)
  .replace(/"([^"]*)"/g, '\u0001$1\u0002')
  .replace(/^([A-Za-z]+-[A-Za-z0-9]+)/, '\u0003$1\u0004')
  .replace(/\| ([A-Za-z]+-[A-Za-z0-9]+)/g, '| \u0003$1\u0004')
  .replace(/ (-[A-Za-z]+)/g, ' \u0005$1\u0004')
  .replace(/\u0001/g, '<span class="s">"').replace(/\u0002/g, '"</span>')
  .replace(/\u0003/g, '<span class="k">').replace(/\u0005/g, '<span class="pa">').replace(/\u0004/g, '</span>');

shots['p5-18-dhcp-estat-inicial'] = win(PT, [
  ps('Get-DhcpServerv4Scope'),
  ps('Get-DhcpServerv4OptionValue'),
  ps('Get-DhcpServerv4OptionValue -ScopeId 10.1.10.0'),
  '<span class="e">Get-DhcpServerv4OptionValue : No se pudieron obtener valores de opción en el servidor WS2025-ASIX01.</span>',
  '<span class="e">En línea: 1 Carácter: 1</span>',
  '<span class="e">+ Get-DhcpServerv4OptionValue -ScopeId 10.1.10.0</span>',
  '<span class="e">+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~</span>',
  '<span class="e">    + CategoryInfo          : ObjectNotFound: (WS2025-ASIX01:root/Microsoft/...erv4OptionValue) [Get-DhcpS</span>',
  '<span class="e">   erverv4OptionValue], CimException</span>',
  '<span class="e">    + FullyQualifiedErrorId : DHCP 20005,Get-DhcpServerv4OptionValue</span>',
  '',
  PP + CUR,
], 'wt');

const scope = (id, name, n) => [
  `ScopeId          : ${id}`,
  `Name             : ${name}`,
  'Description      :',
  'SuperscopeName   :',
  'SubnetMask       : 255.255.255.0',
  `StartRange       : 10.1.${n}.100`,
  `EndRange         : 10.1.${n}.200`,
  'LeaseDuration    : 8.00:00:00',
  'NapProfile       :',
  'NapEnable        : False',
  'Delay(ms)        : 0',
  'State            : Active',
  'Type             : Dhcp',
  'MaxBootpClients  : 4294967295',
  'ActivatePolicies : True',
  '',
];
shots['p5-19-dhcp-ambits-errada'] = win(PT, [
  ps('Add-DhcpServerv4Scope -Name "VLAN120-Comercial" -StartRange 10.1.20.100 -EndRange 10.1.20.200 -SubnetMask 255.255.255.0 -State Active'),
  ps('Add-DhcpServerv4Scope -Name "VLAN130-Administracio" -StartRange 10.1.30.100 -EndRange 10.1.30.200 -SubnetMask 255.255.255.0 -State Active'),
  ps('Add-DhcpServerv4Scope -Name "VLAN199-Gestio" -StartRange 10.1.40.100 -EndRange 10.1.40.200 -SubnetMask 255.255.255.0 -State Active'),
  ps('Get-DhcpServerv4Scope | Format-List'),
  '',
  ...scope('10.1.10.0', 'VLAN110-Servidors', 10),
  ...scope('10.1.20.0', 'VLAN120-Comercial', 20),
  ...scope('10.1.30.0', 'VLAN130-Administracio', 30),
  ...scope('10.1.40.0', 'VLAN199-Gestio', 40).map((l, i) => (i === 0 || i === 5 || i === 6) ? `<span class="hl">${l}</span>` : l),
  PP + CUR,
], 'wt');

shots['p5-20-dhcp-opcions'] = win(PT, [
  ps('Set-DhcpServerv4OptionValue -ScopeId 10.1.10.0 -Router 10.1.10.1'),
  ps('Set-DhcpServerv4OptionValue -ScopeId 10.1.20.0 -Router 10.1.20.1'),
  ps('Set-DhcpServerv4OptionValue -ScopeId 10.1.30.0 -Router 10.1.30.1'),
  ps('Set-DhcpServerv4OptionValue -ScopeId 10.1.99.0 -Router 10.1.99.1'),
  ps('Set-DhcpServerv4OptionValue -DnsServer 10.239.3.7 -Force'),
  PP + CUR,
], 'wt');

shots['p5-21-dhcp-ambits-correctes'] = win(PT, [
  ps('Get-DhcpServerv4Scope'),
  '',
  '<span class="hd">ScopeId         SubnetMask      Name           State    StartRange       EndRange         LeaseDuration</span>',
  '<span class="hd">-------         ----------      ----           -----    ----------       --------         -------------</span>',
  '10.1.10.0       255.255.255.0   VLAN110-Ser... Active   10.1.10.100      10.1.10.200      8.00:00:00',
  '10.1.20.0       255.255.255.0   VLAN120-Com... Active   10.1.20.100      10.1.20.200      8.00:00:00',
  '10.1.30.0       255.255.255.0   VLAN130-Adm... Active   10.1.30.100      10.1.30.200      8.00:00:00',
  '<span class="hl">10.1.99.0       255.255.255.0   VALN199-Gestio Active   10.1.99.100      10.1.99.200      8.00:00:00</span>',
  '',
  ps('Get-DhcpServerv4OptionValue'),
  '',
  '<span class="hd">OptionId   Name            Type       Value                VendorClass     UserClass       PolicyName</span>',
  '<span class="hd">--------   ----            ----       -----                -----------     ---------       ----------</span>',
  '6          Servidores DNS  IPv4Add... {10.239.3.7}',
  '',
  PP + CUR,
], 'wt');

const opt = (gw) => [
  '51         Concesión       DWord      {691200}',
  `3          Enrutador       IPv4Add... {${gw}}`,
];
shots['p5-22-dhcp-opcio-router'] = win(PT, [
  ps('Set-DhcpServerv4Scope -ScopeId 10.1.99.0 -Name "VLAN199-Gestio"'),
  PP + '<span class="s">"10.1.10.0"</span>,<span class="s">"10.1.20.0"</span>,<span class="s">"10.1.30.0"</span>,<span class="s">"10.1.99.0"</span> | <span class="k">ForEach-Object</span> { <span class="k">Get-DhcpServerv4OptionValue</span> <span class="pa">-ScopeId</span> $_ }',
  '',
  '<span class="hd">OptionId   Name            Type       Value                VendorClass     UserClass       PolicyName</span>',
  '<span class="hd">--------   ----            ----       -----                -----------     ---------       ----------</span>',
  ...opt('10.1.10.1'), ...opt('10.1.20.1'), ...opt('10.1.30.1'), ...opt('10.1.99.1'),
  '',
  PP + CUR,
], 'wt');

shots['p5-24-dhcp-reserva'] = win(PT, [
  ps('Add-DhcpServerv4Reservation -ScopeId 10.1.10.0 -IPAddress 10.1.10.20 -ClientID "BC-24-11-F9-19-D2" -Name "UbuntuServer"'),
  ps('Get-DhcpServerv4Reservation -ScopeId 10.1.10.0'),
  '',
  '<span class="hd">IPAddress        ScopeId          ClientId           Name             Type             Description</span>',
  '<span class="hd">---------        -------          --------           ----             ----             -----------</span>',
  '<span class="hl">10.1.10.20       10.1.10.0        bc-24-11-f9-19-d2  UbuntuServer     Both</span>',
  '',
  PP + CUR,
], 'wt');

/* ---------------- Ubuntu Server (consola de la VM) */
const UT = 'sede@valencia2: ~';
const UP = '<span class="u">sede@valencia2</span>:<span class="d">~</span>$ ';
shots['p5-25-ubuntu-netplan-cloud-init'] = win(UT, [
  UP + 'sudo cat /etc/netplan/50-cloud-init.yaml',
  '[sudo] password for sede:',
  '# This file is generated from information provided by the datasource.  Changes',
  '# to it will not persist across an instance reboot.  To disable cloud-init\'s',
  '# network configuration capabilities, write a file',
  '# /etc/cloud/cloud.cfg.d/99-disable-network-config.cfg with the following:',
  '# network: {config: disabled}',
  'network:',
  '<span class="hl">    ethernets: {}</span>',
  '    version: 2',
  UP + 'ip -br a',
  'lo               UNKNOWN        127.0.0.1/8 ::1/128',
  '<span class="hl">ens18            DOWN</span>',
  UP + 'sudo ls /etc/cloud/cloud.cfg.d/',
  '05_logging.cfg  20-disable-cc-dpkg-grub.cfg  90_dpkg.cfg  90-installer-network.cfg  99-installer.cfg  curtin-preserve-sources.cfg  README',
  UP + CUR,
]);

shots['p5-26-ubuntu-fitxers-xarxa'] = win(UT, [
  UP + 'sudo cat /etc/cloud/cloud.cfg.d/99-disable-network-config.cfg',
  'network: {config: disabled}',
  UP + 'sudo cat /etc/netplan/01-dhcp.yaml',
  'network:',
  '  version: 2',
  '  ethernets:',
  '    ens18:',
  '      dhcp4: true',
  '<span class="hl">      dhcp-identifier: mac</span>',
  UP + CUR,
]);

const WARN = (p, t) => `** (${p}): <span class="y">WARNING</span> **: <span class="b">${t}</span>: Permissions for /etc/netplan/01-dhcp.yaml are too open. Netplan configuration should NOT be accessible by others.`;
shots['p5-27-ubuntu-dhcp-10-1-10-100'] = win(UT, [
  UP + 'sudo netplan apply',
  '',
  WARN('generate:1437', '09:27:45.457'),
  '',
  WARN('process:1436', '09:27:45.893'),
  '',
  WARN('process:1436', '09:27:46.016'),
  UP + 'ip -br a',
  'lo               UNKNOWN        127.0.0.1/8 ::1/128',
  '<span class="hl">ens18            UP             10.1.10.100/24 metric 100 fe80::be24:11ff:fef9:19d2/64</span>',
  UP + 'ip r',
  'default via 10.1.10.1 dev ens18 proto dhcp src 10.1.10.100 metric 100',
  '10.1.10.0/24 dev ens18 proto kernel scope link src 10.1.10.100 metric 100',
  '10.1.10.1 dev ens18 proto dhcp scope link src 10.1.10.100 metric 100',
  '10.239.3.7 via 10.1.10.1 dev ens18 proto dhcp src 10.1.10.100 metric 100',
  UP + CUR,
]);

shots['p5-28-ubuntu-reserva-nslookup'] = win(UT, [
  UP + 'sudo chmod 600 /etc/netplan/01-dhcp.yaml',
  UP + 'sudo netplan apply',
  UP + 'ip -br a',
  'lo               UNKNOWN        127.0.0.1/8 ::1/128',
  '<span class="hl">ens18            UP             10.1.10.20/24 metric 100 fe80::be24:11ff:fef9:19d2/64</span>',
  UP + 'ping 8.8.8.8',
  'PING 8.8.8.8 (8.8.8.8) 56(84) bytes of data.',
  '^C',
  '--- 8.8.8.8 ping statistics ---',
  '<span class="r">4 packets transmitted, 0 received, 100% packet loss, time 3053ms</span>',
  '',
  UP + 'nslookup google.com',
  'Server:         127.0.0.53',
  'Address:        127.0.0.53#53',
  '',
  'Non-authoritative answer:',
  'google.com      canonical name = forcesafesearch.google.com.',
  'Name:   forcesafesearch.google.com',
  '<span class="g">Address: 216.239.38.120</span>',
  'Name:   forcesafesearch.google.com',
  'Address: 2001:4860:4802:32::78',
  '',
  UP + CUR,
]);

/* ---------------- Proxmox: targeta de xarxa de les VM */
const dlgCss = `
body{margin:0;padding:30px;background:#fff;font:13px 'DejaVu Sans',sans-serif;color:#222}
.dlg{display:inline-block;width:720px;background:#fff;border:1px solid #b5b8c8;border-radius:3px}
.t{padding:8px 12px;color:#3892d4;font-size:14px;border-bottom:1px solid #e3e3e3;display:flex}.t span{margin-left:auto;color:#999}
.body{padding:12px 14px;display:grid;grid-template-columns:1fr 1fr;gap:6px 28px}
.f{display:grid;grid-template-columns:120px 1fr;align-items:center;min-height:26px}
.in{border:1px solid #c5c5c5;padding:3px 18px 3px 6px;min-height:15px;position:relative;white-space:nowrap}
.in.dd:after{content:'⌄';position:absolute;right:6px;top:-1px;color:#888}
.dis{color:#aaa}.in.dis{border-color:#e2e2e2}
.hl{background:#fdf6c3}
.cb{width:12px;height:12px;border:1px solid #999;display:inline-block;font:bold 11px/12px sans-serif;text-align:center;color:#3892d4}
.sep{grid-column:1/3;border-top:1px solid #e3e3e3;margin:4px 0}
.ft{display:flex;align-items:center;gap:8px;padding:8px 12px;border-top:1px solid #e3e3e3}.ft .sp{flex:1}
.b{border:1px solid #3892d4;background:#3892d4;color:#fff;padding:4px 12px;border-radius:3px}
`;
const fld = (l, v, o = {}) => `<div class="f"><label class="${o.dis ? 'dis' : ''}">${l}</label>${o.cb !== undefined
  ? `<span class="cb">${o.cb ? '✓' : ''}</span>` : `<div class="in${o.dd ? ' dd' : ''}${o.dis ? ' dis' : ''}${o.hl ? ' hl' : ''}">${v}</div>`}</div>`;
const nic = (model, mac) => `<!doctype html><html><head><meta charset="utf-8"><style>${dlgCss}</style></head><body>
<div class="dlg"><div class="t">Editar: Dispositivo de red<span>⊗</span></div><div class="body">
${fld('Puente:', 'vmbr0', { dd: 1, hl: 1 })}${fld('Modelo:', model, { dd: 1 })}
${fld('Etiqueta VLAN:', 'Ninguna VLAN', { hl: 1 })}${fld('Dirección MAC:', mac, { hl: 1 })}
${fld('Cortafuego:', '', { cb: true })}<div></div>
<div class="sep"></div>
${fld('Desconectar:', '', { cb: false })}${fld('Tasa límite (MB/s):', 'unlimited', { dis: 1 })}
${fld('MTU:', '1500 (1 = bridge MTU)', { dis: 1 })}${fld('Multiqueue:', '', { dis: 1 })}
</div><div class="ft"><span>❔ Ayuda</span><span class="sp"></span><span>Avanzado <span class="cb">✓</span></span><span class="b">Aceptar</span></div></div></body></html>`;
shots['p5-05-proxmox-xarxa-vm-windows'] = nic('Intel E1000', 'BC:24:11:80:2C:87');
shots['p5-23-proxmox-xarxa-vm-ubuntu'] = nic('VirtIO (paravirtualizado)', 'BC:24:11:F9:19:D2');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1400, height: 1400 } });
  for (const name of Object.keys(shots).sort()) {
    await page.setContent(shots[name], { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    const el = (await page.$('.win')) || (await page.$('.dlg'));
    await el.screenshot({ path: path.join(OUT, `${name}.png`) });
    console.log('ok', name);
  }
  await browser.close();
})();
