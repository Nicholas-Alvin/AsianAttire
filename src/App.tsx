import { useMemo, useState } from "react";
import "./index.css";

type Garment = {
  id: number; name: string; country: string; region: string; category: string;
  meaning: string; origin: string; occasion: string; description: string;
  image: string; colors: string[]; source: string;
};

const initialGarments: Garment[] = [
  { id: 1, name: "Batik", country: "Indonesia", region: "Java and across Indonesia", category: "Textile", meaning: "Batik motifs can express identity, philosophy, social values, and local stories. Meanings vary by region and pattern.", origin: "A wax-resist dyeing tradition practiced in several parts of Indonesia, with especially well-known traditions in Java.", occasion: "Everyday wear, ceremonies, formal events, and celebrations depending on the motif and garment.", description: "Batik is a decorated textile made with a wax-resist dyeing process. Artisans apply hot wax to parts of the cloth before dyeing it, creating intricate patterns when the wax is removed.", image: "https://img.lazcdn.com/g/p/f30f25933b0cffe02a4d0eb9a31b515b.jpg_720x720q80.jpg_.webp", colors: ["#9d483b", "#d8b77a"], source: "https://www.thejakartapost.com/life/2018/10/07/preserving-traditional-values-through-stamped-batik" },
  { id: 2, name: "Kebaya", country: "Indonesia", region: "Indonesia and Southeast Asia", category: "Garment", meaning: "The kebaya is associated with elegance and has developed into many regional styles and meanings across communities.", origin: "A traditional blouse-dress garment found in Indonesia and neighboring Southeast Asian cultures, with diverse historical influences.", occasion: "Formal celebrations, cultural events, weddings, and everyday wear in some communities.", description: "The kebaya is a fitted blouse, often made from lace, cotton, or other lightweight fabrics, traditionally worn with a sarong or kain. Its cut and styling vary across regions.", image: "https://upload.wikimedia.org/wikipedia/commons/6/63/GKR_Hayu_2.jpg?utm_source=id.wikipedia.org&utm_campaign=imageinfo&utm_content=original", colors: ["#d8b7a1", "#6f8270"], source: "https://sonobudoyo.jogjaprov.go.id/id/tulisan/read/kebaya-jejak-busana-yang-menyimpan-perjalanan-budaya-nusantara" },
  { id: 3, name: "Kimono", country: "Japan", region: "Across Japan", category: "Garment", meaning: "Kimono styles, colors, and motifs can communicate season, age, formality, and the nature of an occasion.", origin: "A traditional Japanese garment whose form developed over centuries and remains part of contemporary cultural life.", occasion: "Coming-of-age ceremonies, weddings, tea gatherings, festivals, and other formal or seasonal occasions.", description: "The kimono is a T-shaped, wrapped garment with long sleeves, secured with an obi sash. Different fabrics, patterns, and accessories are chosen according to formality and season.", image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1000&q=85", colors: ["#9d5261", "#e0bd79"], source: "https://www.japan-house.jp/" },
  { id: 4, name: "Hanbok", country: "South Korea", region: "Korean Peninsula", category: "Garment", meaning: "The flowing silhouette and bright colors of hanbok are associated with Korean aesthetics and traditional dress culture.", origin: "Traditional Korean clothing with forms that changed through different historical periods.", occasion: "Seollal and Chuseok holidays, weddings, celebrations, and cultural ceremonies.", description: "Traditional hanbok commonly includes a jeogori jacket and a skirt called chima for women, or jeogori with baji trousers for men. Modern versions adapt the silhouette for everyday use.", image: "https://upload.wikimedia.org/wikipedia/commons/e/e3/Hanbok_%28female_and_male%29.jpg?utm_source=iba.wikipedia.org&utm_campaign=imageinfo&utm_content=original", colors: ["#d9a6a2", "#6e91a5"], source: "https://asiasociety.org/korea/hanbok-part-1-origin-and-history" },
  { id: 5, name: "Saree", country: "India", region: "Across the Indian subcontinent", category: "Garment", meaning: "Weaving traditions, colors, and draping styles can carry regional, religious, familial, and ceremonial significance.", origin: "An unstitched length of cloth worn in many regions of the Indian subcontinent, with a long and varied history.", occasion: "Festivals, weddings, religious ceremonies, formal occasions, and daily wear.", description: "A saree is a long piece of fabric draped around the body, usually with a blouse and petticoat. Draping methods, textiles, borders, and motifs vary widely by region.", image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=1000&q=85", colors: ["#a53e4a", "#d9b45e"], source: "https://www.incredibleindia.gov.in/" },
  { id: 6, name: "Áo Dài", country: "Vietnam", region: "Vietnam", category: "Garment", meaning: "The áo dài is widely recognized as a symbol of Vietnamese cultural identity and is worn in both formal and everyday contexts.", origin: "The modern áo dài developed through changes to earlier Vietnamese clothing forms, especially during the twentieth century.", occasion: "School, work, festivals, weddings, national celebrations, and formal events.", description: "The áo dài is a long tunic with side slits, commonly worn over trousers. Contemporary designs use a range of fabrics, colors, and decorative details.", image: "https://bizweb.dktcdn.net/100/236/196/products/eb7891d01566a038f9774.jpg?v=1748498249450", colors: ["#b34c53", "#d8c6a5"], source: "https://heritage-line.com/magazine/ao-dai-vietnams-national-garment/" },
  { id: 7, name: "Hanfu", country: "China", region: "China", category: "Garment", meaning: "Hanfu styles reflect historical periods, social customs, and aesthetics; there is no single design representing every era.", origin: "A broad term for historical clothing traditions associated with Han Chinese dress, with forms changing across dynasties.", occasion: "Cultural festivals, historical reenactments, ceremonies, photography, and contemporary cultural gatherings.", description: "Hanfu refers to a range of historical Chinese clothing styles, often featuring cross-collar robes, wide sleeves, layered garments, and distinctive belts or sashes.", image: "https://upload.wikimedia.org/wikipedia/commons/c/c8/Modern_version_of_Ming_Dynasty_style_Hanfu.png?utm_source=en.wikipedia.org&utm_campaign=imageinfo&utm_content=original", colors: ["#b8a0c9", "#c99a75"], source: "https://www.china.org.cn/" },
  { id: 8, name: "Chut Thai", country: "Thailand", region: "Thailand", category: "Garment", meaning: "Thai national dress includes several styles that reflect regional textile traditions and formal dress conventions.", origin: "A group of Thai traditional dress styles, with formal national styles developed and promoted in the twentieth century.", occasion: "Weddings, official ceremonies, cultural celebrations, and formal events.", description: "Chut Thai describes traditional Thai clothing styles. Women's formal ensembles may include a wrapped sinh skirt and a sabai shoulder cloth, with variations by style and occasion.", image: "https://s-light.tiket.photos/t/01E25EBZS3W0FY9GTG6C42E1SE/rsfit19201280gsm/ferry-dashboard/2026/09/08/94a54b30-cc10-4357-b621-3a7289a4acc6-1788836247682-b1c07d1579eb7b84c408ca060339d95c.jpg", colors: ["#bd8b53", "#7e6b8d"], source: "https://www.tourismthailand.org/" },
];

const quizQuestions = [
  {
    garmentId: 1,
    q: "What technique is traditionally used to create Batik patterns?",
    a: [
      "Wax-resist dyeing",
      "Machine knitting",
      "Silk weaving",
      "Paper folding"
    ],
    correct: 0,
    note: "Batik uses wax to cover selected areas of fabric before dyeing, creating beautiful patterns."
  },
  {
    garmentId: 2,
    q: "Which part of a Kebaya is commonly used to fasten its front opening?",
    a: [
      "A wide leather belt",
      "Brooches or decorative pins",
      "A wooden buckle",
      "A metal zipper only"
    ],
    correct: 1,
    note: "Traditional Kebaya designs often use brooches or decorative pins to secure the front."
  },
  {
    garmentId: 3,
    q: "What is the wide sash worn around a Kimono called?",
    a: [
      "Hanbok",
      "Saree",
      "Obi",
      "Jeogori"
    ],
    correct: 2,
    note: "The Obi is a wide sash tied around the waist of a Kimono."
  },
  {
    garmentId: 4,
    q: "What are the two main parts of a traditional women's Hanbok?",
    a: [
      "Kimono and Obi",
      "Jeogori and Chima",
      "Blouse and Saree",
      "Kebaya and Batik"
    ],
    correct: 1,
    note: "A traditional women's Hanbok commonly consists of a Jeogori (jacket) and Chima (skirt)."
  },
  {
    garmentId: 5,
    q: "How is a traditional Saree usually worn?",
    a: [
      "Wrapped and draped around the body",
      "Worn as a fitted jacket",
      "Tied like a Japanese sash",
      "Worn as a long coat"
    ],
    correct: 0,
    note: "A Saree is a long piece of fabric draped around the body, usually over a blouse and petticoat."
  },
  {
    garmentId: 6,
    q: "What is the traditional combination that makes up an Áo Dài?",
    a: [
      "A short jacket and skirt",
      "A long tunic worn over trousers",
      "A wrapped dress and sash",
      "A blouse and pleated skirt"
    ],
    correct: 1,
    note: "The Áo Dài is a long, fitted tunic with side slits, traditionally worn over trousers."
  },
  {
    garmentId: 7,
    q: "Which historical Chinese clothing tradition is Hanfu associated with?",
    a: [
      "Traditional clothing of the Han Chinese",
      "Traditional clothing of Japan",
      "Traditional clothing of Korea",
      "Traditional clothing of Thailand"
    ],
    correct: 0,
    note: "Hanfu refers to traditional clothing associated with the Han Chinese people."
  },
  {
    garmentId: 8,
    q: "Chut Thai is the traditional national attire associated with which country?",
    a: [
      "Vietnam",
      "India",
      "Thailand",
      "Indonesia"
    ],
    correct: 2,
    note: "Chut Thai means Thai outfit and refers to traditional Thai clothing."
  }
];

const countries = ["All countries", ...Array.from(new Set(initialGarments.map(g => g.country)))];

export default function App() {
  const [page, setPage] = useState<"home" | "explore" | "favorites" | "admin">("home");
  const [garments, setGarments] = useState<Garment[]>(initialGarments);
  const [selected, setSelected] = useState<Garment | null>(null);
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("All countries");
  const [occasion, setOccasion] = useState("All occasions");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [editing, setEditing] = useState<Garment | null>(null);
  const [showForm, setShowForm] = useState(false);

  const filtered = useMemo(() => garments.filter(g =>
    (country === "All countries" || g.country === country) &&
    (occasion === "All occasions" || g.occasion.toLowerCase().includes(occasion.toLowerCase())) &&
    `${g.name} ${g.country} ${g.meaning}`.toLowerCase().includes(query.toLowerCase())
  ), [garments, country, occasion, query]);

  const go = (next: typeof page) => { setSelected(null); setPage(next); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const toggleFavorite = (id: number) => setFavorites(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]);
  const openGarment = (g: Garment) => { setSelected(g); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const saveGarment = (g: Garment) => {
    setGarments(old => editing ? old.map(x => x.id === g.id ? g : x) : [...old, { ...g, id: Math.max(0, ...old.map(x => x.id)) + 1 }]);
    setShowForm(false); setEditing(null);
  };
  const removeGarment = (id: number) => { if (confirm("Delete this garment from this preview?")) setGarments(old => old.filter(g => g.id !== id)); };

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={() => go("home")} aria-label="Asian Attire home"><span className="brand-mark">A</span><span>ASIAN <b>ATTIRE</b><small>THREADS OF CULTURE</small></span></button>
      <nav className="nav-links">
        <button className={page === "home" ? "active" : ""} onClick={() => go("home")}>Home</button>
        <button className={page === "explore" ? "active" : ""} onClick={() => go("explore")}>Explore</button>
        <button className={page === "favorites" ? "active" : ""} onClick={() => go("favorites")}>Favorites <span className="nav-count">{favorites.length}</span></button>
      </nav>
      <button className="admin-link" onClick={() => go("admin")}>Admin <span>↗</span></button>
    </header>

    {selected ? <Detail garment={selected} favorite={favorites.includes(selected.id)} onFavorite={() => toggleFavorite(selected.id)} onBack={() => setSelected(null)} /> :
    page === "home" ? <Home garments={garments} onExplore={() => go("explore")} onOpen={openGarment} /> :
    page === "explore" ? <section className="page-wrap"><div className="page-heading"><p className="eyebrow">THE COLLECTION</p><h1>Explore Asian attire<span>.</span></h1><p>Discover the stories, craft, and meaning behind traditional clothing.</p></div><Filters query={query} setQuery={setQuery} country={country} setCountry={setCountry} occasion={occasion} setOccasion={setOccasion} /><Collection garments={filtered} favorites={favorites} onFavorite={toggleFavorite} onOpen={openGarment} /></section> :
    page === "favorites" ? <section className="page-wrap"><div className="page-heading"><p className="eyebrow">YOUR PERSONAL COLLECTION</p><h1>Saved favorites<span>.</span></h1><p>Keep the garments and stories you want to revisit.</p></div><Collection garments={garments.filter(g => favorites.includes(g.id))} favorites={favorites} onFavorite={toggleFavorite} onOpen={openGarment} /></section> :
    <Admin garments={garments} onAdd={() => { setEditing(null); setShowForm(true); }} onEdit={(g) => { setEditing(g); setShowForm(true); }} onDelete={removeGarment} />}

    {showForm && <GarmentForm initial={editing} onSave={saveGarment} onClose={() => { setShowForm(false); setEditing(null); }} />}
    <footer className="footer"><div className="footer-brand">ASIAN ATTIRE<span>.</span></div><p>Celebrating the stories woven into Asia's clothing traditions.</p><div className="footer-bottom"><span>© 2026 Asian Attire · Student project</span><span>Learn with curiosity. Wear with respect.</span></div></footer>
  </div>;
}

function Home({ garments, onExplore, onOpen }: { garments: Garment[]; onExplore: () => void; onOpen: (g: Garment) => void }) {
  return <>
    <section className="hero">
      <div className="hero-copy"><p className="eyebrow light">A JOURNEY THROUGH CULTURE & CRAFT</p><h1>Every thread<br/>tells a <i>story.</i></h1><p className="hero-text">Explore the beauty, history, and meaning behind traditional clothing from across Asia.</p><button className="button button-light" onClick={onExplore}>Explore the collection <span>↗</span></button><div className="hero-note"><span className="note-line"/> A living tapestry of Asian heritage</div></div>
      <div className="hero-image"><div className="hero-image-overlay"/><div className="hero-caption"><span>01 / 08</span><b>Tradition, reimagined.</b></div></div>
      <div className="hero-side-label">CULTURE · IDENTITY · CRAFT</div>
    </section>
    <section className="intro-strip"><div><p className="eyebrow">MORE THAN WHAT WE WEAR</p><h2>Clothing is a language<br/>without <i>words.</i></h2></div><p>From intricate textiles to graceful silhouettes, traditional attire carries the stories of communities, generations, and places. Get to know the details behind each piece.</p></section>
    <section className="featured-section"><div className="section-top"><div><p className="eyebrow">START EXPLORING</p><h2>Featured <i>attire</i></h2></div><button className="text-link" onClick={onExplore}>View all garments ↗</button></div><div className="featured-grid">{garments.slice(0, 4).map((g, i) => <GarmentCard key={g.id} garment={g} index={i} favorite={false} onFavorite={() => {}} onOpen={() => onOpen(g)} />)}</div></section>
    <section className="quote-band"><span>“</span><p>Tradition is not the worship of ashes,<br/>but the preservation of fire.</p><small>— A reminder to keep cultural stories alive</small></section>
    <section className="country-section"><div><p className="eyebrow">A CONTINENT OF STORIES</p><h2>One continent.<br/><i>Many identities.</i></h2></div><div className="country-pills">{["Indonesia", "Japan", "South Korea", "India", "Vietnam", "China", "Thailand"].map((c, i) => <span key={c}><b>0{i + 1}</b>{c}</span>)}</div></section>
  </>;
}

function Filters({ query, setQuery, country, setCountry, occasion, setOccasion }: any) {
  return <div className="filters"><label className="search-box"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search garments, countries, or stories..." /><kbd>SEARCH</kbd></label><select value={country} onChange={e => setCountry(e.target.value)}>{countries.map(c => <option key={c}>{c}</option>)}</select><select value={occasion} onChange={e => setOccasion(e.target.value)}>{["All occasions", "Weddings", "Festivals", "Formal", "Everyday"].map(c => <option key={c}>{c}</option>)}</select></div>;
}

function Collection({ garments, favorites, onFavorite, onOpen }: { garments: Garment[]; favorites: number[]; onFavorite: (id: number) => void; onOpen: (g: Garment) => void }) {
  if (!garments.length) return <div className="empty-state"><span>✳</span><h3>No garments found</h3><p>Try another search or remove some filters.</p></div>;
  return <div className="collection-grid">{garments.map((g, i) => <GarmentCard key={g.id} garment={g} index={i} favorite={favorites.includes(g.id)} onFavorite={() => onFavorite(g.id)} onOpen={() => onOpen(g)} />)}</div>;
}

function GarmentCard({ garment: g, index, favorite, onFavorite, onOpen }: { garment: Garment; index: number; favorite: boolean; onFavorite: () => void; onOpen: () => void }) {
  return <article className="garment-card"><button className="card-image" onClick={onOpen} style={{ backgroundImage: `url("${g.image}")` }} aria-label={`View ${g.name}`}><span className="card-number">0{index + 1}</span><span className="image-country">{g.country}</span></button><button className={`heart ${favorite ? "saved" : ""}`} onClick={onFavorite} aria-label="Toggle favorite">{favorite ? "♥" : "♡"}</button><div className="card-info"><div><p className="card-country">{g.country.toUpperCase()}</p><h3>{g.name}</h3></div><button className="arrow-button" onClick={onOpen}>↗</button></div><p className="card-desc">{g.description}</p></article>;
}

function Detail({ garment: g, favorite, onFavorite, onBack }: { garment: Garment; favorite: boolean; onFavorite: () => void; onBack: () => void }) {
  return <main className="detail-page"><button className="back-link" onClick={onBack}>← Back to collection</button><div className="detail-layout"><div className="detail-photo" style={{ backgroundImage: `url("${g.image}")` }}><span>{g.country.toUpperCase()} · CULTURAL COLLECTION</span></div><div className="detail-copy"><p className="eyebrow">{g.country} / {g.region}</p><h1>{g.name}<span>.</span></h1><p className="detail-lead">{g.description}</p><button className={`button ${favorite ? "button-saved" : "button-dark"}`} onClick={onFavorite}>{favorite ? "♥ Saved to favorites" : "♡ Save to favorites"}</button><div className="detail-facts"><Fact title="ORIGIN" text={g.origin}/><Fact title="CULTURAL MEANING" text={g.meaning}/><Fact title="WHEN IT IS WORN" text={g.occasion}/><Fact title="REGION" text={g.region}/></div><a className="source-link" href={g.source} target="_blank" rel="noreferrer">Explore a reference source ↗</a><p className="disclaimer">Descriptions are introductory summaries. Traditions vary by region, community, and occasion; consult local cultural sources for deeper context.</p> <Quiz
  questions={quizQuestions.filter(q => q.garmentId === g.id)}
  garmentName={g.name}
/> </div></div></main>;
}
function Fact({ title, text }: { title: string; text: string }) { return <div className="fact"><h4>{title}</h4><p>{text}</p></div>; }

function Quiz({ questions, garmentName }: any) {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);

  const score = questions.filter(
    (q: any, i: number) => answers[i] === q.correct
  ).length;

  if (questions.length === 0) {
    return (
      <section className="page-wrap quiz-wrap">
        <h2>{garmentName} knowledge check</h2>
        <p>Questions for this garment are coming soon.</p>
      </section>
    );
  }

  return (
    <section className="page-wrap quiz-wrap">
      <div className="page-heading">
        <p className="eyebrow">TEST YOUR KNOWLEDGE</p>
        <h1>{garmentName} <i>quiz.</i></h1>
        <p>Test what you have learned about {garmentName}.</p>
      </div>

      <div className="quiz-card">
        <div className="quiz-progress">
          <span>YOUR KNOWLEDGE CHECK</span>
          <span>{Object.keys(answers).length} / {questions.length} ANSWERED</span>
        </div>

        {questions.map((q: any, i: number) => (
          <div className="question" key={i}>
            <p className="question-number">QUESTION 0{i + 1}</p>
            <h3>{q.q}</h3>

            <div className="answer-grid">
              {q.a.map((a: string, j: number) => (
                <button
                  key={a}
                  disabled={done}
                  className={`answer ${
                    answers[i] === j ? "chosen" : ""
                  } ${
                    done && j === q.correct ? "correct" : ""
                  } ${
                    done && answers[i] === j && j !== q.correct
                      ? "incorrect" : ""
                  }`}
                  onClick={() =>
                    setAnswers(old => ({ ...old, [i]: j }))
                  }
                >
                  <span>{String.fromCharCode(65 + j)}</span>
                  {a}
                </button>
              ))}
            </div>

            {done && <p className="answer-note">{q.note}</p>}
          </div>
        ))}

        {done ? (
          <div className="quiz-result">
            <b>Your score: {score} / {questions.length}</b>
            <p>
              {score === questions.length
                ? "Excellent! You know your cultural attire."
                : "Great effort. Explore the garment details to learn more."}
            </p>
            <button
              className="button button-dark"
              onClick={() => {
                setAnswers({});
                setDone(false);
              }}
            >
              Try again
            </button>
          </div>
        ) : (
          <button
            className="button button-dark quiz-submit"
            disabled={Object.keys(answers).length !== questions.length}
            onClick={() => setDone(true)}
          >
            Submit answers ↗
          </button>
        )}
      </div>
    </section>
  );
}

function Admin({ garments, onAdd, onEdit, onDelete }: any) {
  return <section className="page-wrap admin-wrap"><div className="page-heading"><p className="eyebrow">CONTENT MANAGEMENT</p><h1>Admin <i>workspace.</i></h1><p>Manage the garments displayed in this frontend preview.</p></div><div className="admin-warning">Preview mode: changes are held in browser memory and will reset when you refresh. Login and database storage will be added with the backend.</div><div className="admin-toolbar"><div><b>{garments.length} garments</b><span> · Collection entries</span></div><button className="button button-dark" onClick={onAdd}>+ Add garment</button></div><div className="admin-table"><div className="admin-row admin-head"><span>GARMENT</span><span>COUNTRY</span><span>OCCASION</span><span>ACTIONS</span></div>{garments.map((g: Garment) => <div className="admin-row" key={g.id}><b>{g.name}</b><span>{g.country}</span><span>{g.occasion.split(",")[0]}</span><span className="admin-actions"><button onClick={() => onEdit(g)}>Edit</button><button onClick={() => onDelete(g.id)}>Delete</button></span></div>)}</div></section>;
}

function GarmentForm({ initial, onSave, onClose }: any) {
  const [form, setForm] = useState<Garment>(initial || { id: 0, name: "", country: "", region: "", category: "Garment", meaning: "", origin: "", occasion: "", description: "", image: "", colors: [], source: "" });
  const update = (key: keyof Garment, value: string) => setForm(old => ({ ...old, [key]: value }));
  return <div className="modal-backdrop"><form className="garment-form" onSubmit={e => { e.preventDefault(); onSave(form); }}><div className="form-heading"><div><p className="eyebrow">COLLECTION MANAGEMENT</p><h2>{initial ? "Edit garment" : "Add a garment"}</h2></div><button type="button" onClick={onClose} className="close-button">×</button></div>{(["name", "country", "region", "origin", "meaning", "occasion", "description", "image", "source"] as (keyof Garment)[]).map(key => <label className="form-field" key={key}><span>{key.toString().toUpperCase()}</span>{key === "description" || key === "meaning" || key === "origin" || key === "occasion" ? <textarea required value={String(form[key])} onChange={e => update(key, e.target.value)} /> : <input required value={String(form[key])} onChange={e => update(key, e.target.value)} />}</label>)}<div className="form-actions"><button type="button" className="button button-outline" onClick={onClose}>Cancel</button><button className="button button-dark">Save garment</button></div></form></div>;
}
