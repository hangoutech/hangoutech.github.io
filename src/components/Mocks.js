import React from "react";
import "./Mocks.scss";

/* Small, hand-built UI snapshots. They stand in for screenshots and stay crisp at any size. */

export const GaadiMock = ({ className = "" }) => (
  <div className={`mock mock--gaadi ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--gaadi">G</span>
      <span className="mock__app">Gaadi Tracker · Owner</span>
      <span className="mock__pill mock__pill--ok">Shift closed</span>
    </div>
    <div className="mock__plate">TN 23 AB 4471</div>
    <div className="mock__grid">
      <div>
        <span className="mock__k">Distance</span>
        <span className="mock__v">419 km</span>
      </div>
      <div>
        <span className="mock__k">Collection</span>
        <span className="mock__v">₹8,190</span>
      </div>
      <div>
        <span className="mock__k">Fuel (CNG)</span>
        <span className="mock__v">21.4 kg</span>
      </div>
      <div>
        <span className="mock__k">Driver share 30%</span>
        <span className="mock__v mock__v--accent">₹3,450</span>
      </div>
    </div>
    <div className="mock__bar">
      <span style={{ width: "62%" }} />
    </div>
    <div className="mock__foot">Odometer 48,210 → 48,629 · verified</div>
  </div>
);

export const DostMock = ({ className = "" }) => (
  <div className={`mock mock--dost ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--dost">DX</span>
      <span className="mock__app">Delivery to Chennai</span>
    </div>
    <div className="mock__title">Your charger has arrived</div>
    <div className="mock__route">
      <span>Vellore</span>
      <i />
      <span>Chennai</span>
    </div>
    <div className="mock__k">Share this code with your traveller</div>
    <div className="mock__otp">
      {"4827".split("").map((d) => (
        <span key={d}>{d}</span>
      ))}
    </div>
    <div className="mock__foot mock__foot--row">
      <span className="mock__avatar">R</span> Ravi · KYC verified ✓
    </div>
  </div>
);

export const ClinicMock = ({ className = "" }) => (
  <div className={`mock mock--clinic ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--clinic">+</span>
      <span className="mock__app">OPD queue · Room 3</span>
      <span className="mock__pill">Live</span>
    </div>
    <ul className="mock__queue">
      <li className="is-now">
        <b>14</b> Lakshmi R. <em>with doctor</em>
      </li>
      <li>
        <b>15</b> James Carter <em>~6 min</em>
      </li>
      <li>
        <b>16</b> Fathima S. <em>~14 min</em>
      </li>
    </ul>
    <div className="mock__foot">Lab report for #12 sent on WhatsApp</div>
  </div>
);

export const LmsMock = ({ className = "" }) => (
  <div className={`mock mock--lms ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--lms">▶</span>
      <span className="mock__app">Live class · Physics</span>
      <span className="mock__pill">● 312 live</span>
    </div>
    <div className="mock__title">Weekly test: Mechanics</div>
    <div className="mock__score">
      <span className="mock__ring" style={{ "--p": 82 }}>
        <b>82%</b>
      </span>
      <div>
        <span className="mock__k">Class average</span>
        <span className="mock__v">71%</span>
        <span className="mock__k">Rank</span>
        <span className="mock__v mock__v--accent">#14 / 420</span>
      </div>
    </div>
    <div className="mock__foot">Top scorer: Aarav Sharma · report sent to parents</div>
  </div>
);

export const StoreMock = ({ className = "" }) => (
  <div className={`mock mock--store ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--store">★</span>
      <span className="mock__app">Today · Storefront</span>
      <span className="mock__pill mock__pill--ok">+18%</span>
    </div>
    <div className="mock__grid">
      <div>
        <span className="mock__k">Orders</span>
        <span className="mock__v">146</span>
      </div>
      <div>
        <span className="mock__k">Repeat buyers</span>
        <span className="mock__v mock__v--accent">28%</span>
      </div>
    </div>
    <div className="mock__bars">
      {[40, 55, 35, 70, 62, 88, 76].map((h, i) => (
        <span key={i} style={{ height: `${h}%` }} />
      ))}
    </div>
    <div className="mock__foot">Order #2391 · Emily W., London · shipped</div>
  </div>
);

export const AgentMock = ({ className = "" }) => (
  <div className={`mock mock--agent ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--agent">AI</span>
      <span className="mock__app">Sales agent · running</span>
      <span className="mock__pill mock__pill--ok">● live</span>
    </div>
    <ol className="mock__flow">
      <li>
        <i>1</i>
        <span>
          New WhatsApp lead: <b>Daniel Brooks</b>, Sydney
        </span>
      </li>
      <li>
        <i>2</i>
        <span>Qualified: budget fits, needs a mobile app</span>
      </li>
      <li>
        <i>3</i>
        <span>CRM updated, call booked with Priya</span>
      </li>
      <li className="is-now">
        <i>4</i>
        <span>Follow-up email drafted…</span>
      </li>
    </ol>
    <div className="mock__foot">42 leads handled today · 0 missed</div>
  </div>
);

export const ErpMock = ({ className = "" }) => (
  <div className={`mock mock--erp ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--erp">E</span>
      <span className="mock__app">ERP · Sales invoices</span>
      <span className="mock__pill">GST</span>
    </div>
    <ul className="mock__rows">
      <li>
        <span>Meenakshi Textiles, Erode</span>
        <b>₹1,24,800</b>
        <em className="ok">Paid</em>
      </li>
      <li>
        <span>Oliver &amp; Co., Manchester</span>
        <b>£3,420</b>
        <em>Due 12 Dec</em>
      </li>
      <li>
        <span>Kumar Agro Exports</span>
        <b>₹68,250</b>
        <em className="ok">Paid</em>
      </li>
    </ul>
    <div className="mock__foot">Stock low: cotton yarn 40s · reorder raised</div>
  </div>
);

export const IotMock = ({ className = "" }) => (
  <div className={`mock mock--iot ${className}`} aria-hidden="true">
    <div className="mock__head">
      <span className="mock__logo mock__logo--iot">◉</span>
      <span className="mock__app">Cold room 2 · Hosur</span>
      <span className="mock__pill mock__pill--warn">AI alert</span>
    </div>
    <div className="mock__grid">
      <div>
        <span className="mock__k">Temperature</span>
        <span className="mock__v">3.8 °C</span>
      </div>
      <div>
        <span className="mock__k">Compressor</span>
        <span className="mock__v mock__v--accent">Wear 78%</span>
      </div>
    </div>
    <svg className="mock__spark" viewBox="0 0 260 50" preserveAspectRatio="none">
      <polyline points="0,32 26,30 52,33 78,29 104,31 130,27 156,28 182,22 208,18 234,12 260,8" />
    </svg>
    <div className="mock__foot">Likely failure in ~6 days · technician Arjun notified</div>
  </div>
);
