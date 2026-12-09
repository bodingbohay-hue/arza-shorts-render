// STAGE: "Uang Menempel di Tangan Arza" (44 dtk, 9 beat, audiens umum).
// Naskah stok bagian 1 revisi anti-template 2026-12-10: komedi fisik
// eskalasi, Arza (kuning) + Amira (ungu) saja, TANPA Goldman.
// Set interior grocery counter kit: counter x -3,2..-1,6 z 1,25..1,95
// top y1,05 + register, rak dinding kiri, pendant hangat. Anak-anak
// (skala 0,64, tinggi ~0,88) berdiri di sisi pelanggan timur-selatan
// counter; kamera diagonal az 30..50 dari dalam toko (FS akan menembus
// dinding depan, jadi MS CLOSE). Nampan kembalian + struk di ledge
// rendah ujung timur counter (y0,62, terjangkau anak; counter top
// 1,05 di atas kepala mereka).
// Uang: dua lembar besar polos hijau (0,36x0,22, terbaca thumbnail,
// kontras kuning Arza + ungu Amira + counter cokelat). Posisi semua
// prop dari propState (sumber tunggal): menempel mengikuti permukaan
// (jari -> lengan baju -> dahi -> telapak), tidak teleport; batas
// beat posisi karakter+prop kontinu (diaudit kode).
// Reaksi distagger 3-8 frame; aksi kunci di kata timeline estimasi.
import {SHOT_START} from './timeline';
import type {PersonP} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
import {seq} from '../../engine/chars/rig';
import {shotAt} from '../../engine/core/clock';

export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};
type XZ = [number, number];
export type V3 = [number, number, number];

const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (t: number) => { t = cl(t); return t * t * (3 - 2 * t); };
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const lerpXZ = (a: XZ, b: XZ, t: number): XZ => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const moveTo = (lf: number, a: XZ, b: XZ, lf0: number, lf1: number): XZ => {
  if (lf <= lf0) return a;
  if (lf >= lf1) return b;
  return lerpXZ(a, b, sm((lf - lf0) / (lf1 - lf0)));
};
const path = (lf: number, pts: [number, number, number][]): XZ => {
  if (lf <= pts[0][0]) return [pts[0][1], pts[0][2]];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [f0, x0, z0] = pts[i], [f1, x1, z1] = pts[i + 1];
    if (lf <= f1) return lerpXZ([x0, z0], [x1, z1], sm((lf - f0) / Math.max(1, f1 - f0)));
  }
  const last = pts[pts.length - 1];
  return [last[1], last[2]];
};

// basis layar kamera utara az~175deg: right + out (ke kamera)
const RGT: XZ = [-0.978, -0.208], OUT: XZ = [0.208, -0.978]; // az~168-180deg, kamera utara interior
/** titik di depan karakter: r = geser kanan layar (m), y tinggi, o = keluar ke kamera */
const front = (p: XZ, r: number, y: number, o: number): V3 =>
  [p[0] + r * RGT[0] + o * OUT[0], y, p[1] + r * RGT[1] + o * OUT[1]];

export const TRAY: V3 = [0.78, 0.70, 1.64];        // nampan di ledge meja kasir belakang subjek
export const LEDGE_STRUK: V3 = [0.42, 0.66, 1.64]; // struk rapi di ledge

// ---------- posisi karakter (kontinuitas batas beat) ----------
function arzaPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'hitung': return moveTo(lf, [-0.35, 1.10], [-0.05, 0.50], 5, 42); // minggir beri jalan Amira
    case 'payoff': case 'cta': return [-0.05, 0.50];
    default: return [-0.35, 1.10];
  }
}
function amiraPos(shot: string, lf: number): XZ {
  switch (shot) {
    case 'menempel': return moveTo(lf, [0.38, 0.90], [0.30, 0.96], 28, 78);
    case 'kibas': return moveTo(lf, [0.30, 0.96], [0.16, 1.02], 38, 98);
    case 'tarik': return moveTo(lf, [0.16, 1.02], [0.06, 1.06], 4, 48);
    case 'tiup': return [0.06, 1.06];
    case 'struk': return moveTo(lf, [0.06, 1.06], [0.00, 1.08], 6, 44);
    case 'lepas': return [0.00, 1.08];
    case 'hitung': return path(lf, [[0, 0.00, 1.08], [26, 0.00, 1.08], [72, 0.55, 1.22], [115, 0.78, 1.34], [180, 0.78, 1.34]]);
    case 'payoff': return path(lf, [[0, 0.78, 1.34], [34, 0.60, 1.02], [76, 0.35, 0.75], [90, 0.35, 0.75]]);
    case 'cta': return [0.35, 0.75];
    default: return [0.38, 0.90];
  }
}

// ---------- keadaan prop (sumber tunggal stage + set) ----------
export type BillState = {p: V3; rz: number; rx: number; sc: number};
export type PropState = {
  billA: BillState;   // lembar kembalian Arza (yang menempel ke mana-mana)
  billB: BillState;   // lembar kelebihan (menempel jadi satu, lalu ke nampan)
  struk: BillState;   // struk kaku besar
  coin: V3; coinSc: number;
};
const mix3 = (a: V3, b: V3, t: number, arc = 0): V3 =>
  [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + Math.sin(cl(t) * Math.PI) * arc, lerp(a[2], b[2], t)];
const mixBill = (a: BillState, b: BillState, t: number, arc = 0): BillState => ({
  p: mix3(a.p, b.p, t, arc), rz: lerp(a.rz, b.rz, t), rx: lerp(a.rx, b.rx, t), sc: lerp(a.sc, b.sc, t),
});
const B = (p: V3, rz = 0, rx = 0, sc = 1): BillState => ({p, rz, rx, sc});

export function propState(f: number): PropState {
  const shot = shotAt(f).name, lf = f - SHOT_START[shot];
  const A = arzaPos(shot, lf), M = amiraPos(shot, lf);
  // jangkar permukaan Arza
  const palm = front(A, 0.17, 0.38, 0.17);        // telapak kanan terangkat (pose palm)
  const palmFlat = front(A, 0.14, 0.32, 0.18);    // uang rebah di telapak awal hook
  const sleeve = front(A, 0.12, 0.50, 0.15);      // lengan baju kanan
  const forehead = front(A, 0.0, 0.90, 0.17);     // dahi, di atas mata, bawah topi
  const carryHands = front(A, 0.0, 0.42, 0.19);   // dua tangan menangkap (pose carry)
  const pocket = front(A, 0.04, 0.26, 0.13);
  const mHand = front(M, -0.16, 0.52, 0.18);      // tangan Amira meraih ke Arza
  const mCarry = front(M, 0.0, 0.44, 0.19);

  let billA: BillState, billB: BillState, struk: BillState, coin: V3, coinSc = 1;
  const coinPalm = front(A, 0.05, 0.33, 0.20);

  switch (shot) {
    case 'menempel': {
      // lembar terangkat sendiri dari telapak, menempel di jari (~lf40 kata "menempel")
      billA = mixBill(B(palmFlat, -0.06, -0.95), B(palm, -0.20, -0.12), sm((lf - 14) / 42), 0.02);
      billB = mixBill(B(front(A, 0.10, 0.31, 0.16), 0.10, -0.95), B(front(A, 0.13, 0.36, 0.155), 0.14, -0.20), sm((lf - 14) / 42), 0.015);
      struk = B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78);
      coin = coinPalm;
      break;
    }
    case 'kibas': {
      // dikibaskan: uang bergetar di jari lalu pindah ke lengan baju (~lf90 kata "pindah")
      const shake = lf < 68 ? Math.sin(lf * 0.85) * 0.035 * sm(lf / 10) : 0;
      const stuck = B(front(A, 0.17 + shake, 0.38 + Math.abs(shake) * 0.7, 0.17), -0.20 + shake * 3, -0.12);
      billA = mixBill(stuck, B(sleeve, 0.48, -0.10), sm((lf - 68) / 38), 0.05);
      const stuckB = B(front(A, 0.13 + shake, 0.36 + Math.abs(shake) * 0.7, 0.155), 0.14 + shake * 3, -0.20);
      billB = mixBill(stuckB, B(front(A, 0.09, 0.48, 0.135), 0.72, -0.18), sm((lf - 68) / 38), 0.045);
      struk = B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78);
      coin = coinPalm;
      break;
    }
    case 'tarik': {
      // Amira menarik tepi; lembar kedua terungkap (~lf101 "dua lembar")
      const pull = sm((lf - 48) / 62);
      billA = B(front(A, 0.12 + pull * 0.04, 0.50 + pull * 0.02, 0.15), 0.48 - pull * 0.15, -0.10);
      billB = mixBill(B(front(A, 0.09, 0.48, 0.135), 0.72, -0.18),
        B(front(A, 0.25, 0.56, 0.17), 0.95, -0.05), sm((lf - 62) / 62), 0.03);
      struk = B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78);
      coin = coinPalm;
      break;
    }
    case 'tiup': {
      // ditiup: terbang sebentar lalu menempel di dahi (~lf120-157)
      const t = sm((lf - 66) / 74);
      billA = mixBill(B(front(A, 0.16, 0.52, 0.15), 0.33, -0.10), B(forehead, -0.14, -0.08), t, 0.10);
      billB = mixBill(B(front(A, 0.25, 0.56, 0.17), 0.95, -0.05),
        B(front(A, 0.045, 0.89, 0.155), 0.22, -0.16), t, 0.11);
      struk = B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78);
      coin = coinPalm;
      break;
    }
    case 'struk': {
      // Amira ambil struk dari ledge, selipkan tepinya, pisahkan lembar B
      billA = B(forehead, -0.14, -0.08);
      billB = mixBill(B(front(A, 0.045, 0.89, 0.155), 0.22, -0.16),
        B(front(M, -0.02, 0.50, 0.18), 0.40, -0.10), sm((lf - 112) / 60), 0.02);
      const tip = front(A, -0.04, 0.82, 0.21);
      const wig = lf > 92 ? Math.sin((lf - 92) * 0.35) * 0.012 : 0;
      struk = mixBill(B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78),
        B([tip[0] + wig, tip[1], tip[2]], -0.55, -0.10, 0.68), sm((lf - 44) / 48), 0.02);
      coin = coinPalm;
      break;
    }
    case 'lepas': {
      // lembar A lepas dari dahi, melayang turun, ditangkap dua tangan (~lf120)
      const sway = Math.sin(lf * 0.22) * 0.03 * (1 - sm((lf - 100) / 30));
      billA = mixBill(B(forehead, -0.14, -0.08),
        B([carryHands[0] + sway, carryHands[1], carryHands[2]], 0.06, -0.35), sm((lf - 18) / 102), 0.06);
      billB = B(front(M, -0.02, 0.50, 0.18), 0.40, -0.10);
      const tipEnd = front(A, -0.04, 0.82, 0.21); tipEnd[0] += Math.sin(88 * 0.35) * 0.012; // sama persis akhir beat struk (wiggle)
      struk = mixBill(B(tipEnd, -0.55, -0.10, 0.68), B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78), sm((lf - 26) / 64), 0.06);
      coin = mix3(coinPalm, front(A, -0.06, 0.40, 0.20), sm((lf - 18) / 102), 0.02);
      break;
    }
    case 'hitung': {
      // A pegang kembalian pas di telapak; Amira bawa kelebihan ke nampan
      billA = mixBill(B(carryHands, 0.06, -0.35), B(palm, -0.12, -0.15), sm((lf - 12) / 60), 0.02);
      billB = lf < 118
        ? mixBill(B(front(M, -0.02, 0.50, 0.18), 0.40, -0.10), B(mCarry, 0.18, -0.25), sm(lf / 30), 0.02)
        : mixBill(B(mCarry, 0.18, -0.25), B([TRAY[0], TRAY[1] + 0.015, TRAY[2]], 0.12, -1.30), sm((lf - 118) / 34), 0.05);
      struk = lf < 122
        ? B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78)
        : mixBill(B(front(M, 0.15, 0.42, 0.16), -0.30, -0.15, 0.78), B(LEDGE_STRUK, 0.15, -1.25), sm((lf - 122) / 32), 0.04);
      coin = mix3(front(A, -0.06, 0.40, 0.20), coinPalm, sm((lf - 12) / 60), 0.01);
      break;
    }
    case 'payoff': {
      billA = B(palm, -0.12, -0.15);
      billB = B([TRAY[0], TRAY[1] + 0.015, TRAY[2]], 0.12, -1.30);
      struk = B(LEDGE_STRUK, 0.15, -1.25);
      coin = coinPalm;
      break;
    }
    default: { // cta: kembalian masuk saku, telapak bersih (loop vs hook)
      const t = sm((lf - 4) / 30);
      billA = mixBill(B(palm, -0.12, -0.15), B(pocket, 0.2, -0.4, 0.25), t, 0.01);
      billB = B([TRAY[0], TRAY[1] + 0.015, TRAY[2]], 0.12, -1.30);
      struk = B(LEDGE_STRUK, 0.15, -1.25);
      coin = mix3(coinPalm, pocket, t, 0.01);
      coinSc = 1 - 0.75 * t;
    }
  }
  return {billA, billB, struk, coin, coinSc};
}

export function stage(f: number): Stage {
  const st = shotAt(f), lf = f - SHOT_START[st.name];
  const P: PersonP[] = [];
  const put = (who: PersonP['who'], p: XZ, extra: Partial<PersonP>) =>
    P.push({p: [p[0], 0, p[1]], who, ...extra});
  const A = arzaPos(st.name, lf), M = amiraPos(st.name, lf);
  const ps = propState(f);
  const billGaze = ps.billA.p;
  const faceGaze: V3 = front(A, 0, 0.72, 0.1);

  switch (st.name) {
    case 'menempel':
      put('arza', A, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'palm', 'happy'], [34, 'palm', 'surprised'], [62, 'palm', 'worried']])});
      put('amira', M, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [28, 'walk', 'surprised'], [78, 'guard', 'worried']])});
      break;
    case 'kibas':
      put('arza', A, {pace: 1.6, gaze: billGaze,
        ...seq(lf, [[0, 'palm', 'worried'], [8, 'talk', 'worried'], [68, 'present', 'surprised'], [112, 'present', 'worried']])});
      put('amira', M, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [38, 'walk', 'worried'], [98, 'guard', 'surprised']])});
      break;
    case 'tarik':
      put('arza', A, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'present', 'worried'], [96, 'present', 'surprised']])});
      put('amira', M, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'walk', 'worried'], [48, 'pull', 'worried'], [104, 'pull', 'surprised'], [142, 'guard', 'surprised']])});
      break;
    case 'tiup':
      put('arza', A, {pace: 1.5, gaze: lf < 80 ? billGaze : faceGaze,
        ...seq(lf, [[0, 'present', 'worried'], [52, 'present', 'surprised'], [140, 'guard', 'surprised']])});
      put('amira', M, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [86, 'talk', 'happy'], [150, 'idle', 'happy']])});
      break;
    case 'struk':
      put('arza', A, {pace: 1.3, gaze: faceGaze,
        ...seq(lf, [[0, 'guard', 'worried'], [120, 'guard', 'surprised']])});
      put('amira', M, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'idle', 'happy'], [6, 'walk', 'happy'], [44, 'point', 'worried'], [96, 'point', 'surprised'], [162, 'present', 'happy']])});
      break;
    case 'lepas':
      put('arza', A, {pace: 1.5, gaze: billGaze,
        ...seq(lf, [[0, 'guard', 'surprised'], [30, 'carry', 'surprised'], [122, 'carry', 'happy']])});
      put('amira', M, {pace: 1.4, gaze: billGaze,
        ...seq(lf, [[0, 'present', 'happy'], [36, 'present', 'surprised'], [128, 'idle', 'happy']])});
      break;
    case 'hitung':
      put('arza', A, {pace: 1.4, gaze: lf < 80 ? billGaze : TRAY,
        ...seq(lf, [[0, 'carry', 'happy'], [12, 'walk', 'happy'], [72, 'palm', 'proud']])});
      put('amira', M, {pace: 1.5, gaze: lf < 115 ? ps.billB.p : TRAY,
        ...seq(lf, [[0, 'idle', 'happy'], [26, 'carryWalk', 'happy'], [115, 'present', 'happy'], [156, 'idle', 'proud']])});
      break;
    case 'payoff':
      put('arza', A, {pace: 1.3, gaze: lf < 45 ? billGaze : 'cam',
        ...seq(lf, [[0, 'palm', 'proud'], [52, 'palm', 'happy']])});
      put('amira', M, {pace: 1.4, gaze: lf < 70 ? billGaze : 'cam',
        ...seq(lf, [[0, 'idle', 'proud'], [4, 'walk', 'happy'], [80, 'idle', 'happy']])});
      break;
    default: // cta
      put('arza', A, {gaze: 'cam', ...seq(lf, [[0, 'palm', 'happy'], [38, 'wave', 'happy'], [80, 'idle', 'happy']])});
      put('amira', M, {gaze: 'cam', ...seq(lf, [[0, 'idle', 'happy'], [50, 'wave', 'happy'], [84, 'idle', 'happy']])});
  }
  return {
    people: P,
    carts: [], extra: [], cars: [], meters: [],
    things: {}, clock: 10.5 + f / 30 / 240, nStoryCars: 0,
  };
}
