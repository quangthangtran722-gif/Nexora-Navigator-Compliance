// Đếm phiên duyệt 3/12 thành HAI nhóm: mục bấm theo hướng dẫn của trợ lý (docs/mis/HUONG_DAN_DUYET_3_12.md) và mục người duyệt tự
// quyết. Danh sách hướng dẫn khóa và commit TRƯỚC phiên (research/lat-tndn/huong-dan-3-12.json). CHỈ ĐỌC MIS qua REST.
// Dùng: node scripts/research/dem-phien-3-12.mjs --khoa   # trước phiên, một lần: ghi danh sách
//       node scripts/research/dem-phien-3-12.mjs          # sau phiên: research/lat-tndn/phien-3-12.json
//       node scripts/research/dem-phien-3-12.mjs --in     # giữa chừng: chỉ in, không ghi file
// Từ 7/12 đếm BA nhóm: theo hướng dẫn (7, khóa trước phiên), phân tích khai sau (4, research/lat-tndn/huong-dan-3-12-bo-sung.json),
// tự quyết (25 − 4 = 21). File khóa không sửa; nhóm khai sau chỉ bớt mục khỏi nhóm tự quyết.
// Hai nhóm khác nhau về loại mục (nhóm hướng dẫn là các mục đã biết có lỗi) và nhóm tự quyết không có đáp án đúng để so. Chênh lệch giữa
// hai nhóm KHÔNG đo năng lực người duyệt; chỉ mô tả phiên.
import { createClient } from "@supabase/supabase-js";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const DS = "research/lat-tndn/huong-dan-3-12.json";
const RA = "research/lat-tndn/phien-3-12.json";
const BS = "research/lat-tndn/huong-dan-3-12-bo-sung.json";
const env = Object.fromEntries(readFileSync(".env.mis.local", "utf8").split(/\r?\n/).map((l) => l.match(/^([A-Z_]+)=(.*)$/)).filter(Boolean)
  .map((m) => [m[1], m[2].trim().replace(/^"|"$/g, "")]));
if (!env.MIS_SUPABASE_URL?.includes("sttopelrdxvyszfvvcrn")) throw new Error("MIS_SUPABASE_URL không phải project MIS — dừng");
const db = createClient(env.MIS_SUPABASE_URL, env.MIS_SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const q = async (p) => { const { data, error } = await p; if (error) throw new Error(error.message); return data; };

const vb = await q(db.from("van_ban").select("id").eq("so_hieu", "113/VBHN-VPQH").single());
const chunkIds = (await q(db.from("van_ban_chunks").select("id").eq("van_ban_id", vb.id))).map((c) => c.id);
const ents = await q(db.from("entities").select("id, so_dieu, dieu_khoan, ten_entity, loai_entity, trang_thai_duyet, pham_vi, ma_dieu_kien, nhom_tu_choi, luong").in("chunk_id", chunkIds));
const GIU = (e) => [10, 18, 4].includes(e.so_dieu); // giữ lại, không duyệt 3/12 (Điều 4 trong lát chỉ có k11 c)

if (process.argv.includes("--khoa")) {
  if (existsSync(DS)) throw new Error(`${DS} đã khóa`);
  if (ents.some((e) => e.trang_thai_duyet !== "cho_duyet")) throw new Error("đã có mục được xử lý — khóa phải trước phiên");
  const tim = (dk, loai, dau, mongDoi) => {
    const m = ents.filter((e) => e.dieu_khoan === dk && e.loai_entity === loai && e.ten_entity.startsWith(dau));
    if (m.length !== 1) throw new Error(`${dk} ${dau}: thấy ${m.length}`);
    return { id: m[0].id, dieu_khoan: dk, ten_entity: m[0].ten_entity, mong_doi: mongDoi };
  };
  const coDk = { trang_thai_duyet: "da_duyet", pham_vi: "co_dieu_kien" };
  const c0 = { trang_thai_duyet: "da_duyet", pham_vi: "chung", ma_dieu_kien: "C0" };
  const ds = [
    tim("Điều 7, khoản 3", "hanh_vi", "Không được bù trừ", { trang_thai_duyet: "tu_choi", nhom_tu_choi: "TX" }),
    tim("Điều 11, khoản 1", "hanh_vi", "Tính số thuế", coDk),
    tim("Điều 5, khoản 1", "hanh_vi", "Xác định kỳ tính thuế", coDk),
    tim("Điều 5, khoản 1", "hanh_vi", "Thông báo với cơ quan thuế", coDk),
    tim("Điều 7, khoản 4", "hanh_vi", "Xác định thu nhập chịu thuế", coDk),
    tim("Điều 5, khoản 1", "chu_the", "Doanh nghiệp", c0),
    tim("Điều 7, khoản 3", "chu_the", "Doanh nghiệp", c0),
  ];
  const tuQuyet = ents.filter((e) => !GIU(e) && !ds.some((d) => d.id === e.id));
  writeFileSync(DS, JSON.stringify({ khoa_luc: new Date().toISOString(), giu_lai: ents.filter(GIU).length, huong_dan: ds, tu_quyet: tuQuyet.map((e) => e.id) }, null, 1) + "\n");
  console.log(`khóa: ${ds.length} theo hướng dẫn, ${tuQuyet.length} tự quyết, ${ents.filter(GIU).length} giữ lại`);
  process.exit(0);
}

const khoa = JSON.parse(readFileSync(DS, "utf8"));
const khaiSau = JSON.parse(readFileSync(BS, "utf8")).phan_tich_khai_sau.ids;
if (!khaiSau.every((id) => khoa.tu_quyet.includes(id))) throw new Error("mục khai sau phải nằm trong nhóm tự quyết đã khóa");
const theoId = new Map(ents.map((e) => [e.id, e]));
const dem = (ids) => {
  const xs = ids.map((id) => theoId.get(id));
  const nhom = {};
  for (const e of xs) if (e.nhom_tu_choi) nhom[e.nhom_tu_choi] = (nhom[e.nhom_tu_choi] ?? 0) + 1;
  const n = (t) => xs.filter((e) => e.trang_thai_duyet === t).length;
  return { tong: xs.length, duyet: n("da_duyet"), tu_choi: n("tu_choi"), bo_qua: n("cho_duyet"), nhom_tu_choi: nhom };
};
// Ai bấm, ngày nào (giờ VN), theo nhóm. Bí danh theo thứ tự lượt duyệt đầu tiên trên MIS; không ghi id tài khoản.
async function aiBam() {
  const all = await q(db.from("approvals").select("entity_id, nguoi_duyet_id, created_at").order("created_at").limit(5000));
  const biDanh = new Map();
  for (const a of all) if (!biDanh.has(a.nguoi_duyet_id)) biDanh.set(a.nguoi_duyet_id, `nguoi_${biDanh.size + 1}`);
  const nhomCua = (id) => khoa.huong_dan.some((h) => h.id === id) ? "theo_huong_dan" : khaiSau.includes(id) ? "phan_tich_khai_sau"
    : khoa.tu_quyet.includes(id) ? "tu_quyet" : null;
  const out = {};
  for (const a of all) {
    const n = a.entity_id && nhomCua(a.entity_id);
    if (!n) continue;
    const k = `${biDanh.get(a.nguoi_duyet_id)} ${new Date(Date.parse(a.created_at) + 7 * 3600e3).toISOString().slice(0, 10)} ${n}`;
    out[k] = (out[k] ?? 0) + 1;
  }
  return out;
}
const lech = khoa.huong_dan.filter((h) => Object.entries(h.mong_doi).some(([k, v]) => theoId.get(h.id)[k] !== v))
  .map((h) => ({ dieu_khoan: h.dieu_khoan, ten_entity: h.ten_entity, mong_doi: h.mong_doi, thuc_te: Object.fromEntries(Object.keys(h.mong_doi).map((k) => [k, theoId.get(h.id)[k]])) }));
const ra = {
  dem_luc: new Date().toISOString(),
  theo_huong_dan: { ...dem(khoa.huong_dan.map((h) => h.id)), bam_dung_huong_dan: khoa.huong_dan.length - lech.length, lech },
  phan_tich_khai_sau: { ...dem(khaiSau), ghi_chu: "người duyệt tự khai 7/12; nội dung phân tích chưa lưu; không kiểm được có bấm đúng phân tích không" },
  tu_quyet: dem(khoa.tu_quyet.filter((id) => !khaiSau.includes(id))),
  khong_doc_lap: khoa.huong_dan.length + khaiSau.length,
  ai_bam_luc_nao: await aiBam(),
  giu_lai: { tong: khoa.giu_lai, da_bi_xu_ly: ents.filter((e) => GIU(e) && e.trang_thai_duyet !== "cho_duyet").length },
};
if (!process.argv.includes("--in")) writeFileSync(RA, JSON.stringify(ra, null, 1) + "\n");
console.log(JSON.stringify(ra, null, 1));
