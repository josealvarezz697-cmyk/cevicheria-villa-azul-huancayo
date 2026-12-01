/* Generador de boleta PDF sin dependencias (ticket 80 mm, tipografía Courier).
   Si d.prueba es true: franja roja superior + marca de agua diagonal "PRUEBA". */
(function (g) {
  const esc = s => String(s).replace(/[\u0100-\uffff]/g, '?').replace(/([\\()])/g, '\\$1');
  function wrap(t, n) {
    const out = []; let l = '';
    t.split(' ').forEach(w => { if ((l + ' ' + w).trim().length > n) { out.push(l); l = w; } else l = (l + ' ' + w).trim(); });
    out.push(l); return out;
  }
  const NAVY = '0.043 0.145 0.27 rg', GOLD = '0.773 0.627 0.349 rg', GOLDD = '0.58 0.43 0.16 rg', ICE = '0.89 0.95 0.98 rg',
        CYAN = '0.62 0.86 0.95 rg', RED = '0.886 0.227 0.18 rg', WHITE = '1 g', BLACK = '0 g', GREY = '0.4 g';
  function build(d) {
    const W = 226, M = 14, LH = 11, off = d.prueba ? 18 : 0;
    const rows = d.items.map(it => wrap(it.quantity + ' x ' + it.name, 26));
    const nr = rows.reduce((a, r) => a + r.length, 0);
    const H = off + 371 + nr * LH, Y = y => (H - y).toFixed(2);
    const ops = [];
    const T = (x, y, s, str, b, al, col) => {
      const w = str.length * s * 0.6;
      const xx = al === 'c' ? (W - w) / 2 : al === 'r' ? W - M - w : x;
      ops.push(`${col || BLACK} BT /${b ? 'F2' : 'F1'} ${s} Tf ${xx.toFixed(2)} ${Y(y)} Td (${esc(str)}) Tj ET`);
    };
    const R = (x, top, w, h, col) => ops.push(`${col} ${x} ${Y(top + h)} ${w} ${h} re f`);
    const dash = y => ops.push(`0.6 g 0.5 w [2 2] 0 d ${M} ${Y(y)} m ${W - M} ${Y(y)} l S [] 0 d`);
    const circ = (cx, cy, r, op) => { const k = .5523 * r, X = cx, Z = H - cy;
      return `${X + r} ${Z} m ${X + r} ${Z + k} ${X + k} ${Z + r} ${X} ${Z + r} c ${X - k} ${Z + r} ${X - r} ${Z + k} ${X - r} ${Z} c ${X - r} ${Z - k} ${X - k} ${Z - r} ${X} ${Z - r} c ${X + k} ${Z - r} ${X + r} ${Z - k} ${X + r} ${Z} c h ${op}`; };
    const hasImg = !!g.LOGO_B64;

    if (d.prueba) { R(0, 0, W, off, RED); T(0, 12, 8, 'BOLETA DE PRUEBA · SIN VALOR DE VENTA', 1, 'c', WHITE); }
    R(0, off, W, 158, NAVY); R(0, off + 158, W, 4, GOLD);
    ops.push(`1 g ${circ(W / 2, off + 62, 50, 'f')}`);
    if (hasImg) ops.push(`q ${circ(W / 2, off + 62, 46, 'W n')} 92 0 0 92 ${W / 2 - 46} ${Y(off + 108)} cm /Im1 Do Q`);
    T(0, off + 134, 12, 'CEVICHERÍA VILLA AZUL', 1, 'c', WHITE);
    T(0, off + 146, 7, 'RUC 10403210698 · Huancayo, Perú', 0, 'c', CYAN);
    T(0, off + 156, 7, 'Tel. 932080615', 0, 'c', CYAN);

    T(0, off + 184, 11, 'BOLETA DE VENTA', 1, 'c', NAVY);
    T(0, off + 199, 10, 'N° ' + d.nro, 1, 'c', GOLDD);
    T(M, off + 218, 8, 'Fecha  : ' + d.fecha);
    T(M, off + 230, 8, 'Cliente: ' + String(d.cliente).slice(0, 30));
    T(M, off + 242, 8, 'Tipo   : ' + (d.prueba ? 'PRUEBA (sin valor)' : 'Consumo'));

    R(M - 4, off + 252, W - 2 * M + 8, 15, ICE);
    T(M, off + 262, 7, 'CANT / DESCRIPCIÓN', 1, 'l', NAVY); T(0, off + 262, 7, 'IMPORTE', 1, 'r', NAVY);
    let y = off + 281;
    d.items.forEach((it, i) => {
      if (i % 2) R(M - 4, y - 9, W - 2 * M + 8, rows[i].length * LH, '0.96 0.98 0.99 rg');
      rows[i].forEach((ln, k) => {
        T(M, y, 8, (k ? '    ' : '') + ln);
        if (k === 0) T(0, y, 8, 'S/ ' + (it.price * it.quantity).toFixed(2), 0, 'r');
        y += LH;
      });
    });
    R(M - 4, y + 2, W - 2 * M + 8, 30, NAVY);
    T(M, y + 22, 12, 'TOTAL', 1, 'l', WHITE); T(0, y + 22, 13, 'S/ ' + d.total.toFixed(2), 1, 'r', GOLD);
    dash(y + 44);
    T(0, y + 58, 9, '¡Gracias por tu preferencia!', 1, 'c', NAVY);
    T(0, y + 69, 7, 'Conserva este comprobante · Villa Azul', 0, 'c', GREY);
    T(0, y + 79, 7, 'Comprobante de consumo generado desde la web', 0, 'c', GREY);
    ops.push(`${GOLD} ${M} ${Y(H - 8)} ${W - 2 * M} 2 re f`);

    if (d.prueba) { // marca de agua diagonal translúcida
      const a = 52 * Math.PI / 180, c = Math.cos(a), s = Math.sin(a), sz = 58, w = 6 * sz * .6, cx = W / 2, cy = H / 2;
      ops.push(`q /GS1 gs ${RED} BT /F2 ${sz} Tf ${c.toFixed(3)} ${s.toFixed(3)} ${(-s).toFixed(3)} ${c.toFixed(3)} ${(cx - w / 2 * c + s * sz * .3).toFixed(2)} ${(H - cy - w / 2 * s - c * sz * .3).toFixed(2)} Tm (PRUEBA) Tj ET Q`);
    }
    const content = ops.join('\n'), img = hasImg ? atob(g.LOGO_B64) : '', o = [];
    o[1] = '<< /Type /Catalog /Pages 2 0 R >>';
    o[2] = '<< /Type /Pages /Kids [3 0 R] /Count 1 >>';
    o[3] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> /ExtGState << /GS1 << /ca 0.16 >> >>${hasImg ? ' /XObject << /Im1 6 0 R >>' : ''} >> /Contents 7 0 R >>`;
    o[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>';
    o[5] = '<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>';
    o[6] = hasImg ? `<< /Type /XObject /Subtype /Image /Width ${g.LOGO_W} /Height ${g.LOGO_H} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n${img}\nendstream` : '<< >>';
    o[7] = `<< /Length ${content.length} >>\nstream\n${content}\nendstream`;
    let out = '%PDF-1.4\n'; const off2 = [];
    for (let i = 1; i <= 7; i++) { off2[i] = out.length; out += `${i} 0 obj\n${o[i]}\nendobj\n`; }
    const x = out.length;
    out += 'xref\n0 8\n0000000000 65535 f \n' + off2.slice(1).map(p => String(p).padStart(10, '0') + ' 00000 n \n').join('') +
      `trailer\n<< /Size 8 /Root 1 0 R >>\nstartxref\n${x}\n%%EOF`;
    const u = new Uint8Array(out.length);
    for (let i = 0; i < out.length; i++) u[i] = out.charCodeAt(i) & 255;
    return u;
  }
  g.buildBoleta = build;
})(typeof window !== 'undefined' ? window : globalThis);
