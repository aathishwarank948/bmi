import React, { useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useSearchParams } from "react-router-dom";

const categories = [
  { name: "Underweight", max: 18.5 },
  { name: "Normal", max: 25 },
  { name: "Overweight", max: 30 },
  { name: "Obese", max: Infinity },
];

function getCategory(bmi) {
  return categories.find((category) => bmi < category.max)?.name ?? "Obese";
}

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="Form and Function home">
        <span className="brand-mark" aria-hidden="true">f<span>.</span></span>
        <span>form<span className="brand-and">&amp;</span>function</span>
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/bmi">BMI calculator</NavLink>
      </nav>
      <Link className="header-cta" to="/bmi">Check your BMI <span aria-hidden="true">↗</span></Link>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <Link className="brand footer-brand" to="/">
        <span className="brand-mark" aria-hidden="true">f<span>.</span></span>
        <span>form<span className="brand-and">&amp;</span>function</span>
      </Link>
      <p>Small steps. A clearer picture.</p>
      <div className="student-details">
        <span>Aathishwaran K</span>
        <span className="footer-dot" aria-hidden="true">·</span>
        <span>Register No. 212225040006</span>
      </div>
    </footer>
  );
}

function PageShell({ children }) {
  return (
    <div className="app-shell">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

function Home() {
  return (
    <PageShell>
      <section className="hero content-width">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot" /> A LITTLE MORE IN TUNE</div>
          <h1>Wellness starts<br />with <em>understanding.</em></h1>
          <p className="hero-description">
            Get a quick snapshot of your body mass index, and a little more context for what it means.
            No pressure. Just a place to start.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/bmi">Calculate my BMI <span aria-hidden="true">→</span></Link>
            <a className="text-link" href="#how-it-works">How it works <span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-note">
            <div className="avatar-stack" aria-hidden="true"><span>✳</span><span>◌</span><span>✦</span></div>
            <p>A useful first step,<br /><strong>not the whole story.</strong></p>
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a person in a calm, balanced pose">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-sun" />
          <div className="art-label label-top"><span>YOUR BODY</span><strong>is one of a kind</strong></div>
          <div className="art-person">
            <div className="person-head" />
            <div className="person-hair" />
            <div className="person-body" />
            <div className="person-arm arm-left" />
            <div className="person-arm arm-right" />
            <div className="person-leg leg-left" />
            <div className="person-leg leg-right" />
          </div>
          <div className="art-flower flower-one">✳</div>
          <div className="art-flower flower-two">✳</div>
          <div className="art-label label-bottom"><span>A GENTLE REMINDER</span><strong>Numbers are just one part.</strong></div>
          <div className="art-sparkle sparkle-one">✦</div>
          <div className="art-sparkle sparkle-two">✧</div>
        </div>
      </section>

      <section className="intro-band">
        <div className="content-width intro-inner">
          <p className="section-kicker">A CLEARER START</p>
          <p className="intro-statement">Your health is personal.<br /><span>Getting informed can be simple.</span></p>
          <Link className="round-arrow" to="/bmi" aria-label="Open BMI calculator">↗</Link>
        </div>
      </section>

      <section className="how-section content-width" id="how-it-works">
        <div className="how-heading">
          <div><p className="section-kicker">THE BASICS</p><h2>Three little steps.</h2></div>
          <p>BMI is a simple measure based on height and weight. Here’s how to get yours.</p>
        </div>
        <div className="steps-grid">
          <article className="step-card"><span className="step-number">01</span><span className="step-icon">↕</span><h3>Add your height</h3><p>Enter your height in centimetres. Use your best recent measurement.</p></article>
          <article className="step-card"><span className="step-number">02</span><span className="step-icon">◒</span><h3>Add your weight</h3><p>Enter your weight in kilograms to keep the calculation straightforward.</p></article>
          <article className="step-card"><span className="step-number">03</span><span className="step-icon">✳</span><h3>See your result</h3><p>Get your BMI and a general category in a few seconds.</p></article>
        </div>
        <div className="disclaimer"><span aria-hidden="true">ⓘ</span><p>BMI is a general screening tool, not a diagnosis. It doesn’t account for every factor that affects health. If you have concerns, talk with a healthcare professional.</p></div>
      </section>
    </PageShell>
  );
}

function Calculator() {
  const navigate = useNavigate();
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const heightValue = Number(height);
    const weightValue = Number(weight);
    if (!height || !weight || !Number.isFinite(heightValue) || !Number.isFinite(weightValue) ||
      heightValue <= 0 || weightValue <= 0 || heightValue > 272 || weightValue > 635) {
      setError("Enter a valid height (1–272 cm) and weight (1–635 kg).");
      return;
    }
    navigate(`/result?height=${encodeURIComponent(heightValue)}&weight=${encodeURIComponent(weightValue)}`);
  }

  return (
    <PageShell>
      <section className="calculator-page content-width">
        <div className="calculator-intro">
          <p className="eyebrow"><span className="eyebrow-dot" /> YOUR PERSONAL CHECK-IN</p>
          <h1>A quick check-in,<br /><em>just for you.</em></h1>
          <p>Pop in your height and weight for a simple estimate. It’s private, quick, and just a starting point.</p>
          <div className="calculator-tip"><span>✳</span><p><strong>A note on the numbers</strong><br />BMI is one small piece of a much bigger picture of health.</p></div>
        </div>
        <form className="calculator-card" onSubmit={handleSubmit} noValidate>
          <div className="card-topline"><span>LET’S GET YOUR NUMBER</span><span>01 — 02</span></div>
          <h2>Your details</h2>
          <p className="form-subtitle">Use metric measurements for this estimate.</p>
          <label className="input-label" htmlFor="height">Height <span>Centimetres</span></label>
          <div className="input-wrap"><input id="height" name="height" type="number" min="1" max="272" step="any" inputMode="decimal" placeholder="e.g. 170" value={height} onChange={(event) => { setHeight(event.target.value); setError(""); }} aria-describedby={error ? "form-error" : "height-help"} /><span className="input-unit">cm</span></div>
          <p className="field-help" id="height-help">Your height in centimetres</p>
          <label className="input-label weight-label" htmlFor="weight">Weight <span>Kilograms</span></label>
          <div className="input-wrap"><input id="weight" name="weight" type="number" min="1" max="635" step="any" inputMode="decimal" placeholder="e.g. 65" value={weight} onChange={(event) => { setWeight(event.target.value); setError(""); }} aria-describedby={error ? "form-error" : "weight-help"} /><span className="input-unit">kg</span></div>
          <p className="field-help" id="weight-help">Your weight in kilograms</p>
          {error && <p className="form-error" id="form-error" role="alert">{error}</p>}
          <button className="button button-dark submit-button" type="submit">See my results <span aria-hidden="true">→</span></button>
          <p className="privacy-note"><span aria-hidden="true">⌑</span> Your details stay in your browser.</p>
        </form>
      </section>
      <section className="range-strip">
        <div className="content-width range-inner"><p className="section-kicker">BMI RANGES AT A GLANCE</p><div className="range-items"><span><i className="range-dot range-low" />Under 18.5 <b>Underweight</b></span><span><i className="range-dot range-good" />18.5–24.9 <b>Normal</b></span><span><i className="range-dot range-high" />25–29.9 <b>Overweight</b></span><span><i className="range-dot range-top" />30+ <b>Obese</b></span></div></div>
      </section>
    </PageShell>
  );
}

function Result() {
  const [searchParams] = useSearchParams();
  const height = Number(searchParams.get("height"));
  const weight = Number(searchParams.get("weight"));
  const valid = Number.isFinite(height) && Number.isFinite(weight) && height > 0 && height <= 272 && weight > 0 && weight <= 635;

  if (!valid) {
    return <PageShell><section className="empty-result content-width"><p className="eyebrow"><span className="eyebrow-dot" /> YOUR CHECK-IN</p><h1>Let’s start with<br /><em>your details.</em></h1><p>Enter your height and weight to see your BMI result.</p><Link className="button button-dark" to="/bmi">Go to calculator <span aria-hidden="true">→</span></Link></section></PageShell>;
  }

  const bmi = weight / ((height / 100) ** 2);
  const category = getCategory(bmi);
  const descriptions = {
    Underweight: "Your BMI falls below the typical reference range. A healthcare professional can help put this number in context.",
    Normal: "Your BMI falls within the typical reference range. Remember, this is one measure and not a complete picture of health.",
    Overweight: "Your BMI falls above the typical reference range. A healthcare professional can help you understand what this means for you.",
    Obese: "Your BMI falls above the typical reference range. Consider discussing your personal health picture with a healthcare professional.",
  };
  const marker = Math.max(4, Math.min(96, ((bmi - 15) / 25) * 100));

  return (
    <PageShell>
      <section className="result-page content-width">
        <div className="result-heading"><p className="eyebrow"><span className="eyebrow-dot" /> YOUR CHECK-IN, COMPLETE</p><h1>Here’s your <em>snapshot.</em></h1><p>A simple estimate, made with your numbers.</p></div>
        <div className="result-card">
          <div className="result-main">
            <div className="result-label">YOUR BODY MASS INDEX <span>ⓘ</span></div>
            <div className="bmi-value">{bmi.toFixed(1)}</div>
            <div className={`category-pill category-${category.toLowerCase()}`}><span />{category}</div>
            <p className="result-description">{descriptions[category]}</p>
            <div className="bmi-scale" aria-label={`BMI scale. Your result is ${category}.`}>
              <span className="scale-marker" style={{ left: `${marker}%` }}><i /></span>
              <i className="scale-underweight" /><i className="scale-healthy" /><i className="scale-overweight" /><i className="scale-obese" />
            </div>
            <div className="scale-labels"><span>15</span><span>18.5</span><span>25</span><span>30</span><span>40+</span></div>
            <div className="result-data"><span>HEIGHT <strong>{height} cm</strong></span><span>WEIGHT <strong>{weight} kg</strong></span></div>
          </div>
          <aside className="result-aside"><div className="aside-sparkle">✳</div><p className="section-kicker">A GENTLE REMINDER</p><h2>You are more than a number.</h2><p>BMI is a general screening tool. It doesn’t measure body composition or account for every aspect of your health.</p><p>If you have questions about your wellbeing, a healthcare professional can offer guidance tailored to you.</p><Link to="/bmi" className="text-link">Recalculate <span aria-hidden="true">↗</span></Link></aside>
        </div>
        <div className="result-bottom"><span>Want to check another set of numbers?</span><Link className="button button-outline" to="/bmi">Calculate again <span aria-hidden="true">→</span></Link></div>
      </section>
    </PageShell>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/bmi" element={<Calculator />} />
      <Route path="/result" element={<Result />} />
      <Route path="*" element={<Home />} />
    </Routes>
  );
}
