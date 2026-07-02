import { useState, useRef, useCallback } from "react";

const C = {
  bg: "#FBF6EF", panel: "#FFFFFF", ink: "#241E18", inkSoft: "#827969",
  line: "#E9E0D2", ember: "#C75B27", emberSoft: "#F5E1D2",
  leaf: "#4F7A4D", leafSoft: "#E4EEE0",
};

const s = {
  wrap: { maxWidth: 1080, margin: "0 auto", padding: "48px 24px 80px", fontFamily: "'Inter', sans-serif", color: C.ink, background: C.bg, minHeight: "100vh" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8 },
  brand: { display: "flex", alignItems: "center", gap: 10 },
  logo: { fontFamily: "'Fraunces', serif", fontSize: 24, fontWeight: 600, letterSpacing: -0.2 },
  tagline: { fontSize: 12, color: C.inkSoft, letterSpacing: "1.5px", textTransform: "uppercase" },
  heroline: { margin: "0 0 40px", paddingBottom: 28, borderBottom: `1px solid ${C.line}` },
  h1: { fontFamily: "'Fraunces', serif", fontWeight: 500, fontSize: 27, lineHeight: 1.35, margin: "18px 0 0", maxWidth: 560 },
  stage: { display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 48, alignItems: "start" },
  plate: { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: 28, minHeight: 420 },
  plateLabel: { fontSize: 11, textTransform: "uppercase", letterSpacing: "1.5px", color: C.inkSoft, margin: "0 0 16px" },
  drop: (hasImg, hover) => ({
    border: `1.5px dashed ${hover ? C.ember : C.line}`, borderStyle: hasImg ? "solid" : "dashed",
    borderRadius: 6, minHeight: 320, display: "flex", flexDirection: "column",
    alignItems: "center", justifyContent: "center", gap: 10,
    cursor: "pointer", textAlign: "center", padding: hasImg ? 0 : 24,
    transition: "border-color .15s ease, background .15s ease", overflow: "hidden",
    background: hover && !hasImg ? C.emberSoft : "transparent",
  }),
  hintText: { fontSize: 14, color: C.inkSoft, maxWidth: 260, lineHeight: 1.5 },
  actions: { display: "flex", gap: 10, marginTop: 18 },
  btnPrimary: (disabled) => ({
    flex: 1, background: disabled ? C.line : C.ink, color: disabled ? C.inkSoft : "#fff",
    border: "none", borderRadius: 5, padding: "13px 18px", fontSize: 14, fontWeight: 500,
    cursor: disabled ? "not-allowed" : "pointer", fontFamily: "'Inter', sans-serif", transition: "background .15s",
  }),
  btnGhost: { background: "none", border: `1px solid ${C.line}`, borderRadius: 5, padding: "13px 16px", fontSize: 14, cursor: "pointer", color: C.inkSoft, fontFamily: "'Inter', sans-serif" },
  panelTitle: { fontFamily: "'Fraunces', serif", fontSize: 19, fontWeight: 500, margin: "0 0 4px" },
  panelSub: { fontSize: 13, color: C.inkSoft, margin: "0 0 20px" },
  placeholder: { border: `1px dashed ${C.line}`, borderRadius: 6, minHeight: 320, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", color: C.inkSoft, fontSize: 13, padding: 30, lineHeight: 1.6, gap: 10 },
  loading: { display: "flex", alignItems: "center", gap: 10, fontSize: 13, color: C.inkSoft, padding: "140px 0", justifyContent: "center" },
  kcalHero: { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 8, padding: "22px 24px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 },
  kcalNum: { fontFamily: "'Fraunces', serif", fontSize: 40, fontWeight: 600, color: C.ember, lineHeight: 1 },
  mealName: { fontSize: 14, color: C.inkSoft, margin: "6px 0 0" },
  badge: { background: C.leafSoft, color: C.leaf, fontSize: 12, fontWeight: 500, padding: "6px 12px", borderRadius: 20, whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 4 },
  macros: { display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 },
  macro: { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: "14px 16px" },
  mLabel: { fontSize: 11, textTransform: "uppercase", letterSpacing: "0.8px", color: C.inkSoft, margin: "0 0 6px", display: "flex", alignItems: "center", gap: 4 },
  mVal: { fontSize: 19, fontWeight: 500, margin: 0 },
  mBarWrap: { height: 4, borderRadius: 2, background: C.line, marginTop: 8, overflow: "hidden" },
  itemsBox: { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: "18px 20px", marginBottom: 16 },
  itemsTitle: { fontSize: 13, fontWeight: 500, margin: "0 0 10px", color: C.inkSoft, textTransform: "uppercase", letterSpacing: "0.8px" },
  itemRow: { display: "flex", justifyContent: "space-between", fontSize: 14, paddingBottom: 8, marginBottom: 8 },
  variantsTitle: { fontFamily: "'Fraunces', serif", fontSize: 16, fontWeight: 500, margin: "0 0 10px" },
  variant: { background: C.panel, border: `1px solid ${C.line}`, borderRadius: 6, padding: "13px 16px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 10 },
  footer: { marginTop: 48, borderTop: `1px solid ${C.line}`, paddingTop: 18, fontSize: 12, color: C.inkSoft, lineHeight: 1.6 },
};

function LogoMark() {
  return (
    <svg width="34" height="34" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">
      <circle cx="20" cy="20" r="19" fill="none" stroke={C.ink} strokeWidth="1.4"/>
      <path d="M14 12c0 5 2 6 2 10a4 4 0 0 0 8 0c0-4 2-5 2-10" fill="none" stroke={C.ember} strokeWidth="1.6" strokeLinecap="round"/>
      <line x1="14" y1="16" x2="14" y2="12" stroke={C.ember} strokeWidth="1.6" strokeLinecap="round"/>
      <line x1="18" y1="16" x2="18" y2="12" stroke={C.ember} strokeWidth="1.6" strokeLinecap="round"/>
      <line x1="16" y1="22" x2="16" y2="29" stroke={C.ember} strokeWidth="1.6" strokeLinecap="round"/>
      <path d="M25 12c-2 3-2 6 0 8 2-2 2-5 0-8z" fill={C.leaf}/>
      <line x1="25" y1="20" x2="25" y2="29" stroke={C.leaf} strokeWidth="1.6" strokeLinecap="round"/>
    </svg>
  );
}

function IconCamera() {
  return <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke={C.inkSoft} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="14" r="3.5"/></svg>;
}

function IconFork() {
  return <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.line} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 2v7a3 3 0 0 0 3 3v10M6 2v7M9 2v7M12 2l-1 9a3 3 0 0 0 3 3v8M18 2c-2 4-2 9 0 12s2 5 0 7"/></svg>;
}

function IconFlame() {
  return <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2c1 4-3 5-3 9a3 3 0 0 0 6 0c0-1-1-2-1-3 2 1 3 3 3 5a5 5 0 0 1-10 0c0-5 4-6 5-11z"/></svg>;
}

function MacroBar({ label, value, maxVal, color, icon }) {
  const pct = Math.round((value / Math.max(maxVal, 1)) * 100);
  return (
    <div style={s.macro}>
      <p style={s.mLabel}>{icon}{label}</p>
      <p style={s.mVal}>{value} g</p>
      <div style={s.mBarWrap}>
        <div style={{ height: "100%", borderRadius: 2, background: color, width: `${pct}%`, transition: "width .5s ease" }} />
      </div>
    </div>
  );
}

export default function Ratsion() {
  const [image, setImage] = useState(null);
  const [dropHover, setDropHover] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | loading | result | error
  const [result, setResult] = useState(null);
  const fileRef = useRef();

  const handleFile = useCallback((file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => setImage(ev.target.result);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setDropHover(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleFile(file);
  }, [handleFile]);

  const reset = () => {
    setImage(null);
    setStatus("idle");
    setResult(null);
    if (fileRef.current) fileRef.current.value = "";
  };

  const analyze = async () => {
    if (!image) return;
    setStatus("loading");
    setResult(null);
    try {
      const base64Data = image.split(",")[1];
      const mediaType = image.split(";")[0].split(":")[1];
      const resp = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 1000,
          messages: [{
            role: "user",
            content: [
              { type: "image", source: { type: "base64", media_type: mediaType, data: base64Data } },
              { type: "text", text: `Suratdagi ovqatni tahlil qil. Faqat quyidagi JSON formatda javob ber, boshqa hech narsa yozma, markdown belgilarisiz:
{"meal_name":"ovqat nomi o'zbek tilida","kcal":butun_son,"protein_g":butun_son,"carbs_g":butun_son,"fat_g":butun_son,"health_label":"Yengil yoki Muvozanatli yoki Yuqori kaloriyali","items":[{"name":"tarkib nomi","kcal":butun_son}],"variants":[{"text":"alternativ tavsif o'zbek tilida","kcal":butun_son}]}
items da 2-5 ta asosiy tarkib, variants da 2-3 ta muqobil variant (kamroq moy, kichik porsiya va h.k.) yoz.` }
            ]
          }]
        })
      });
      const data = await resp.json();
      const text = data.content?.find(b => b.type === "text")?.text || "";
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      setResult(parsed);
      setStatus("result");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  const maxMacro = result ? Math.max(result.protein_g || 0, result.carbs_g || 0, result.fat_g || 0, 1) : 1;

  return (
    <div style={s.wrap}>
      <link href="https://fonts.googleapis.com/css2?family=Fraunces:wght@500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />

      {/* Header */}
      <header style={s.header}>
        <div style={s.brand}>
          <LogoMark />
          <div style={s.logo}>rats<span style={{ color: C.ember }}>i</span>on</div>
        </div>
        <div style={s.tagline}>ovqat tahlilchisi</div>
      </header>

      {/* Hero */}
      <div style={s.heroline}>
        <h1 style={s.h1}>
          Tovog'ingizni suratga oling —{" "}
          <span style={{ color: C.ember }}>Ratsion</span>{" "}
          kaloriya va tarkibni siz uchun hisoblab beradi.
        </h1>
      </div>

      {/* Stage */}
      <main style={s.stage}>

        {/* Chap — rasm yuklash */}
        <div>
          <div style={s.plate}>
            <p style={s.plateLabel}>01 — ovqat surati</p>
            <div
              style={s.drop(!!image, dropHover)}
              onClick={() => !image && fileRef.current?.click()}
              onDragOver={(e) => { e.preventDefault(); setDropHover(true); }}
              onDragLeave={() => setDropHover(false)}
              onDrop={handleDrop}
            >
              {image
                ? <img src={image} alt="Ovqat surati" style={{ width: "100%", minHeight: 320, objectFit: "cover", display: "block" }} />
                : <>
                    <IconCamera />
                    <div style={s.hintText}>Bu yerga bosing yoki suratni torting<br />(ovqat yuqoridan, yaxshi yorug'likda tushirilgan bo'lsa aniqlik yuqori bo'ladi)</div>
                  </>
              }
            </div>
            <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleFile(e.target.files[0])} />
            <div style={s.actions}>
              <button style={s.btnPrimary(!image || status === "loading")} disabled={!image || status === "loading"} onClick={analyze}>
                {status === "loading" ? "Tahlil qilinmoqda..." : "Kaloriyani hisoblash"}
              </button>
              <button style={s.btnGhost} onClick={reset}>Tozalash</button>
            </div>
          </div>
        </div>

        {/* O'ng — natija */}
        <div>
          <p style={s.panelTitle}>02 — tahlil natijasi</p>
          <p style={s.panelSub}>AI ovqat tarkibini taxminiy baholaydi</p>

          {status === "idle" && (
            <div style={s.placeholder}>
              <IconFork />
              <span>Surat yuklab, "Kaloriyani hisoblash" tugmasini bosing</span>
            </div>
          )}

          {status === "loading" && (
            <div style={s.loading}>
              <div style={{ width: 14, height: 14, border: `2px solid ${C.line}`, borderTopColor: C.ember, borderRadius: "50%", animation: "spin .7s linear infinite" }} />
              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
              AI ovqatni tahlil qilmoqda...
            </div>
          )}

          {status === "error" && (
            <div style={s.placeholder}>
              <IconFork />
              <span>Tahlil qilishda xatolik yuz berdi. Qaytadan urinib ko'ring.</span>
            </div>
          )}

          {status === "result" && result && (
            <div style={{ animation: "fadeUp .35s ease forwards" }}>
              <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}`}</style>

              {/* Kaloriya hero */}
              <div style={s.kcalHero}>
                <div>
                  <div style={s.kcalNum}>
                    {result.kcal}<span style={{ fontSize: 15, fontWeight: 400, color: C.inkSoft, marginLeft: 4 }}>kkal</span>
                  </div>
                  <p style={s.mealName}>{result.meal_name}</p>
                </div>
                <div style={s.badge}>
                  <IconFlame />{result.health_label}
                </div>
              </div>

              {/* Makrolar */}
              <div style={s.macros}>
                <MacroBar label="Oqsil" value={result.protein_g || 0} maxVal={maxMacro} color={C.ember}
                  icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="8" r="4"/><path d="M5 21c0-4 3-6 7-6s7 2 7 6"/></svg>}
                />
                <MacroBar label="Uglevod" value={result.carbs_g || 0} maxVal={maxMacro} color="#C79A2E"
                  icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M12 2v20M5 7l7-5 7 5M5 17l7 5 7-5"/></svg>}
                />
                <MacroBar label="Yog'" value={result.fat_g || 0} maxVal={maxMacro} color={C.leaf}
                  icon={<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="2.5"/></svg>}
                />
              </div>

              {/* Tarkib */}
              <div style={s.itemsBox}>
                <h3 style={s.itemsTitle}>Aniqlangan tarkib</h3>
                {(result.items || []).map((it, i) => (
                  <div key={i} style={{ ...s.itemRow, borderBottom: i < result.items.length - 1 ? `1px solid ${C.line}` : "none" }}>
                    <span style={{ color: C.ink }}>{it.name}</span>
                    <span style={{ color: C.inkSoft }}>{it.kcal} kkal</span>
                  </div>
                ))}
              </div>

              {/* Variantlar */}
              <div>
                <h3 style={s.variantsTitle}>Alternativ variantlar</h3>
                {(result.variants || []).map((v, i) => (
                  <div key={i} style={s.variant}>
                    <span style={{ fontSize: 13, lineHeight: 1.5, color: C.ink }}>{v.text}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: C.leaf, whiteSpace: "nowrap" }}>{v.kcal} kkal</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer style={s.footer}>
        Eslatma — bu demo versiya. Kaloriya va tarkib ko'rsatkichlari AI tomonidan rasmga qarab taxminiy baholanadi, aniq o'lchov asbobi emas. Tibbiy yoki ovqatlanish rejimi uchun aniq hisob-kitob kerak bo'lsa, mutaxassisga murojaat qiling.
      </footer>
    </div>
  );
}
