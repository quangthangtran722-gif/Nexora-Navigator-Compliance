// Nạp lát TNDN (28 đơn vị, research/lat-tndn/vbhn-113.json) lên project MIS + X1 trích xuất + phân luồng phan-luong-v1.
// Ranh giới (CLAUDE.md §7): văn bản ở `draft`, entity và cạnh LLM ở `cho_duyet` (DB ép); không gọi approve_*, không bật `active`.
// - Mỗi Điều một chunk = dòng "Điều N. …" + NGUYÊN VĂN các đơn vị trong lát (câu dẫn của khoản + điểm được chọn), không cả Điều.
// - X1 gọi đúng lib/pipeline/extractEntities.ts (extract-v4, grounding, pipeline_runs) bằng khóa service của MIS → nguoi_chay_id null.
// - Giãn nhịp Groq 8K token/phút; chunk lỗi quota chạy lại tối đa 3 lần. Chạy lại script: bỏ qua chunk đã trích, entity đã có luồng.
// Dùng:
//   node scripts/mis/nap-lat-tndn.mjs          # chạy thử: in chunk, không mạng, không ghi
//   node --experimental-transform-types scripts/mis/nap-lat-tndn.mjs --ghi   # ghi MIS + gọi Groq (lib/api/http.ts cần cờ này)
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import { docLuat } from "./doc-luat.mjs";

const TEP = "research/van-ban/vbhn-113-tndn.txt";
const LAT = "research/lat-tndn/vbhn-113.json";
const GHI = process.argv.includes("--ghi");
const VAN_BAN = {
  ten_van_ban: "Luật Thuế thu nhập doanh nghiệp (hợp nhất)",
  so_hieu: "113/VBHN-VPQH",
  loai_van_ban: "luat",
  co_quan_ban_hanh: "Quốc hội",
  ngay_ban_hanh: "2026-05-20", // ngày xác thực văn bản hợp nhất
  // Điều 19 k1. Phần mở đầu bản Công báo ghi "01 tháng 10 năm 2026" — mâu thuẫn với chính Điều 19 k1; theo điều luật.
  ngay_hieu_luc: "2025-10-01",
  domains: ["thue"],
};
const SO_DON_VI = 28;

// ---- chunk
const { lat } = JSON.parse(readFileSync(LAT, "utf8"));
if (lat.length !== SO_DON_VI) throw new Error(`lát phải có ${SO_DON_VI} đơn vị (thấy ${lat.length})`);
const trong = new Set(lat.map((u) => u.ma));
let daDung = 0;
const chunks = docLuat(TEP).flatMap((d) => {
  const khoan = d.khoan.flatMap((k) => {
    if (!k.diem.length) return trong.has(`Đ${d.so} k${k.so}`) ? (daDung++, [{ so: k.so, dong: k.dong }]) : [];
    const diem = k.diem.filter((p) => trong.has(`Đ${d.so} k${k.so} ${p.so}`));
    daDung += diem.length;
    const ten = diem.length === k.diem.length ? k.so : `${k.so} ${diem.map((p) => p.so).join(", ")}`;
    return diem.length ? [{ so: ten, dong: [...k.dong, ...diem.flatMap((p) => p.dong)] }] : [];
  });
  return khoan.length
    ? [{ so: d.so, tieu_de: d.ten, dieu_khoan_range: `Điều ${d.so} (khoản ${khoan.map((k) => k.so).join("; ")})`, noi_dung: [d.dong, ...khoan.flatMap((k) => k.dong)].join("\n") }]
    : [];
});
if (daDung !== SO_DON_VI) throw new Error(`ghép chunk dùng ${daDung} / ${SO_DON_VI} đơn vị`);
const toanVan = readFileSync(TEP, "utf8").split(/\r?\n/).map((l) => l.trim());
for (const c of chunks) for (const l of c.noi_dung.split("\n")) if (!toanVan.includes(l)) throw new Error(`dòng không có nguyên văn trong file: ${l.slice(0, 60)}`);
for (const c of chunks) console.log(`${c.dieu_khoan_range} — ${c.noi_dung.length} ký tự`);
console.log(`${chunks.length} chunk, ${daDung} đơn vị, ${chunks.reduce((n, c) => n + c.noi_dung.length, 0)} ký tự`);
if (!GHI) process.exit(0);

// ---- môi trường: không in giá trị
const docEnv = (f) => (existsSync(f) ? Object.fromEntries(readFileSync(f, "utf8").split(/\r?\n/).map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean)
  .map((m) => [m[1], m[2].trim().replace(/^"|"$/g, "")])) : {});
const env = docEnv(".env.mis.local");
if (!env.MIS_SUPABASE_URL?.includes("sttopelrdxvyszfvvcrn")) throw new Error("MIS_SUPABASE_URL không phải project MIS — dừng");
// GROQ_API_KEY: chỉ đúng một biến này được lấy từ .env.local (file của app, trỏ prod) khi .env.mis.local không có
process.env.GROQ_API_KEY ||= env.GROQ_API_KEY || docEnv(".env.local").GROQ_API_KEY || "";
if (!process.env.GROQ_API_KEY) throw new Error("thiếu GROQ_API_KEY");

// extractEntities.ts import theo kiểu bundler ("@/…", không đuôi)
const goc = pathToFileURL(`${process.cwd()}/`).href;
registerHooks({
  resolve(spec, ctx, next) {
    const laNoiBo = spec.startsWith("@/") || (spec.startsWith(".") && ctx.parentURL?.startsWith(`${goc}lib/`));
    if (!laNoiBo) return next(spec, ctx);
    const url = spec.startsWith("@/") ? new URL(spec.slice(2), goc).href : new URL(spec, ctx.parentURL).href;
    return next(/\.(ts|mjs|js|json)$/.test(url) ? url : `${url}.ts`, ctx);
  },
});
const { createClient } = await import("@supabase/supabase-js");
const { extractEntities } = await import("../../lib/pipeline/extractEntities.ts");
const { phanLuong, PHAN_LUONG_VERSION } = await import("../../lib/pipeline/phanLuong.ts");
const db = createClient(env.MIS_SUPABASE_URL, env.MIS_SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false, autoRefreshToken: false } });
const q = async (p, ten) => {
  const { data, error } = await p;
  if (error) throw new Error(`${ten}: ${error.message}`);
  return data;
};

// ---- văn bản + chunk
let vb = await q(db.from("van_ban").select("id, trang_thai").eq("so_hieu", VAN_BAN.so_hieu).maybeSingle(), "đọc van_ban");
if (!vb) {
  vb = await q(db.from("van_ban").insert(VAN_BAN).select("id, trang_thai").single(), "thêm van_ban"); // trang_thai mặc định draft
  await q(db.from("van_ban_chunks").insert(chunks.map((c, i) => ({ van_ban_id: vb.id, thu_tu: i + 1, tieu_de: c.tieu_de, dieu_khoan_range: c.dieu_khoan_range, noi_dung: c.noi_dung }))), "thêm chunk");
}
if (vb.trang_thai !== "draft") throw new Error(`van_ban đang ở ${vb.trang_thai}, chỉ nạp khi draft`);
const ds = await q(db.from("van_ban_chunks").select("id, thu_tu, tieu_de, dieu_khoan_range, noi_dung, trang_thai").eq("van_ban_id", vb.id).order("thu_tu"), "đọc chunk");
if (ds.length !== chunks.length || ds.some((c, i) => c.noi_dung !== chunks[i].noi_dung)) throw new Error("chunk trên MIS khác chunk dựng từ file — dừng");

// ---- X1
const cho = (s) => new Promise((r) => setTimeout(r, s * 1000));
const ketQua = [];
for (const c of ds) {
  if (!["cho_xu_ly", "loi"].includes(c.trang_thai)) { console.log(`bỏ qua ${c.dieu_khoan_range} (${c.trang_thai})`); continue; }
  for (let lan = 1; ; lan++) {
    try {
      const r = await extractEntities(db, c.id);
      console.log(`✔ ${c.dieu_khoan_range}: ${r.so_entity} entity, ${r.so_relationship} cạnh, ${r.so_bi_loai} bị loại, ${r.so_canh_bao} cảnh báo`);
      ketQua.push({ chunk: c.dieu_khoan_range, lan, ...r });
      break;
    } catch (e) {
      console.log(`✖ ${c.dieu_khoan_range} lần ${lan}: ${String(e.message).slice(0, 200)}`);
      ketQua.push({ chunk: c.dieu_khoan_range, lan, loi: String(e.message).slice(0, 300) });
      if (lan >= 3 || e.status === 409) break;
    }
    await cho(70);
  }
  await cho(65);
}

// ---- phân luồng (trước khi ai mở màn duyệt), bộ lọc v1 đóng băng
const ents = await q(db.from("entities").select("id, ten_entity, loai_entity, noi_dung_goc, dieu_khoan, so_dieu, chunk_id, luong, trang_thai_duyet").in("chunk_id", ds.map((c) => c.id)), "đọc entity");
for (const e of ents.filter((x) => x.luong === null && x.trang_thai_duyet === "cho_duyet")) {
  const k = phanLuong({ ...e, ten_dieu: ds.find((c) => c.id === e.chunk_id).tieu_de });
  await q(db.rpc("dat_luong_ban_dau", { p_entity_id: e.id, p_luong: k.luong, p_quy_tac: k.quy_tac, p_phien_ban: PHAN_LUONG_VERSION }), "dat_luong_ban_dau");
  Object.assign(e, k);
}

// ---- tổng kết (không có luật khớp: người duyệt không được thấy trước khi quyết)
const dem = (f) => ents.reduce((m, e) => ({ ...m, [f(e)]: (m[f(e)] ?? 0) + 1 }), {});
const tong = {
  chay_luc: new Date().toISOString(), so_chunk: ds.length, so_entity: ents.length,
  trang_thai: dem((e) => e.trang_thai_duyet), loai: dem((e) => e.loai_entity), luong: dem((e) => e.luong),
  hanh_vi_theo_dieu: ents.filter((e) => e.loai_entity === "hanh_vi").reduce((m, e) => ({ ...m, [e.dieu_khoan]: [...(m[e.dieu_khoan] ?? []), e.ten_entity] }), {}),
  luot_chay: ketQua,
};
writeFileSync(`research/lat-tndn/x1-vbhn-113.json`, JSON.stringify(tong, null, 1) + "\n");
console.log(JSON.stringify({ ...tong, luot_chay: undefined }, null, 1));
