// Capturas recreadas de la Práctica 6 (servei DNS amb BIND 9 i rèplica a Oviedo).
// Se han transcrito de las fotos de Imgs/p6/ (mismo número de foto). Uso: node generar_p6.js <directorio_salida>
// Solo se completan los finales de línea que salen cortados en la foto con el valor que se ve en
// otra captura (p. ej. el SOA completo) y se omiten las líneas de progreso de apt.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUT = process.argv[2] || '.';
fs.mkdirSync(OUT, { recursive: true });

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const sp = (c, s) => `<span class="${c}">${esc(s)}</span>`;

const css = `
body{margin:0;padding:30px;background:#fff;font-family:Inter,sans-serif}
.win{display:inline-block;border-radius:8px;overflow:hidden;border:1px solid #111}
.bar{height:32px;background:#3a3a3a;color:#ddd;font-size:13px;display:flex;align-items:center;justify-content:center;position:relative}
.bar .btns{position:absolute;right:12px;display:flex;gap:8px}
.bar .btns i{width:12px;height:12px;border-radius:50%;background:#5a5a5a;display:block}
.bar .btns i:last-child{background:#e0553a}
pre{margin:0;padding:12px 16px 16px;color:#e8e8e8;background:#262626;font:14px/1.45 'DejaVu Sans Mono',monospace;white-space:pre-wrap;word-break:break-all;width:100ch}
.u{color:#8ae234;font-weight:bold}.d{color:#729fcf;font-weight:bold}.c{background:#e8e8e8}
.g{color:#8ae234}.r{color:#ef6b6b}.o{color:#f0a04b}.y{color:#fce94f}.dim{color:#8a8a8a}.b{font-weight:bold}
.hl{background:rgba(252,233,79,.20)}
/* consola física de Proxmox (tty) */
.tty .bar{background:#202020}
.tty pre{background:#000;color:#d0d0d0}
.tty .g{color:#55d655}.tty .r{color:#ff5f5f}
/* nano */
.nano pre{padding-top:0}
.nano .top{display:block;background:#d0d0d0;color:#111;margin:0 -16px 4px;padding:0 16px}
.nano .ccur{background:#d0d0d0;color:#000}
/* windows */
.wt .bar{background:#1f1f1f;justify-content:flex-start;padding-left:14px}
.wt pre{background:#0c0c0c;color:#cccccc}
`;
const win = (title, lines, cls = '', w) => `<!doctype html><html><head><meta charset="utf-8"><style>${css}${w ? `pre{width:${w}ch}` : ''}</style></head><body>
<div class="win ${cls}"><div class="bar">${esc(title)}<span class="btns"><i></i><i></i><i></i></span></div><pre>${lines.join('\n')}</pre></div></body></html>`;
const CUR = '<span class="c">&nbsp;</span>';
const shots = {};

/* ---------------- equips */
const ST = 'sede (consola de Proxmox)';
const R = c => esc('root@sede:~# ') + esc(c);
const CT = 'professor@pc3-2nfpb: ~';
const P = c => '<span class="u">professor@pc3-2nfpb</span>:<span class="d">~</span>$ ' + esc(c);
const OT = 'oviedo@srv-oviedo: ~';
const O = c => '<span class="u">oviedo@srv-oviedo</span>:<span class="d">~</span>$ ' + esc(c);
const val = s => esc(s).replace(/valencia/g, '<span class="r">valencia</span>');

/* ---------------- sortida de dig */
const pad = (s, n) => s.padEnd(n);
const rr = (name, type, data) => esc((name.length >= 24 ? name + ' ' : pad(name, 24)) + pad('3600', 8) + pad('IN', 8) + pad(type, 8) + data);
function dig({ prompt, ver, server, srvLabel, q, qtype = 'A', id, flags = 'qr aa rd', ans, add = [], cookie, time = '0', when, size, auth = 0, warn = true }) {
  const cmd = `dig @${server} ${q}${qtype !== 'A' ? ' ' + qtype : ''}`;
  return [
    prompt(cmd),
    '',
    esc(`; <<>> DiG ${ver} <<>> @${server} ${q}${qtype !== 'A' ? ' ' + qtype : ''}`),
    '; (1 server found)',
    ';; global options: +cmd',
    ';; Got answer:',
    esc(`;; ->>HEADER<<- opcode: QUERY, status: `) + sp('g', 'NOERROR') + `, id: ${id}`,
    `;; flags: ${flags.replace(' aa ', ' <span class="hl">aa</span> ')}; QUERY: 1, ANSWER: ${ans.length}, AUTHORITY: ${auth}, ADDITIONAL: ${add.length + 1}`,
    ...(warn ? [';; WARNING: recursion requested but not available'] : []),
    '',
    ';; OPT PSEUDOSECTION:',
    '; EDNS: version: 0, flags:; udp: 1232',
    `; COOKIE: ${cookie} (good)`,
    ';; QUESTION SECTION:',
    esc(pad(';' + q + '.', 32) + pad('IN', 8) + qtype),
    '',
    ';; ANSWER SECTION:',
    ...ans.map(a => rr(...a)),
    ...(add.length ? ['', ';; ADDITIONAL SECTION:', ...add.map(a => rr(...a))] : []),
    '',
    `;; Query time: ${time} msec`,
    `;; SERVER: ${srvLabel}`,
    `;; WHEN: ${when}`,
    `;; MSG SIZE  rcvd: ${size}`,
    '',
  ];
}
const DEB = '9.18.49-1~deb12u3-Debian';
const UBU = '9.18.39-0ubuntu0.24.04.9-Ubuntu';
const SOA = s => `ns1.valencia.pi.com. admin.valencia.pi.com. ${s} 3600 900 604800 300`;

/* ---------------- 01 ip a */
shots['p6-01-ip-servidor'] = win(ST, [
  R('ip a'),
  '1: lo: &lt;LOOPBACK,UP,LOWER_UP&gt; mtu 65536 qdisc noqueue state UNKNOWN group default qlen 1000',
  '    link/loopback 00:00:00:00:00:00 brd 00:00:00:00:00:00',
  '    inet 127.0.0.1/8 scope host lo',
  '       valid_lft forever preferred_lft forever',
  '    inet6 ::1/128 scope host noprefixroute',
  '       valid_lft forever preferred_lft forever',
  '2: enp1s0f0: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc mq master vmbr0 state UP group default qlen 1000',
  '    link/ether 58:f3:9c:89:a6:50 brd ff:ff:ff:ff:ff:ff',
  '3: enp1s0f1: &lt;BROADCAST,MULTICAST&gt; mtu 1500 qdisc noop state DOWN group default qlen 1000',
  '    link/ether 58:f3:9c:89:a6:51 brd ff:ff:ff:ff:ff:ff',
  '4: enp130s0f0: &lt;BROADCAST,MULTICAST&gt; mtu 1500 qdisc noop state DOWN group default qlen 1000',
  '    link/ether a0:36:9f:4d:6f:7c brd ff:ff:ff:ff:ff:ff',
  '5: enp130s0f1: &lt;BROADCAST,MULTICAST&gt; mtu 1500 qdisc noop state DOWN group default qlen 1000',
  '    link/ether a0:36:9f:4d:6f:7d brd ff:ff:ff:ff:ff:ff',
  '6: enp130s0f2: &lt;BROADCAST,MULTICAST&gt; mtu 1500 qdisc noop state DOWN group default qlen 1000',
  '    link/ether a0:36:9f:4d:6f:7e brd ff:ff:ff:ff:ff:ff',
  '7: enp130s0f3: &lt;BROADCAST,MULTICAST&gt; mtu 1500 qdisc noop state DOWN group default qlen 1000',
  '    link/ether a0:36:9f:4d:6f:7f brd ff:ff:ff:ff:ff:ff',
  '8: vmbr0: &lt;BROADCAST,MULTICAST,UP,LOWER_UP&gt; mtu 1500 qdisc noqueue state UP group default qlen 1000',
  '    link/ether 58:f3:9c:89:a6:50 brd ff:ff:ff:ff:ff:ff',
  '<span class="hl">    inet 10.1.10.2/24 scope global vmbr0</span>',
  '       valid_lft forever preferred_lft forever',
  '    inet6 fe80::5af3:9cff:fe89:a650/64 scope link',
  '       valid_lft forever preferred_lft forever',
  R('') + CUR,
], 'tty', 104);

/* ---------------- 02 apt */
const E = s => sp('r', 'E:') + ' ' + esc(s);
const N = s => sp('o', 'N:') + ' ' + esc(s);
shots['p6-02-instalacio-bind9'] = win(ST, [
  R('apt update'),
  'Hit:1 http://security.debian.org bookworm-security InRelease',
  'Hit:2 http://ftp.es.debian.org/debian bookworm InRelease',
  'Hit:3 http://ftp.es.debian.org/debian bookworm-updates InRelease',
  'Err:4 https://enterprise.proxmox.com/debian/ceph-quincy bookworm InRelease',
  '  401  Unauthorized [IP: 51.91.38.34 443]',
  'Err:5 https://enterprise.proxmox.com/debian/pve bookworm InRelease',
  '  401  Unauthorized [IP: 51.91.38.34 443]',
  'Reading package lists... Done',
  E('Failed to fetch https://enterprise.proxmox.com/debian/ceph-quincy/dists/bookworm/InRelease  401  Unauthorized [IP: 51.91.38.34 443]'),
  E("The repository 'https://enterprise.proxmox.com/debian/ceph-quincy bookworm InRelease' is not signed."),
  N("Updating from such a repository can't be done securely, and is therefore disabled by default."),
  N('See apt-secure(8) manpage for repository creation and user configuration details.'),
  E('Failed to fetch https://enterprise.proxmox.com/debian/pve/dists/bookworm/InRelease  401  Unauthorized [IP: 51.91.38.34 443]'),
  E("The repository 'https://enterprise.proxmox.com/debian/pve bookworm InRelease' is not signed."),
  N("Updating from such a repository can't be done securely, and is therefore disabled by default."),
  N('See apt-secure(8) manpage for repository creation and user configuration details.'),
  R('apt install bind9 bind9utils dnsutils'),
  'Reading package lists... Done',
  'Building dependency tree... Done',
  'Reading state information... Done',
  'The following additional packages will be installed:',
  '  bind9-dnsutils bind9-host bind9-libs bind9-utils dns-root-data',
  'Suggested packages:',
  '  bind-doc resolvconf ufw',
  'The following NEW packages will be installed:',
  '  bind9 bind9-utils bind9utils dns-root-data dnsutils',
  'The following packages will be upgraded:',
  '  bind9-dnsutils bind9-host bind9-libs',
  '3 upgraded, 5 newly installed, 0 to remove and 174 not upgraded.',
  'Need to get 1,852 kB of archives.',
  'After this operation, 1,667 kB of additional disk space will be used.',
  'Do you want to continue? [Y/n] y',
  'Fetched 1,852 kB in 1s (3,505 kB/s)',
], 'tty', 112);

/* ---------------- 03 / 05 / 32 status named */
const fmt = (ts, pid, lines) => lines.map(([k, a]) => esc(`${ts} sede named[${pid}]: `) + (k === 'f'
  ? esc(`DNS format error from ${a}#53 resolving ./NS for <unknown>: non-improving referral`)
  : k === 'F' ? esc(`FORMERR resolving './NS/IN': ${a}#53`)
    : k === 'n' ? esc(`network unreachable resolving './NS/IN': ${a}#53`)
      : 'resolver priming query complete: failure'));
const status = (since, ago, pid, tasks, mem, cpu) => [
  sp('g', '●') + ' named.service - BIND Domain Name Server',
  '     Loaded: loaded (/lib/systemd/system/named.service; ' + sp('g', 'enabled') + '; preset: ' + sp('g', 'enabled') + ')',
  '     Active: ' + sp('g', 'active (running)') + ` since ${since}; ${ago} ago`,
  '       Docs: man:named(8)',
  `   Main PID: ${pid} (named)`,
  '     Status: "running"',
  `      Tasks: ${tasks} (limit: 77110)`,
  `     Memory: ${mem}`,
  `        CPU: ${cpu}`,
  '     CGroup: /system.slice/named.service',
  `             └─${pid} /usr/sbin/named -f -u bind`,
  '',
];
shots['p6-03-status-inicial'] = win(ST, [
  R('systemctl status named'),
  ...status('Fri 2026-12-11 09:01:28 CET', '28s', 4545, 50, '32.0M', '100ms'),
  ...fmt('Dec 11 09:01:28', 4545, [['f', '192.203.230.10'], ['F', '192.203.230.10'], ['f', '192.36.148.17'], ['F', '192.36.148.17'],
    ['f', '199.7.83.42'], ['F', '199.7.83.42'], ['f', '192.112.36.4'], ['F', '192.112.36.4'], ['n', '2001:dc3::35'], ['e']]),
  R('') + CUR,
], 'tty', 100);

shots['p6-04-error-allow-tranfer'] = win(ST, [
  R('named-checkconf'),
  "/etc/bind/named.conf.options:7: unknown option '<span class=\"hl\">allow-tranfer</span>'",
  R('systemctl restart named'),
  sp('r', 'Job for named.service failed because the control process exited with error code.'),
  sp('r', 'See "systemctl status named.service" and "journalctl -xeu named.service" for details.'),
  R('systemctl status named.service'),
  sp('r', '×') + ' named.service - BIND Domain Name Server',
  '     Loaded: loaded (/lib/systemd/system/named.service; ' + sp('g', 'enabled') + '; preset: ' + sp('g', 'enabled') + ')',
  '     Active: ' + sp('r', 'failed') + ' (Result: exit-code) since Fri 2026-12-11 09:05:17 CET; 25s ago',
  '   Duration: 3min 47.856s',
  '       Docs: man:named(8)',
  '    Process: 5981 ExecStart=/usr/sbin/named -f $OPTIONS ' + sp('r', '(code=exited, status=1/FAILURE)'),
  '   Main PID: 5981 (code=exited, status=1/FAILURE)',
  '        CPU: 33ms',
  '',
  'Dec 11 09:05:17 sede systemd[1]: named.service: Scheduled restart job, restart counter is at 5.',
  'Dec 11 09:05:17 sede systemd[1]: Stopped named.service - BIND Domain Name Server.',
  'Dec 11 09:05:17 sede systemd[1]: ' + sp('o', 'named.service: Start request repeated too quickly.'),
  'Dec 11 09:05:17 sede systemd[1]: ' + sp('o', "named.service: Failed with result 'exit-code'."),
  'Dec 11 09:05:17 sede systemd[1]: ' + sp('r', 'Failed to start named.service - BIND Domain Name Server.'),
  R('') + CUR,
], 'tty', 96);

shots['p6-05-checkconf-correcte'] = win(ST, [
  R('named-checkconf'),
  R('systemctl reset-failed named'),
  R('systemctl restart named'),
  R('systemctl status named'),
  ...status('Fri 2026-12-11 09:07:34 CET', '9s', 6427, 34, '31.0M', '77ms'),
  ...fmt('Dec 11 09:07:34', 6427, [['F', '192.33.4.12'], ['f', '192.58.128.30'], ['F', '192.58.128.30'], ['f', '192.36.148.17'], ['F', '192.36.148.17'],
    ['f', '198.97.190.53'], ['F', '198.97.190.53'], ['f', '199.7.83.42'], ['F', '199.7.83.42'], ['e']]),
  R('') + CUR,
], 'tty', 100);

/* ---------------- nano */
const nanoTop = (file, w) => `<span class="top">  GNU nano 7.2${' '.repeat(w - 13 - file.length - 4)}${esc(file)}  </span>`;
const nano = (file, lines, w = 80, title = ST, cls = 'tty nano') => win(title, [nanoTop(file, w) + lines[0], ...lines.slice(1)], cls, w);
const NCUR = s => `<span class="ccur">${esc(s)}</span>`;
const LOCAL_HEAD = [
  '//',
  '// Do any local configuration here',
  '//',
  '',
  '// Consider adding the 1918 zones here, if they are not used in your',
  '// organization',
  '//include "/etc/bind/zones.rfc1918";',
];
shots['p6-06-named-conf-local'] = nano('/etc/bind/named.conf.local', [
  ...LOCAL_HEAD,
  'zone "valencia.pi.com" {',
  '    type master;',
  '    file "/etc/bind/db.valencia.pi.com";',
  '};',
]);
shots['p6-17-named-conf-local-transfer'] = nano('/etc/bind/named.conf.local', [
  ...LOCAL_HEAD,
  'zone "valencia.pi.com" {',
  '    type master;',
  '    file "/etc/bind/db.valencia.pi.com";',
  '<span class="hl">    allow-transfer { 192.168.1.100; };</span>',
  '<span class="hl">    also-notify { 192.168.1.100; };</span>',
  '<span class="hl">    notify yes;</span>',
  '};' + NCUR(' '),
]);
// serie: HTML ja preparat (pot portar ressaltat)
const zhead = serie => [
  '$TTL 3600',
  '@       IN      SOA ns1.valencia.pi.com. admin.valencia.pi.com. (',
  `                ${serie} ; serie`,
  '                3600       ; refresh',
  '                900        ; retry',
  '                604800     ; expire',
  '                300 )      ; TTL negatiu',
];
const zl = (n, t, v) => esc(pad(n, 8) + pad('IN', 8) + pad(t, 5) + v);
const hl = s => `<span class="hl">${s}</span>`;
shots['p6-07-zona-inicial'] = nano('/etc/bind/db.valencia.pi.com', [
  ...zhead('2026121101'),
  zl('@', 'NS', 'ns1.valencia.pi.com.'),
  zl('ns1', 'A', '10.1.10.2') + NCUR(' '),
]);
const zrest = (c1, mark) => [
  zl('dc', 'A', '10.1.10.10'),
  mark ? hl(zl('client1', 'A', c1)) : zl('client1', 'A', c1),
  zl('mail', 'A', '10.1.10.99'),
  esc(pad('@', 8) + pad('IN', 8) + 'MX 10 mail.valencia.pi.com.'),
  esc(pad('intranet', 8) + ' IN     ' + 'CNAME ns1.valencia.pi.com.'),
];
shots['p6-10-zona-registres'] = nano('/etc/bind/db.valencia.pi.com', [
  ...zhead(hl('2026121102')),
  zl('@', 'NS', 'ns1.valencia.pi.com.'),
  zl('ns1', 'A', '10.1.10.2'),
  ...zrest('10.1.10.250').map(hl),
]);
const zfull = (serie, c1, markC1) => nano('/etc/bind/db.valencia.pi.com', [
  ...zhead(hl(serie)),
  zl('@', 'NS', 'ns1.valencia.pi.com.'),
  zl('ns1', 'A', '10.1.10.2'),
  markC1 ? zl('@', 'NS', 'ns2.valencia.pi.com.') : hl(zl('@', 'NS', 'ns2.valencia.pi.com.')),
  markC1 ? zl('ns2', 'A', '192.168.1.100') : hl(zl('ns2', 'A', '192.168.1.100')),
  ...zrest(c1, markC1),
]);
shots['p6-18-zona-ns2'] = zfull('2026121103', '10.1.10.250', false);
shots['p6-23-zona-serie-04'] = zfull('2026121104', '10.1.10.251', true);

/* ---------------- checkzone */
const chk = (serie, extra) => win(ST, [
  R('named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com'),
  `zone valencia.pi.com/IN: loaded serial ${hl(serie)}`,
  sp('g', 'OK'),
  ...extra,
  R('') + CUR,
], 'tty', 76);
shots['p6-08-checkzone-inicial'] = chk('2026121101', [R('systemctl restart named')]);
shots['p6-24-checkzone-reload-04'] = chk('2026121104', [R('rndc reload valencia.pi.com'), 'zone reload queued']);
shots['p6-27-checkzone-reload-05'] = chk('2026121105', [R('rndc reload valencia.pi.com'), 'zone reload queued']);

/* ---------------- 09 / 11 dig al servidor */
shots['p6-09-dig-soa-localhost'] = win(ST, [
  ...dig({ prompt: R, ver: DEB, server: 'localhost', srvLabel: '127.0.0.1#53(localhost) (UDP)', q: 'valencia.pi.com', qtype: 'SOA', id: 57258,
    ans: [['valencia.pi.com.', 'SOA', SOA('2026121101')]], cookie: 'de43c4c584787a1e010000006b1bb20482af56fca72d405e', when: 'Fri Dec 11 09:19:16 CET 2026', size: 118 }),
  R('') + CUR,
], 'tty', 112);
shots['p6-11-reload-dig-intranet'] = win(ST, [
  R('named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com'),
  'zone valencia.pi.com/IN: loaded serial 2026121102',
  sp('g', 'OK'),
  R('rndc reload valencia.pi.com'),
  'zone reload queued',
  ...dig({ prompt: R, ver: DEB, server: 'localhost', srvLabel: '127.0.0.1#53(localhost) (UDP)', q: 'intranet.valencia.pi.com', id: 10278,
    ans: [['intranet.valencia.pi.com.', 'CNAME', 'ns1.valencia.pi.com.'], ['ns1.valencia.pi.com.', 'A', '10.1.10.2']],
    cookie: '71d04ea512dee4c9010000006b1bb43a886886b7f02dd259', when: 'Fri Dec 11 09:28:42 CET 2026', size: 115 }),
  R('') + CUR,
], 'tty', 96);

/* ---------------- 12 Windows */
const WP = 'C:\\Users\\Administrador&gt;';
const srvU = ['Servidor:  UnKnown', 'Address:  10.1.10.2', ''];
shots['p6-12-nslookup-windows'] = win('Administrador: Símbolo del sistema', [
  WP + 'nslookup ns1.valencia.pi.com 10.1.10.2', ...srvU,
  'Nombre:  ns1.valencia.pi.com', 'Address:  10.1.10.2', '',
  WP + 'nslookup client1.valencia.pi.com 10.1.10.2', ...srvU,
  'Nombre:  client1.valencia.pi.com', 'Address:  10.1.10.250', '',
  WP + 'nslookup -type=CNAME intranet.valencia.pi.com 10.1.10.2', ...srvU,
  'intranet.valencia.pi.com        canonical name = ns1.valencia.pi.com', '',
  WP + 'nslookup -type=MX valencia.pi.com 10.1.10.2', ...srvU,
  'valencia.pi.com MX preference = 10, mail exchanger = mail.valencia.pi.com',
  'mail.valencia.pi.com    internet address = 10.1.10.99', '',
  WP + '_',
], 'wt', 84);

/* ---------------- 13 / 14 client Linux */
const C = { prompt: P, ver: UBU, server: '10.1.10.2', srvLabel: '10.1.10.2#53(10.1.10.2) (UDP)' };
shots['p6-13-dig-client-a-cname'] = win(CT, [
  ...dig({ ...C, q: 'dc.valencia.pi.com', id: 8137, ans: [['dc.valencia.pi.com.', 'A', '10.1.10.10']],
    cookie: '65b914f0450f4572010000006b1bb54ec9d79d872f2e4b5f', when: 'Fri Dec 11 09:33:18 CET 2026', size: 91 }),
  ...dig({ ...C, q: 'intranet.valencia.pi.com', id: 20224,
    ans: [['intranet.valencia.pi.com.', 'CNAME', 'ns1.valencia.pi.com.'], ['ns1.valencia.pi.com.', 'A', '10.1.10.2']],
    cookie: 'f045758c8a73a381010000006b1bb56009a2b1d1417a4bc0', when: 'Fri Dec 11 09:33:36 CET 2026', size: 115 }),
  P('') + CUR,
], '', 90);
shots['p6-14-dig-client-mx'] = win(CT, [
  ...dig({ ...C, q: 'valencia.pi.com', qtype: 'MX', id: 28432, time: '1',
    ans: [['valencia.pi.com.', 'MX', '10 mail.valencia.pi.com.']], add: [['mail.valencia.pi.com.', 'A', '10.1.10.99']],
    cookie: 'f12fd24553b56927010000006b1bb5809d3ff9a1f2ebd849', when: 'Fri Dec 11 09:34:08 CET 2026', size: 109 }),
  P('') + CUR,
], '', 90);

/* ---------------- 15 / 16 AXFR */
shots['p6-15-axfr-denegat'] = win(CT, [
  P('dig @10.1.10.2 valencia.pi.com AXFR'),
  '',
  esc(`; <<>> DiG ${UBU} <<>> @10.1.10.2 valencia.pi.com AXFR`),
  '; (1 server found)',
  ';; global options: +cmd',
  hl('; Transfer failed.'),
  P('') + CUR,
], '', 80);
shots['p6-16-log-axfr-denied'] = win(ST, [
  R('journalctl -u named | grep -i "denied"'),
  'Dec 11 09:35:46 sede named[8302]: client @0x71389ba18898 10.1.10.250#36021 (valencia.pi.com): ' + hl("zone transfer 'valencia.pi.com/AXFR/IN' denied"),
  R('') + CUR,
], 'tty', 84);

/* ---------------- 19 / 20 / 21 Oviedo */
shots['p6-19-oviedo-named-conf-local'] = nano('/etc/bind/named.conf.local', [
  '// Do any local configuration here',
  '//',
  '',
  '// Consider adding the 1918 zones here, if they are not used in your',
  '// organization',
  '//include "/etc/bind/zones.rfc1918";',
  '',
  'zone "bilbao.pi.com" { type slave; masters {',
  '10.4.20.20; }; file "/var/cache/bind/db.bilbao.pi.com"; };',
  '//------------------------------------------------------------------',
  hl('zone "valencia.pi.com" {'),
  hl('        type slave;'),
  hl('        masters { 10.1.10.2; };'),
  hl('        file "/var/cache/bind/db.valencia.pi.com";'),
  hl('};'),
  '//------------------------------------------------------------------',
], 80, OT, 'nano');

shots['p6-20-checkzone-ping'] = win(ST, [
  R('named-checkconf'),
  R('named-checkzone valencia.pi.com /etc/bind/db.valencia.pi.com'),
  'zone valencia.pi.com/IN: loaded serial 2026121103',
  sp('g', 'OK'),
  R('systemctl restart named'),
  R('ping -c4 192.168.1.100'),
  'PING 192.168.1.100 (192.168.1.100) 56(84) bytes of data.',
  ...['0.452', '0.446', '0.431', '0.492'].map((t, i) => `64 bytes from 192.168.1.100: icmp_seq=${i + 1} ttl=62 time=${t} ms`),
  '',
  '--- 192.168.1.100 ping statistics ---',
  hl('4 packets transmitted, 4 received, 0% packet loss') + ', time 3077ms',
  'rtt min/avg/max/mdev = 0.431/0.455/0.492/0.022 ms',
  R('') + CUR,
], 'tty', 76);

const OV = (ts, pid, s) => esc(`dic 11 ${ts} srv-oviedo named[${pid}]: `) + s;
const xfer = (ts, serie) => [
  OV(ts, 3346, val("transfer of 'valencia.pi.com/IN' from 10.1.10.2#53: connected using 10.1.10.2#53")),
  OV(ts, 3346, val('zone valencia.pi.com/IN: ') + hl(`transferred serial ${serie}`)),
  OV(ts, 3346, val("transfer of 'valencia.pi.com/IN' from 10.1.10.2#53: Transfer status: success")),
  OV(ts, 3346, val("transfer of 'valencia.pi.com/IN' from 10.1.10.2#53: ") + hl('Transfer completed') + `: 1 messages, 11 records, 282 bytes, 0.001 secs (282000 bytes/sec) (serial ${serie})`),
  OV(ts, 3346, val(`zone valencia.pi.com/IN: sending notifies (serial ${serie})`)),
];
shots['p6-21a-oviedo-transferencia'] = win(OT, [
  O('named-checkconf'),
  O('systemctl restart named'),
  sp('r', '==== AUTHENTICATING FOR org.freedesktop.systemd1.manage-units ===='),
  "Authentication is required to restart 'named.service'.",
  'Authenticating as: oviedo',
  'Password: ',
  sp('r', '==== AUTHENTICATION COMPLETE ===='),
  O('nc -zv 10.1.10.2 53'),
  'Connection to 10.1.10.2 53 port [tcp/domain] ' + hl('succeeded!'),
  O('journalctl -u named | grep -i "valencia"'),
  OV('08:47:17', 2711, val("client @0x7d8ce40069f8 10.4.20.3#45244 (valencia.pi.com): query (cache) 'valencia.pi.com/SOA/IN' denied (allow-query-cache did not match)")),
  OV('08:47:17', 2711, val("client @0x7d8cf0006878 10.4.20.3#43662 (ns1.valencia.pi.com): query (cache) 'ns1.valencia.pi.com/A/IN' denied (allow-query-cache did not match)")),
  OV('08:58:32', 2711, val("client @0x7d8cec0113d8 10.1.10.2#43741: received notify for zone 'valencia.pi.com': not authoritative")),
  OV('09:00:02', 3346, val('zone valencia.pi.com/IN: Transfer started.')),
  ...xfer('09:00:02', '2026121103'),
  O('') + CUR,
], '', 104);
shots['p6-21b-oviedo-dig-soa'] = win(OT, [
  ...dig({ prompt: O, ver: UBU, server: 'localhost', srvLabel: '127.0.0.1#53(localhost) (UDP)', q: 'valencia.pi.com', qtype: 'SOA', id: 7833,
    flags: 'qr aa rd ra', warn: false, ans: [['valencia.pi.com.', 'SOA', SOA('2026121103')]],
    cookie: 'acae27dd0dc871dc010000006b1bbbfe859e20b9f2e43c68', when: 'Fri Dec 11 09:01:50 UTC 2026', size: 118 }),
  O('') + CUR,
], '', 112);

/* ---------------- 22 / 25 / 26 / 28 propagació */
shots['p6-22-soa-abans'] = win(CT, [
  ...dig({ ...C, q: 'valencia.pi.com', qtype: 'SOA', id: 28773, ans: [['valencia.pi.com.', 'SOA', SOA('2026121103')]],
    cookie: '535dee1330bb3130010000006b1bbc45d4ebf74c094c7afa', when: 'Fri Dec 11 10:03:01 CET 2026', size: 118 }),
  ...dig({ ...C, server: '192.168.1.100', srvLabel: '192.168.1.100#53(192.168.1.100) (UDP)', q: 'valencia.pi.com', qtype: 'SOA', id: 217,
    ans: [['valencia.pi.com.', 'SOA', SOA('2026121103')]],
    cookie: 'b788a86240e389d4010000006b1bbc65b2b4788d2ca5bc2c', when: 'Fri Dec 11 10:03:33 CET 2026', size: 118 }),
  P('') + CUR,
], '', 112);
shots['p6-25-oviedo-log-04'] = win(OT, [
  O('sudo journalctl -u named | grep -i "valencia" | tail -5'),
  '[sudo] password for oviedo: ',
  ...xfer('09:06:20', '2026121104'),
  O('') + CUR,
], '', 104);
shots['p6-26-soa-despres'] = win(CT, [
  P('dig @10.1.10.2 valencia.pi.com SOA +short'),
  SOA(hl('2026121104')),
  P('dig @192.168.1.100 valencia.pi.com SOA +short'),
  SOA(hl('2026121104')),
  P('dig @10.1.10.2 client1.valencia.pi.com +short'),
  hl('10.1.10.251'),
  P('dig @192.168.1.100 client1.valencia.pi.com +short'),
  hl('10.1.10.251'),
  P('') + CUR,
], '', 76);
shots['p6-28-oviedo-client1-restaurat'] = win(CT, [
  P('dig @192.168.1.100 client1.valencia.pi.com +short'),
  hl('10.1.10.250'),
  P('') + CUR,
], '', 76);

/* ---------------- 29 / 30 / 31 primari parat */
shots['p6-29-stop-named'] = win(ST, [R('systemctl stop named'), R('') + CUR], 'tty', 40);
shots['p6-30-primari-parat'] = win(CT, [
  P('dig @10.1.10.2 intranet.valencia.pi.com'),
  ...[1, 2, 3].map(() => sp('r', ';; communications error to 10.1.10.2#53: connection refused')),
  '',
  esc(`; <<>> DiG ${UBU} <<>> @10.1.10.2 intranet.valencia.pi.com`),
  '; (1 server found)',
  ';; global options: +cmd',
  hl(';; no servers could be reached'),
  ...dig({ ...C, server: '192.168.1.100', srvLabel: '192.168.1.100#53(192.168.1.100) (UDP)', q: 'intranet.valencia.pi.com', id: 29050,
    ans: [['intranet.valencia.pi.com.', 'CNAME', 'ns1.valencia.pi.com.'], ['ns1.valencia.pi.com.', 'A', '10.1.10.2']],
    cookie: '255cb4d3cdd611bf010000006b1bbf78c88f1f376e51ac03', when: 'Fri Dec 11 10:16:40 CET 2026', size: 115 }),
  P('') + CUR,
], '', 90);
shots['p6-31-primari-reiniciat'] = win(ST, [
  R('systemctl start named'),
  R('systemctl status named'),
  ...status('Fri 2026-12-11 10:17:08 CET', '14s', 19120, 34, '30.9M', '74ms'),
  ...fmt('Dec 11 10:17:09', 19120, [['f', '192.33.4.12'], ['F', '192.33.4.12'], ['f', '192.5.5.241'], ['F', '192.5.5.241'],
    ['f', '202.12.27.33'], ['F', '202.12.27.33'], ['f', '192.58.128.30'], ['F', '192.58.128.30'], ['n', '2001:7fe::53'], ['e']]),
  R('dig @10.1.10.2 valencia.pi.com SOA +short'),
  SOA(hl('2026121105')),
  R('') + CUR,
], 'tty', 100);

/* ---------------- 32 / 33 / 34 quatre zones */
shots['p6-32-quatre-zones'] = win(CT, [
  P('for z in valencia madrid sevilla bilbao; do echo "== $z"; dig @192.168.1.100 $z.pi.com SOA +short; dig @192.168.1.100 ns1.$z.pi.com +short; done'),
  '== valencia',
  'ns1.valencia.pi.com. admin.valencia.pi.com. 2026121105 3600 900 604800 300',
  '10.1.10.2',
  '== madrid',
  'ns1.madrid.pi.com. admin.madrid.pi.com. 2026121102 300 120 604800 3600',
  '10.2.10.10',
  '== sevilla',
  '== bilbao',
  'ns1.bilbao.pi.com. admin.bilbao.pi.com. 2026121102 3600 600 604800 300',
  '10.4.20.20',
  P('') + CUR,
], '', 84);
shots['p6-33-serie-primari-bilbao'] = win(CT, [
  P('dig @10.4.20.20 bilbao.pi.com SOA +short'),
  'ns1.bilbao.pi.com. admin.bilbao.pi.com. 2026121102 3600 600 604800 300',
  P('') + CUR,
], '', 76);
shots['p6-34-primari-madrid-timeout'] = win(CT, [
  P('dig @10.2.10.10 madrid.pi.com SOA +short'),
  ...[1, 2, 3].map(() => sp('r', ';; communications error to 10.2.10.10#53: timed out')),
  '',
  esc(`; <<>> DiG ${UBU} <<>> @10.2.10.10 madrid.pi.com SOA +short`),
  '; (1 server found)',
  ';; global options: +cmd',
  hl(';; no servers could be reached'),
  P('') + CUR,
], '', 86);

(async () => {
  const only = process.argv[3];
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1500, height: 1400 } });
  for (const name of Object.keys(shots).sort()) {
    if (only && !name.includes(only)) continue;
    await page.setContent(shots[name], { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await (await page.$('.win')).screenshot({ path: path.join(OUT, `${name}.png`) });
    console.log('ok', name);
  }
  await browser.close();
})();
