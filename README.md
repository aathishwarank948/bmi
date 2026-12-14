
# Ex06 BMI Calculator
## Date: 8.12.26

## AIM
To develop a responsive and interactive Body Mass Index (BMI) Calculator using React that allows users to input their height and weight, and calculates their BMI to categorize their health status (e.g., Underweight, Normal, Overweight, Obese).

## DESIGN STEPS

### STEP 1: Initialize React Project

<li>Create a new React app using create-react-app.</li>
<li>Install React Router using:</li>
npm install react-router-dom

### STEP 2: Set Up Routing

Create routing structure with react-router-dom:

<li>Home route (/) – Intro or Navigation</li>

<li>BMI Calculator route (/bmi)</li>

<li>Result route (/result)</li>

### STEP 3: Design the BMI Form Page

<li>Create a form to accept Height (in cm or m) and Weight (in kg).</li>

<li>On form submit, navigate to the result page with entered values via URL query params or context/state.</li>

## STEP 4: Handle Input Validation

<li>Check if height and weight are valid numbers.</li>

<li>Optionally, show error messages for invalid inputs.</li>

### STEP 5: Perform BMI Calculation

<li>In the result component:

<li>Extract height and weight from the route (URL or passed state).</li>

<li>Apply the BMI formula:</li>

![image](https://github.com/user-attachments/assets/ec785506-c96b-489e-8783-fb1a5d36101a)
​
 
<li>Convert height from cm to m if needed.</li></li>

### STEP 6: Display Result

<li>Show calculated BMI.</li>

<li>Show category based on BMI range:

<li>Underweight, Normal, Overweight, Obese, etc.</li></li>

### STEP 7: Navigation Options

<li>Provide a button to go back to the BMI form to calculate again.</li>

### STEP 8: Enhancements

<li>Add styling using CSS or Tailwind.</li>

## PROGRAM

App.jsx
```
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

```
style.css
```
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:ital,wght@0,500;0,600;1,500;1,600&display=swap");

:root {
  font-family: "DM Sans", sans-serif;
  color: #23332d;
  background: #f6f7f2;
  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  --ink: #23332d;
  --muted: #748078;
  --green: #355b48;
  --lime: #d3e6a1;
  --paper: #f6f7f2;
  --serif: "Playfair Display", Georgia, serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; min-width: 320px; }
a { color: inherit; text-decoration: none; }
button, input { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }

.app-shell { min-height: 100vh; display: flex; flex-direction: column; overflow: hidden; }
main { flex: 1; }
.content-width { width: min(1120px, calc(100% - 64px)); margin-inline: auto; }
.site-header { width: min(1280px, calc(100% - 64px)); height: 88px; margin: auto; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e8ebe4; }
.brand { display: inline-flex; align-items: center; gap: 10px; font-size: 15px; font-weight: 700; letter-spacing: -.5px; }
.brand-mark { width: 31px; height: 31px; display: grid; place-items: center; border-radius: 50%; color: #f8f8f2; background: var(--green); font-family: var(--serif); font-size: 22px; font-weight: 500; line-height: 1; }
.brand-mark span { color: var(--lime); }
.brand-and { color: #77937f; margin-inline: 1px; }
.main-nav { display: flex; align-items: center; gap: 36px; margin-left: 65px; }
.main-nav a { position: relative; color: #727d76; font-size: 12px; transition: color .2s ease; }
.main-nav a:hover, .main-nav a.active { color: var(--ink); }
.main-nav a.active::after { position: absolute; right: 0; bottom: -34px; left: 0; height: 2px; content: ""; background: #73947e; }
.header-cta { padding: 11px 16px; border: 1px solid #dfe4dc; border-radius: 3px; font-size: 11px; font-weight: 600; transition: background .2s ease; }
.header-cta:hover { background: #eaf0e5; }
.header-cta span { padding-left: 8px; color: #71917b; }

.hero { min-height: 510px; padding-block: 55px 64px; display: grid; grid-template-columns: 1fr 1fr; align-items: center; gap: 36px; }
.hero-copy { padding-left: 23px; }
.eyebrow, .section-kicker { margin: 0; color: #718078; font-size: 9px; font-weight: 700; letter-spacing: 1.65px; }
.eyebrow { display: flex; align-items: center; gap: 9px; }
.eyebrow-dot { width: 7px; height: 7px; border-radius: 50%; background: #98ae79; }
h1, h2, h3, p { margin-top: 0; }
.hero h1, .calculator-intro h1, .empty-result h1 { margin: 23px 0 16px; font-size: clamp(42px, 5vw, 61px); font-weight: 500; line-height: 1.12; letter-spacing: -2.6px; }
h1 em { color: #68836d; font-family: var(--serif); font-weight: 500; letter-spacing: -1.6px; }
.hero-description { max-width: 430px; margin-bottom: 25px; color: #78827b; font-size: 12px; line-height: 1.9; }
.hero-actions { display: flex; align-items: center; gap: 26px; }
.button { display: inline-flex; min-height: 44px; align-items: center; justify-content: center; gap: 25px; padding: 0 18px; border-radius: 3px; font-size: 11px; font-weight: 600; transition: transform .18s ease, background .18s ease; }
.button:hover { transform: translateY(-2px); }
.button-dark { color: #fff; background: var(--green); }
.button-dark:hover { background: #284736; }
.button span { font-size: 16px; font-weight: 400; }
.text-link { color: #4c6254; font-size: 11px; font-weight: 600; }
.text-link span { padding-left: 6px; color: #8ca17f; }
.hero-note { display: flex; align-items: center; gap: 12px; margin-top: 38px; }
.avatar-stack { display: flex; padding-left: 2px; }
.avatar-stack span { width: 26px; height: 26px; display: grid; place-items: center; margin-left: -3px; border: 2px solid var(--paper); border-radius: 50%; background: #dfebd2; color: #54755e; font-size: 12px; }
.avatar-stack span:nth-child(2) { background: #f1e7d4; color: #b28b60; }
.avatar-stack span:nth-child(3) { background: #dce8e2; color: #496d63; }
.hero-note p { margin: 0; color: #808981; font-size: 9px; line-height: 1.6; }
.hero-note strong { color: #46564b; font-weight: 600; }

.hero-art { position: relative; height: 395px; max-width: 485px; justify-self: end; width: 100%; overflow: hidden; border-radius: 48% 48% 4px 4px / 41% 41% 4px 4px; background: #e7eee2; }
.art-orbit { position: absolute; top: 50%; left: 50%; border: 1px solid rgba(103, 137, 111, .28); border-radius: 50%; transform: translate(-50%, -50%); }
.orbit-one { width: 320px; height: 320px; }
.orbit-two { width: 245px; height: 245px; }
.art-sun { position: absolute; top: 69px; right: 79px; width: 61px; height: 61px; border-radius: 50%; background: #d2e3b2; }
.art-person { position: absolute; top: 88px; left: 50%; width: 194px; height: 294px; transform: translateX(-50%); }
.person-head { position: absolute; z-index: 3; top: 8px; left: 83px; width: 47px; height: 58px; border-radius: 48% 48% 44% 44%; background: #bf896a; }
.person-hair { position: absolute; z-index: 4; top: 2px; left: 77px; width: 60px; height: 48px; border-radius: 50% 50% 38% 30%; background: #302f28; transform: rotate(7deg); }
.person-hair::after { position: absolute; right: -2px; bottom: -8px; width: 21px; height: 34px; border-radius: 45%; content: ""; background: #302f28; transform: rotate(-16deg); }
.person-body { position: absolute; z-index: 2; top: 60px; left: 58px; width: 96px; height: 148px; border-radius: 48% 48% 14% 14%; background: #69836b; clip-path: polygon(20% 0, 80% 0, 100% 100%, 0 100%); }
.person-arm { position: absolute; z-index: 1; top: 69px; width: 26px; height: 141px; border-radius: 20px; background: #bf896a; transform-origin: top center; }
.arm-left { left: 67px; transform: rotate(24deg); }
.arm-right { right: 66px; transform: rotate(-25deg); }
.person-leg { position: absolute; z-index: 1; top: 188px; width: 35px; height: 109px; border-radius: 2px 2px 18px 18px; background: #394d43; transform-origin: top center; }
.leg-left { left: 71px; transform: rotate(5deg); }
.leg-right { left: 105px; transform: rotate(-6deg); }
.art-label { position: absolute; z-index: 5; display: flex; flex-direction: column; gap: 5px; }
.art-label span { color: #849587; font-size: 7px; font-weight: 700; letter-spacing: 1.4px; }
.art-label strong { color: #435749; font-family: var(--serif); font-size: 16px; font-weight: 500; }
.label-top { top: 68px; left: 34px; }
.label-bottom { right: 25px; bottom: 35px; }
.label-bottom strong { font-size: 13px; }
.art-flower { position: absolute; color: #9eb184; }
.flower-one { top: 158px; left: 34px; font-size: 26px; }
.flower-two { right: 39px; bottom: 112px; color: #c69a7a; font-size: 23px; }
.art-sparkle { position: absolute; color: #8da981; }
.sparkle-one { top: 139px; right: 54px; font-size: 19px; }
.sparkle-two { top: 91px; left: 129px; color: #bd916f; font-size: 17px; }

.intro-band { background: #e9eee6; }
.intro-inner { min-height: 176px; display: flex; align-items: center; justify-content: space-between; }
.intro-inner .section-kicker { align-self: flex-start; margin-top: 45px; }
.intro-statement { margin: 0 auto 0 10%; color: var(--ink); font-family: var(--serif); font-size: 27px; line-height: 1.42; }
.intro-statement span { color: #718077; }
.round-arrow { width: 43px; height: 43px; display: grid; place-items: center; border: 1px solid #cbd6c9; border-radius: 50%; color: #526a57; font-size: 16px; }
.how-section { padding-block: 75px 67px; }
.how-heading { display: flex; align-items: end; justify-content: space-between; margin-bottom: 27px; }
.how-heading h2 { margin: 12px 0 0; font-family: var(--serif); font-size: 31px; font-weight: 500; }
.how-heading > p { max-width: 320px; margin: 0 8px 3px 20px; color: #7d8780; font-size: 11px; line-height: 1.8; }
.steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; }
.step-card { position: relative; min-height: 190px; padding: 25px 24px; border: 1px solid #e5e9e1; background: rgba(255,255,255,.32); }
.step-number { position: absolute; top: 24px; right: 23px; color: #9ba69d; font-size: 9px; letter-spacing: 1px; }
.step-icon { width: 34px; height: 34px; display: grid; place-items: center; margin-bottom: 18px; border-radius: 50%; background: #eaf0e5; color: #66836b; font-size: 17px; }
.step-card h3 { margin-bottom: 7px; font-family: var(--serif); font-size: 17px; font-weight: 500; }
.step-card p { max-width: 235px; margin-bottom: 0; color: #7f8981; font-size: 10px; line-height: 1.7; }
.disclaimer { display: flex; align-items: flex-start; gap: 10px; margin-top: 20px; padding: 14px 16px; background: #eef1e9; color: #718078; }
.disclaimer > span { color: #829674; font-size: 13px; }
.disclaimer p { margin: 0; font-size: 9px; line-height: 1.7; }

.site-footer { min-height: 85px; display: flex; align-items: center; justify-content: space-between; padding: 18px max(32px, calc((100% - 1120px) / 2)); border-top: 1px solid #e6e9e2; }
.footer-brand { font-size: 13px; }
.footer-brand .brand-mark { width: 27px; height: 27px; font-size: 19px; }
.site-footer > p { margin: 0; color: #8b948d; font-family: var(--serif); font-size: 13px; font-style: italic; }
.student-details { display: flex; align-items: center; gap: 9px; color: #68756c; font-size: 10px; }
.footer-dot { color: #9baa94; }

.calculator-page { min-height: 570px; padding-block: 69px 65px; display: grid; grid-template-columns: 1fr 440px; align-items: center; gap: 80px; }
.calculator-intro { max-width: 430px; padding-left: 10px; }
.calculator-intro h1, .empty-result h1 { font-size: clamp(42px, 4.7vw, 56px); }
.calculator-intro > p:not(.eyebrow), .empty-result > p:not(.eyebrow) { max-width: 385px; color: #77827a; font-size: 12px; line-height: 1.9; }
.calculator-tip { display: flex; align-items: flex-start; gap: 13px; margin-top: 44px; padding-top: 18px; border-top: 1px solid #e3e7df; }
.calculator-tip > span { color: #90a67a; font-size: 19px; }
.calculator-tip p { margin: 0; color: #89928a; font-size: 10px; line-height: 1.8; }
.calculator-tip strong { color: #4b5c50; font-size: 11px; font-weight: 600; }
.calculator-card { padding: 31px 34px 25px; border: 1px solid #e7eae3; background: #fffefa; box-shadow: 0 12px 45px rgba(48, 69, 53, .045); }
.card-topline { display: flex; justify-content: space-between; color: #829085; font-size: 8px; font-weight: 700; letter-spacing: 1.25px; }
.card-topline span:last-child { color: #a4ada5; font-weight: 500; }
.calculator-card h2 { margin: 22px 0 4px; font-family: var(--serif); font-size: 27px; font-weight: 500; }
.form-subtitle { margin-bottom: 25px; color: #879088; font-size: 10px; }
.input-label { display: flex; justify-content: space-between; margin-bottom: 8px; color: #34443a; font-size: 11px; font-weight: 600; }
.input-label span { color: #9aa39b; font-size: 9px; font-weight: 400; }
.input-wrap { position: relative; }
.input-wrap input { width: 100%; height: 47px; padding: 0 52px 0 14px; border: 1px solid #e0e5dd; border-radius: 2px; outline: none; background: #fdfefa; color: var(--ink); font-size: 13px; transition: border-color .2s, box-shadow .2s; }
.input-wrap input:focus { border-color: #78977f; box-shadow: 0 0 0 3px rgba(120, 151, 127, .12); }
.input-wrap input::placeholder { color: #bdc4bd; }
.input-unit { position: absolute; top: 50%; right: 14px; color: #87938a; font-size: 10px; transform: translateY(-50%); }
.field-help { margin: 6px 0 16px; color: #9aa39c; font-size: 9px; }
.weight-label { margin-top: 5px; }
.form-error { margin: 3px 0 12px; color: #a44437; font-size: 10px; line-height: 1.5; }
.submit-button { width: 100%; height: 47px; margin-top: 8px; border: 0; cursor: pointer; }
.privacy-note { margin: 14px 0 0; color: #9aa39c; text-align: center; font-size: 9px; }
.privacy-note span { padding-right: 4px; color: #83977f; }
.range-strip { background: #e9eee6; }
.range-inner { min-height: 117px; display: flex; align-items: center; gap: 47px; }
.range-inner .section-kicker { min-width: 150px; }
.range-items { width: 100%; display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px; }
.range-items > span { display: grid; grid-template-columns: 10px auto; column-gap: 8px; color: #738078; font-size: 9px; line-height: 1.5; }
.range-items b { grid-column: 2; color: #45554a; font-size: 10px; font-weight: 600; }
.range-dot { width: 7px; height: 7px; grid-row: span 2; align-self: center; border-radius: 50%; }
.range-low { background: #a6b0bd; }.range-good { background: #81a17e; }.range-high { background: #d9ad71; }.range-top { background: #c88170; }

.result-page { min-height: 640px; padding-block: 56px 61px; }
.result-heading { margin-bottom: 27px; text-align: center; }
.result-heading .eyebrow { justify-content: center; }
.result-heading h1 { margin: 16px 0 7px; font-size: 42px; font-weight: 500; letter-spacing: -1.4px; }
.result-heading > p:last-child { margin: 0; color: #849087; font-size: 11px; }
.result-card { display: grid; grid-template-columns: 1.15fr .85fr; border: 1px solid #e6eae2; background: #fffefa; box-shadow: 0 12px 45px rgba(48, 69, 53, .04); }
.result-main { padding: 31px 42px 25px; }
.result-label { color: #859087; font-size: 9px; font-weight: 700; letter-spacing: 1.3px; }
.result-label span { margin-left: 5px; color: #a6b1a7; }
.bmi-value { margin-top: 7px; color: #304c3b; font-family: var(--serif); font-size: 70px; line-height: 1.1; }
.category-pill { display: inline-flex; align-items: center; gap: 7px; padding: 6px 10px; border-radius: 20px; font-size: 9px; font-weight: 600; }
.category-pill > span { width: 6px; height: 6px; border-radius: 50%; background: currentColor; }
.category-underweight { color: #667a91; background: #edf1f5; }.category-normal { color: #527756; background: #edf3e9; }.category-overweight { color: #a27037; background: #f6f0e5; }.category-obese { color: #a45b4b; background: #f7ece8; }
.result-description { max-width: 450px; margin: 13px 0 27px; color: #7e8981; font-size: 10px; line-height: 1.8; }
.bmi-scale { position: relative; display: flex; height: 8px; gap: 3px; }
.bmi-scale > i { height: 100%; border-radius: 8px; }
.scale-underweight { width: 14%; background: #c8d1dc; }.scale-healthy { width: 26%; background: #a7c39a; }.scale-overweight { width: 20%; background: #e9c88d; }.scale-obese { flex: 1; background: #dcaa9c; }
.scale-marker { position: absolute; z-index: 1; top: -5px; width: 2px; height: 18px; background: #314d3d; transform: translateX(-50%); }
.scale-marker i { position: absolute; top: -2px; left: 50%; width: 7px; height: 7px; border: 1px solid #fdfefa; border-radius: 50%; background: #314d3d; transform: translateX(-50%); }
.scale-labels { display: flex; justify-content: space-between; margin-top: 9px; color: #9ba49c; font-size: 8px; }
.result-data { display: flex; gap: 49px; margin-top: 22px; padding-top: 17px; border-top: 1px solid #edf0e9; }
.result-data > span { display: flex; flex-direction: column; gap: 4px; color: #97a198; font-size: 8px; font-weight: 600; letter-spacing: 1px; }
.result-data strong { color: #4c5c50; font-size: 11px; font-weight: 600; letter-spacing: 0; }
.result-aside { position: relative; padding: 37px 33px; overflow: hidden; background: #edf2e9; }
.aside-sparkle { position: absolute; top: 19px; right: 23px; color: #a6bb8d; font-size: 27px; }
.result-aside .section-kicker { margin: 10px 0 19px; font-size: 8px; }
.result-aside h2 { max-width: 220px; margin: 0 0 12px; color: #344b3b; font-family: var(--serif); font-size: 24px; font-weight: 500; line-height: 1.25; }
.result-aside > p:not(.section-kicker) { margin-bottom: 12px; color: #7c897f; font-size: 9px; line-height: 1.8; }
.result-aside .text-link { display: inline-block; margin-top: 7px; }
.result-bottom { display: flex; align-items: center; justify-content: center; gap: 17px; margin-top: 22px; color: #879188; font-size: 10px; }
.button-outline { min-height: 38px; gap: 15px; border: 1px solid #dce3d9; background: transparent; }
.button-outline:hover { background: #edf2e9; }
.empty-result { min-height: 510px; display: flex; flex-direction: column; align-items: flex-start; justify-content: center; }
.empty-result h1 { margin-bottom: 14px; }
.empty-result .button { margin-top: 13px; }

@media (min-width: 1440px) { .hero { min-height: 555px; } }
@media (max-width: 850px) {
  .content-width, .site-header { width: min(100% - 44px, 680px); }
  .hero { min-height: 460px; grid-template-columns: 1fr .9fr; gap: 16px; padding-block: 45px; }
  .hero-copy { padding-left: 0; }
  .hero h1 { font-size: 47px; }
  .hero-art { height: 350px; }
  .art-person { transform: translateX(-50%) scale(.88); transform-origin: top center; }
  .label-top { left: 18px; }.label-bottom { right: 13px; }
  .calculator-page { grid-template-columns: 1fr 390px; gap: 35px; }
  .calculator-card { padding-inline: 26px; }
  .range-inner { gap: 20px; }
  .range-inner .section-kicker { min-width: 130px; }
  .result-main { padding-inline: 28px; }.result-aside { padding-inline: 25px; }
}
@media (max-width: 620px) {
  .content-width, .site-header { width: calc(100% - 36px); }
  .site-header { height: 70px; }
  .brand { gap: 7px; font-size: 13px; }
  .brand-mark { width: 28px; height: 28px; font-size: 19px; }
  .main-nav { gap: 15px; margin-left: 0; }
  .main-nav a { font-size: 10px; }
  .main-nav a.active::after { bottom: -27px; }
  .header-cta { display: none; }
  .hero { grid-template-columns: 1fr; padding-block: 42px 34px; gap: 26px; }
  .hero h1 { margin-top: 18px; font-size: clamp(42px, 12vw, 55px); }
  .hero-description { max-width: 460px; }
  .hero-note { margin-top: 26px; }
  .hero-art { justify-self: center; width: min(100%, 430px); height: 330px; }
  .art-person { top: 64px; transform: translateX(-50%) scale(.82); }
  .art-sun { top: 54px; right: 49px; width: 52px; height: 52px; }
  .label-top { top: 50px; left: 20px; }.label-bottom { right: 16px; bottom: 27px; }
  .flower-one { top: 135px; left: 24px; }.flower-two { right: 27px; bottom: 100px; }
  .intro-inner { min-height: 155px; }
  .intro-inner .section-kicker { margin-top: 32px; font-size: 7px; letter-spacing: 1px; }
  .intro-statement { margin-left: 8%; font-size: clamp(18px, 5vw, 24px); }
  .round-arrow { width: 35px; height: 35px; flex: 0 0 35px; }
  .how-section { padding-block: 52px 48px; }
  .how-heading { align-items: flex-start; flex-direction: column; gap: 12px; }
  .how-heading h2 { font-size: 27px; }
  .how-heading > p { margin: 0; }
  .steps-grid { grid-template-columns: 1fr; gap: 10px; }
  .step-card { min-height: 0; padding: 19px 20px 19px 70px; }
  .step-icon { position: absolute; top: 24px; left: 19px; }
  .step-number { top: 20px; right: 19px; }
  .step-card p { max-width: 290px; }
  .site-footer { min-height: 112px; flex-wrap: wrap; gap: 10px; padding: 17px 18px; }
  .footer-brand { flex-basis: calc(50% - 5px); }
  .site-footer > p { flex-basis: calc(50% - 5px); text-align: right; font-size: 11px; }
  .student-details { width: 100%; justify-content: center; font-size: 9px; }
  .calculator-page { min-height: 0; grid-template-columns: 1fr; gap: 28px; padding-block: 43px 38px; }
  .calculator-intro { padding-left: 0; }
  .calculator-intro h1 { margin-block: 18px 12px; font-size: 45px; }
  .calculator-tip { margin-top: 20px; }
  .calculator-card { padding: 25px 22px 21px; }
  .range-inner { min-height: 0; align-items: flex-start; flex-direction: column; gap: 15px; padding-block: 20px; }
  .range-items { grid-template-columns: 1fr 1fr; row-gap: 16px; }
  .result-page { min-height: 0; padding-block: 42px 45px; }
  .result-heading h1 { font-size: 35px; }
  .result-card { grid-template-columns: 1fr; }
  .result-main { padding: 25px 22px 22px; }
  .bmi-value { font-size: 62px; }
  .result-aside { padding: 27px 24px; }
  .result-aside h2 { max-width: 260px; }
  .result-bottom { flex-direction: column; gap: 11px; margin-top: 18px; }
  .empty-result { min-height: 470px; }
}
@media (max-width: 370px) {
  .main-nav { gap: 10px; }
  .main-nav a { font-size: 9px; }
  .hero-actions { gap: 16px; }
  .button { gap: 13px; padding-inline: 13px; }
  .art-label strong { font-size: 14px; }
  .label-bottom strong { font-size: 11px; }
  .student-details { gap: 6px; font-size: 8px; }
}

```

## OUTPUT

![alt text](image-2.png)
![alt text](image-3.png)



## RESULT
The BMI Calculator successfully takes user input for height and weight, performs the BMI calculation in real-time using React state and event handling, and displays the BMI value along with the corresponding health category.