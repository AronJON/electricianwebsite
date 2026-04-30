import { useState, useEffect } from "react";

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=Fraunces:ital,wght@0,700;0,800;1,700&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { overflow-x: clip; }
  body { overflow-x: clip; width: 100%; position: relative; }
  #root { overflow-x: clip; width: 100%; position: relative; }
  :root {
    --navy: #0f2035; --navy2: #1a3550; --gold: #ff6600; --gold2: #ff8533;
    --white: #ffffff; --off: #f7f8fc; --off2: #eef0f6;
    --text: #1a2535; --muted: #6b7a95; --light: #c8d0e0;
    --font-head: 'Fraunces', serif; --font-body: 'Plus Jakarta Sans', sans-serif;
    --radius: 10px; --shadow: 0 4px 24px rgba(15,32,53,0.10); --shadow-lg: 0 12px 48px rgba(15,32,53,0.16);
  }
  html { scroll-behavior: smooth; overflow-x: hidden; max-width: 100%; }
  body { font-family: var(--font-body); background: var(--white); color: var(--text); overflow-x: hidden; -webkit-font-smoothing: antialiased; max-width: 100vw; }
  a { text-decoration: none; color: inherit; }
  ul { list-style: none; }
  button { cursor: pointer; font-family: var(--font-body); }
  ::selection { background: #ff6600; color: var(--white); }
  ::-webkit-scrollbar { display: none; }
  * { scrollbar-width: none; }

  .btn { display: inline-flex; align-items: center; gap: 8px; padding: 13px 28px; border-radius: 6px; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; border: none; font-family: var(--font-body); white-space: nowrap; }
  .btn-primary { background: #ff6600; color: var(--white); }
  .btn-primary:hover { background: #ff7a1a; transform: translateY(-1px); box-shadow: 0 6px 20px rgba(255,102,0,0.35); }
  .btn-navy { background: var(--navy); color: var(--white); }
  .btn-navy:hover { background: var(--navy2); transform: translateY(-1px); }
  .btn-outline { background: transparent; color: var(--navy); border: 2px solid var(--navy); }
  .btn-outline:hover { background: var(--navy); color: var(--white); }
  .btn-outline-white { background: transparent; color: var(--white); border: 2px solid rgba(255,255,255,0.4); }
  .btn-outline-white:hover { background: rgba(255,255,255,0.12); border-color: rgba(255,255,255,0.7); }
  .btn-sm { padding: 9px 20px; font-size: 13px; }
  .btn-lg { padding: 16px 36px; font-size: 15px; }

  .wrap { max-width: 1200px; margin: 0 auto; padding: 0 32px; width: 100%; box-sizing: border-box; }
  .section-tag { display: inline-flex; align-items: center; gap: 8px; font-size: 12px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #ff6600; margin-bottom: 14px; }
  .section-tag::before { content: ''; display: block; width: 24px; height: 2px; background: #ff6600; border-radius: 1px; }
  .section-title { font-family: var(--font-head); font-size: clamp(28px, 4vw, 44px); color: var(--navy); line-height: 1.15; margin-bottom: 16px; }
  .section-sub { font-size: 16px; color: var(--muted); line-height: 1.75; max-width: 560px; }
  .text-gold { color: #ff6600; }

  .nav { position: fixed; top: 0; left: 0; right: 0; z-index: 900; transition: all 0.3s; overflow: hidden; width: 100%; }
  .nav.scrolled { background: var(--white); box-shadow: 0 1px 0 rgba(0,0,0,0.08), var(--shadow); }
  .nav-inner { max-width: 1200px; margin: 0 auto; padding: 0 32px; height: 74px; display: flex; align-items: center; gap: 40px; width: 100%; box-sizing: border-box; }
  .nav-links { display: flex; gap: 4px; flex: 1; justify-content: center; }
  .nav-link { padding: 8px 14px; font-size: 14px; font-weight: 500; color: rgba(255,255,255,0.85); border-radius: 6px; transition: all 0.2s; background: none; border: none; cursor: pointer; font-family: var(--font-body); }
  .nav.scrolled .nav-link { color: var(--muted); }
  .nav-link:hover { color: #ff6600; background: rgba(255,102,0,0.08); }
  .nav-link.active { color: #ff6600; font-weight: 600; }
  .nav-actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; }
  .nav-phone { display: flex; align-items: center; gap: 7px; font-size: 14px; font-weight: 600; color: rgba(255,255,255,0.9); text-decoration: none; transition: color 0.2s; }
  .nav.scrolled .nav-phone { color: var(--navy); }
  .nav-phone:hover { color: #ff6600; }
  .burger { display: none; flex-direction: column; gap: 5px; background: none; border: none; padding: 8px; margin-left: auto; cursor: pointer; }
  .burger span { display: block; width: 22px; height: 2px; background: var(--white); border-radius: 1px; transition: all 0.3s; transform-origin: center; }
  .nav.scrolled .burger span { background: var(--navy); }
  .burger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
  .burger.open span:nth-child(2) { opacity: 0; }
  .burger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
  .mobile-menu { position: fixed; inset: 0; z-index: 800; background: var(--white); display: flex; flex-direction: column; opacity: 0; pointer-events: none; transition: opacity 0.25s; padding-top: 90px; }
  .mobile-menu.open { opacity: 1; pointer-events: all; }
  .mobile-link { display: block; padding: 18px 32px; font-size: 22px; font-family: var(--font-head); color: var(--navy); border-bottom: 1px solid var(--off2); background: none; border-left: none; border-right: none; border-top: none; text-align: left; cursor: pointer; font-weight: 700; transition: color 0.2s; width: 100%; }
  .mobile-link:hover, .mobile-link.active { color: #ff6600; }
  .mobile-menu-bottom { padding: 28px 32px; display: flex; flex-direction: column; gap: 12px; }
  .mobile-menu-phone { font-size: 18px; font-weight: 700; color: var(--navy); text-decoration: none; }
  .mobile-menu-email { font-size: 14px; color: var(--muted); text-decoration: none; }
  @media (max-width: 960px) {
    .nav-links, .nav-actions { display: none !important; }
    .burger { display: flex !important; }
  }

  .hero { min-height: 100vh; background: linear-gradient(155deg, var(--navy) 0%, #0d2d4a 55%, #1a3d5c 100%); display: flex; flex-direction: column; position: relative; overflow: hidden; width: 100%; max-width: 100vw; }
  .hero-pattern { position: absolute; top: 0; left: 0; right: 0; bottom: 0; opacity: 0.04; overflow: hidden; background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
  .hero-accent { position: absolute; right: -100px; top: -100px; width: 500px; height: 500px; border-radius: 50%; background: radial-gradient(circle, rgba(255,102,0,0.12) 0%, transparent 65%); pointer-events: none; overflow: hidden; }
  .hero-body { flex: 1; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 400px); gap: 48px; align-items: center; padding: 130px 32px 80px; max-width: 1200px; margin: 0 auto; width: 100%; position: relative; z-index: 1; box-sizing: border-box; }
  .hero-tag { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,102,0,0.15); border: 1px solid rgba(255,102,0,0.3); border-radius: 100px; padding: 6px 14px; font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: #ff8533; margin-bottom: 24px; }
  .hero-tag-dot { width: 6px; height: 6px; border-radius: 50%; background: #ff6600; animation: blink 2s ease-in-out infinite; flex-shrink: 0; }
  @keyframes blink { 0%,100%{opacity:1;} 50%{opacity:0.3;} }
  .hero-title { font-family: var(--font-head); font-size: clamp(38px, 5.5vw, 64px); color: var(--white); line-height: 1.1; margin-bottom: 24px; }
  .hero-title em { font-style: italic; color: #ff8533; }
  .hero-desc { font-size: 17px; color: rgba(255,255,255,0.65); line-height: 1.78; margin-bottom: 36px; max-width: 500px; }
  .hero-btns { display: flex; gap: 14px; flex-wrap: wrap; margin-bottom: 40px; }
  .hero-trust { display: flex; flex-wrap: wrap; gap: 18px; }
  .hero-trust-item { display: flex; align-items: center; gap: 7px; font-size: 13px; color: rgba(255,255,255,0.5); font-weight: 500; }
  .hero-trust-item svg { color: #ff6600; flex-shrink: 0; }
  .hero-stats { display: grid; grid-template-columns: repeat(4,1fr); border-top: 1px solid rgba(255,255,255,0.08); position: relative; z-index: 1; width: 100%; box-sizing: border-box; overflow: hidden; }
  .hero-stat { padding: 28px 24px; text-align: center; border-right: 1px solid rgba(255,255,255,0.08); }
  .hero-stat:last-child { border-right: none; }
  .hero-stat-num { display: block; font-family: var(--font-head); font-size: clamp(26px,3vw,38px); color: #ff8533; line-height: 1; margin-bottom: 4px; }
  .hero-stat-label { display: block; font-size: 12px; color: rgba(255,255,255,0.4); letter-spacing: 0.05em; text-transform: uppercase; font-weight: 500; }

  .quote-card { background: var(--white); border-radius: 16px; box-shadow: var(--shadow-lg); overflow: hidden; min-width: 0; width: 100%; max-width: 100%; }
  .quote-card-head { background: var(--navy); padding: 22px 28px; }
  .quote-card-head h3 { font-family: var(--font-head); font-size: 22px; color: var(--white); margin-bottom: 3px; }
  .quote-card-head p { font-size: 13px; color: rgba(255,255,255,0.5); }
  .quote-card-body { padding: 24px 28px 28px; }
  .qf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
  .qf-field { margin-bottom: 14px; }
  .qf-field label { display: block; font-size: 12px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
  .qf-field input, .qf-field textarea, .qf-field select { width: 100%; padding: 10px 14px; border: 1.5px solid var(--off2); border-radius: 7px; font-family: var(--font-body); font-size: 14px; color: var(--text); background: var(--off); outline: none; transition: border-color 0.2s, background 0.2s; resize: none; }
  .qf-field input:focus, .qf-field textarea:focus, .qf-field select:focus { border-color: #ff6600; background: var(--white); }
  .qf-field input::placeholder, .qf-field textarea::placeholder { color: var(--light); }
  .qf-submit { width: 100%; padding: 13px; background: #ff6600; color: var(--white); font-weight: 700; font-size: 14px; border: none; border-radius: 7px; cursor: pointer; transition: background 0.2s, transform 0.15s; font-family: var(--font-body); margin-top: 4px; }
  .qf-submit:hover { background: #ff8533; transform: translateY(-1px); }
  .form-sent { padding: 40px 28px; text-align: center; }
  .form-sent-icon { width: 52px; height: 52px; background: #e8f8ef; color: #1e9a5a; border-radius: 50%; font-size: 22px; display: flex; align-items: center; justify-content: center; margin: 0 auto 16px; font-weight: 700; }
  .form-sent h3 { font-family: var(--font-head); font-size: 24px; color: var(--navy); margin-bottom: 6px; }
  .form-sent p { font-size: 14px; color: var(--muted); }

  .services-strip { background: var(--off); padding: 88px 0; }
  .services-strip-head { display: flex; justify-content: space-between; align-items: flex-end; margin-bottom: 48px; }
  .services-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
  .service-card { background: var(--white); border-radius: var(--radius); padding: 32px 28px; border: 1.5px solid var(--off2); transition: all 0.25s; cursor: pointer; position: relative; overflow: hidden; }
  .service-card::before { content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px; background: #ff6600; transform: scaleX(0); transition: transform 0.25s; transform-origin: left; }
  .service-card:hover { border-color: rgba(255,102,0,0.3); box-shadow: var(--shadow); transform: translateY(-4px); }
  .service-card:hover::before { transform: scaleX(1); }
  .service-icon { width: 52px; height: 52px; background: rgba(255,102,0,0.1); border-radius: 10px; display: flex; align-items: center; justify-content: center; color: #ff6600; margin-bottom: 20px; }
  .service-card h3 { font-family: var(--font-head); font-size: 22px; color: var(--navy); margin-bottom: 10px; }
  .service-card p { font-size: 14px; color: var(--muted); line-height: 1.7; margin-bottom: 18px; }
  .service-card-link { font-size: 13px; font-weight: 600; color: #ff6600; display: flex; align-items: center; gap: 4px; transition: gap 0.2s; }
  .service-card:hover .service-card-link { gap: 8px; }

  .why { padding: 96px 0; background: var(--white); }
  .why-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
  .why-img { background: linear-gradient(135deg, var(--navy) 0%, var(--navy2) 100%); border-radius: 16px; aspect-ratio: 4/3; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; }
  .why-img-pattern { position: absolute; inset: 0; opacity: 0.05; background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
  .why-img-content { position: relative; z-index: 1; text-align: center; padding: 40px; }
  .why-img-icon { font-size: 72px; margin-bottom: 16px; line-height: 1; }
  .why-img-stat { font-family: var(--font-head); font-size: 56px; color: #ff8533; line-height: 1; }
  .why-img-stat-label { font-size: 13px; color: rgba(255,255,255,0.5); margin-top: 6px; font-weight: 500; letter-spacing: 0.05em; text-transform: uppercase; }
  .why-badge { position: absolute; bottom: 24px; left: 24px; background: var(--white); border-radius: 10px; padding: 14px 18px; box-shadow: var(--shadow); display: flex; align-items: center; gap: 12px; }
  .why-badge-icon { width: 36px; height: 36px; background: rgba(255,102,0,0.12); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #ff6600; flex-shrink: 0; }
  .why-badge-text strong { display: block; font-size: 14px; font-weight: 700; color: var(--navy); }
  .why-badge-text span { font-size: 12px; color: var(--muted); }
  .why-items { display: flex; flex-direction: column; gap: 0; margin-top: 32px; }
  .why-item { display: flex; gap: 18px; padding: 22px 0; border-bottom: 1px solid var(--off2); align-items: flex-start; }
  .why-item:first-child { border-top: 1px solid var(--off2); }
  .why-item-num { width: 32px; height: 32px; background: rgba(255,102,0,0.1); border-radius: 8px; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #ff6600; flex-shrink: 0; margin-top: 2px; }
  .why-item-title { font-size: 16px; font-weight: 700; color: var(--navy); margin-bottom: 4px; }
  .why-item-desc { font-size: 14px; color: var(--muted); line-height: 1.65; }

  .testi { padding: 96px 0; background: var(--off); }
  .testi-head { text-align: center; margin-bottom: 52px; }
  .testi-head .section-sub { margin: 0 auto; }
  .testi-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; margin-bottom: 40px; }
  .testi-card { background: var(--white); border-radius: var(--radius); padding: 28px; border: 1.5px solid var(--off2); transition: box-shadow 0.2s, transform 0.2s; }
  .testi-card:hover { box-shadow: var(--shadow); transform: translateY(-3px); }
  .testi-stars { color: #ff6600; font-size: 14px; letter-spacing: 2px; margin-bottom: 14px; }
  .testi-quote { font-size: 15px; line-height: 1.78; color: var(--text); margin-bottom: 20px; font-style: italic; opacity: 0.85; }
  .testi-author { display: flex; align-items: center; gap: 12px; }
  .testi-avatar { width: 40px; height: 40px; border-radius: 50%; background: var(--navy); color: #ff8533; font-family: var(--font-head); font-size: 17px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
  .testi-name { font-size: 14px; font-weight: 700; color: var(--navy); }
  .testi-loc { font-size: 12px; color: var(--muted); }
  .testi-cta { text-align: center; }
  .testi-google { display: inline-flex; align-items: center; gap: 8px; background: var(--white); border: 1.5px solid var(--off2); border-radius: 8px; padding: 12px 22px; font-size: 14px; font-weight: 600; color: var(--navy); cursor: pointer; transition: all 0.2s; text-decoration: none; font-family: var(--font-body); }
  .testi-google:hover { border-color: #ff6600; color: #ff6600; box-shadow: var(--shadow); }

  .about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 72px; align-items: start; }
  .about-card { background: var(--navy); border-radius: 16px; padding: 40px; color: var(--white); }
  .about-card-top { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
  .about-card-avatar { width: 64px; height: 64px; border-radius: 50%; background: rgba(255,102,0,0.2); border: 2px solid #ff6600; display: flex; align-items: center; justify-content: center; font-family: var(--font-head); font-size: 26px; color: #ff8533; flex-shrink: 0; }
  .about-card-name { font-family: var(--font-head); font-size: 22px; color: var(--white); margin-bottom: 2px; }
  .about-card-role { font-size: 13px; color: rgba(255,255,255,0.5); }
  .about-card-bio { font-size: 14px; color: rgba(255,255,255,0.65); line-height: 1.8; margin-bottom: 24px; }
  .about-card-creds { display: flex; flex-direction: column; gap: 8px; }
  .about-card-cred { display: flex; align-items: center; gap: 8px; font-size: 13px; color: rgba(255,255,255,0.6); }
  .about-card-cred::before { content: '✓'; color: #ff6600; font-weight: 700; font-size: 12px; }
  .about-values { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-top: 32px; }
  .about-value { background: var(--off); border-radius: 10px; padding: 20px; border: 1.5px solid var(--off2); }
  .about-value-icon { font-size: 24px; margin-bottom: 10px; }
  .about-value h4 { font-size: 15px; font-weight: 700; color: var(--navy); margin-bottom: 4px; }
  .about-value p { font-size: 13px; color: var(--muted); line-height: 1.6; }

  .svc-page-list { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--off2); border: 1px solid var(--off2); border-radius: 12px; overflow: hidden; margin-top: 52px; }
  .svc-page-item { background: var(--white); padding: 28px 24px; transition: background 0.2s; }
  .svc-page-item:hover { background: var(--off); }
  .svc-page-item h3 { font-size: 16px; font-weight: 700; color: var(--navy); margin-bottom: 8px; }
  .svc-page-item:hover h3 { color: #ff6600; }
  .svc-page-item p { font-size: 13.5px; color: var(--muted); line-height: 1.65; }

  .gallery-filters { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 36px; }
  .gal-btn { padding: 8px 18px; border-radius: 6px; border: 1.5px solid var(--off2); background: var(--white); font-family: var(--font-body); font-size: 13px; font-weight: 600; color: var(--muted); cursor: pointer; transition: all 0.2s; }
  .gal-btn:hover { border-color: #ff6600; color: #ff6600; }
  .gal-btn.active { background: var(--navy); border-color: var(--navy); color: var(--white); }
  .gal-count { margin-left: auto; font-size: 13px; color: var(--muted); }
  .gal-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 20px; }
  .gal-card { border-radius: 12px; overflow: hidden; border: 1.5px solid var(--off2); background: var(--white); transition: all 0.2s; }
  .gal-card:hover { box-shadow: var(--shadow); transform: translateY(-3px); border-color: rgba(255,102,0,0.3); }
  .gal-img { aspect-ratio: 4/3; background: var(--off); position: relative; overflow: hidden; }
  .gal-placeholder { display: flex; flex-direction: column; align-items: center; gap: 8px; color: var(--light); font-size: 12px; font-weight: 500; }
  .gal-cat-tag { position: absolute; top: 12px; left: 12px; background: var(--navy); color: var(--white); font-size: 11px; font-weight: 600; padding: 4px 10px; border-radius: 4px; letter-spacing: 0.04em; }
  .gal-body { padding: 18px 20px; }
  .gal-loc { font-size: 11px; font-weight: 600; letter-spacing: 0.06em; text-transform: uppercase; color: #ff6600; margin-bottom: 6px; display: block; }
  .gal-title { font-size: 16px; font-weight: 700; color: var(--navy); margin-bottom: 6px; }
  .gal-desc { font-size: 13px; color: var(--muted); line-height: 1.6; }

  .contact-layout { display: grid; grid-template-columns: 400px 1fr; gap: 60px; align-items: start; }
  .contact-info-card { background: var(--navy); border-radius: 16px; padding: 36px; color: var(--white); }
  .contact-info-card h3 { font-family: var(--font-head); font-size: 26px; color: var(--white); margin-bottom: 6px; }
  .contact-info-card > p { font-size: 14px; color: rgba(255,255,255,0.55); margin-bottom: 28px; line-height: 1.65; }
  .contact-item { display: flex; align-items: flex-start; gap: 14px; margin-bottom: 20px; }
  .contact-item-icon { width: 38px; height: 38px; background: rgba(255,102,0,0.15); border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #ff6600; flex-shrink: 0; }
  .contact-item-label { font-size: 11px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 3px; display: block; }
  .contact-item-val { font-size: 14px; color: var(--white); font-weight: 500; display: block; }
  .contact-item-val a { color: #ff8533; text-decoration: none; }
  .contact-areas { margin-top: 28px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.08); }
  .contact-areas h4 { font-size: 12px; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: rgba(255,255,255,0.4); margin-bottom: 12px; }
  .contact-areas-chips { display: flex; flex-wrap: wrap; gap: 7px; }
  .area-chip { background: rgba(255,255,255,0.07); border: 1px solid rgba(255,255,255,0.1); border-radius: 4px; padding: 5px 11px; font-size: 12px; color: rgba(255,255,255,0.65); }
  .contact-form-card { background: var(--white); border-radius: 16px; border: 1.5px solid var(--off2); overflow: hidden; box-shadow: var(--shadow); }
  .contact-form-head { background: var(--off); padding: 22px 28px; border-bottom: 1px solid var(--off2); }
  .contact-form-head h3 { font-family: var(--font-head); font-size: 22px; color: var(--navy); margin-bottom: 2px; }
  .contact-form-head p { font-size: 13px; color: var(--muted); }
  .contact-form-body { padding: 28px; }
  .contact-sent { padding: 56px 28px; text-align: center; }
  .contact-sent-icon { font-size: 52px; margin-bottom: 16px; }
  .contact-sent h3 { font-family: var(--font-head); font-size: 28px; color: var(--navy); margin-bottom: 8px; }
  .contact-sent p { font-size: 15px; color: var(--muted); }

  .page-hero { padding: 130px 32px 72px; background: linear-gradient(155deg, var(--navy) 0%, #0d2d4a 100%); position: relative; overflow: hidden; width: 100%; max-width: 100vw; box-sizing: border-box; }
  .page-hero::before { content: ''; position: absolute; top: 0; left: 0; right: 0; bottom: 0; opacity: 0.04; overflow: hidden; background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
  .page-hero-inner { max-width: 1200px; margin: 0 auto; position: relative; z-index: 1; }
  .page-hero-tag { display: inline-flex; align-items: center; gap: 8px; background: rgba(255,102,0,0.15); border: 1px solid rgba(255,102,0,0.3); border-radius: 100px; padding: 5px 13px; font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: #ff8533; margin-bottom: 18px; }
  .page-hero-title { font-family: var(--font-head); font-size: clamp(36px, 5.5vw, 60px); color: var(--white); line-height: 1.08; margin-bottom: 16px; }
  .page-hero-sub { font-size: 16px; color: rgba(255,255,255,0.6); max-width: 520px; line-height: 1.7; }

  .cta-banner { background: linear-gradient(135deg, var(--navy) 0%, var(--navy2) 100%); padding: 72px 0; }
  .cta-banner-inner { display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap; }
  .cta-banner h2 { font-family: var(--font-head); font-size: clamp(26px, 3.5vw, 40px); color: var(--white); margin-bottom: 6px; }
  .cta-banner p { color: rgba(255,255,255,0.55); font-size: 15px; }
  .cta-banner-btns { display: flex; gap: 12px; flex-wrap: wrap; }

  .footer { background: var(--navy); color: rgba(255,255,255,0.7); }
  .footer-top { max-width: 1200px; margin: 0 auto; padding: 64px 32px 48px; display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 48px; }
  .footer-tagline { font-size: 14px; color: rgba(255,255,255,0.45); line-height: 1.7; margin: 16px 0 22px; max-width: 260px; }
  .footer-contacts { display: flex; flex-direction: column; gap: 10px; }
  .footer-contact { display: flex; align-items: center; gap: 8px; font-size: 14px; font-weight: 500; color: #ff8533; text-decoration: none; transition: opacity 0.2s; }
  .footer-contact:hover { opacity: 0.75; }
  .footer-col-title { font-size: 11px; font-weight: 700; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.35); margin-bottom: 18px; display: block; }
  .footer-links { display: flex; flex-direction: column; gap: 10px; }
  .footer-links button { background: none; border: none; font-family: var(--font-body); font-size: 14px; color: rgba(255,255,255,0.6); transition: color 0.2s; cursor: pointer; text-align: left; padding: 0; }
  .footer-links button:hover { color: #ff8533; }
  .footer-bottom { border-top: 1px solid rgba(255,255,255,0.07); padding: 20px 32px; max-width: 1200px; margin: 0 auto; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 8px; }
  .footer-bottom p { font-size: 12px; color: rgba(255,255,255,0.3); }

  @media (max-width: 1024px) {
    .hero-body { grid-template-columns: 1fr; padding-bottom: 48px; }
    .quote-card { max-width: 480px; }
    .why-inner { grid-template-columns: 1fr; gap: 48px; }
    .about-grid { grid-template-columns: 1fr; gap: 40px; }
    .contact-layout { grid-template-columns: 1fr; }
    .footer-top { grid-template-columns: 1fr 1fr; }
    .services-strip-head { flex-direction: column; align-items: flex-start; gap: 16px; }
    .testi-grid { grid-template-columns: repeat(2,1fr); }
    .hero-stats { grid-template-columns: repeat(2,1fr); }
  }
  @media (max-width: 768px) {
    .services-grid { grid-template-columns: 1fr; }
    .svc-page-list { grid-template-columns: repeat(2,1fr); }
    .gal-grid { grid-template-columns: repeat(2,1fr); }
    .testi-grid { grid-template-columns: 1fr; }
    .cta-banner-inner { flex-direction: column; text-align: center; }
    .cta-banner-btns { justify-content: center; }
    .about-values { grid-template-columns: 1fr; }
    .qf-row { grid-template-columns: 1fr; }
  }
  @media (max-width: 540px) {
    .wrap { padding: 0 20px; }
    .hero-body { padding: 110px 20px 48px; }
    .svc-page-list { grid-template-columns: 1fr; }
    .gal-grid { grid-template-columns: 1fr; }
    .footer-top { grid-template-columns: 1fr; padding: 48px 20px 36px; }
    .footer-bottom { padding: 16px 20px; flex-direction: column; }
    .hero-stats { grid-template-columns: 1fr 1fr; }
    .page-hero { padding: 120px 20px 56px; }
  }
`;

function useRouter() {
  const [page, setPage] = useState("home");
  const navigate = (p) => { setPage(p); window.scrollTo({ top: 0, behavior: "instant" }); };
  return { page, navigate };
}

function Counter({ end, suffix = "" }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    let v = 0;
    const step = Math.ceil(end / 60);
    const t = setInterval(() => {
      v += step;
      if (v >= end) { setN(end); clearInterval(t); }
      else setN(v);
    }, 25);
    return () => clearInterval(t);
  }, [end]);
  return <>{n.toLocaleString()}{suffix}</>;
}

function Logo({ light = false, onClick }) {
  const subCol = light ? "rgba(255,255,255,0.45)" : "#6b7a95";
  return (
    <svg onClick={onClick} style={{ cursor: "pointer" }} width="170" height="40" viewBox="0 0 170 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="PrimeVolt Electrical">
      <rect width="40" height="40" rx="8" fill="#ff6600" />
      <polygon points="24,5 13,22 20,22 16,35 27,18 20,18 24,5" fill="white" />
      <text x="48" y="17" fontFamily="'Fraunces',serif" fontWeight="800" fontSize="15" fill="#ff6600">PrimeVolt</text>
      <text x="48" y="32" fontFamily="'Plus Jakarta Sans',sans-serif" fontWeight="500" fontSize="10" fill={subCol} letterSpacing="1.5">ELECTRICAL</text>
    </svg>
  );
}

const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "residential", label: "Residential" },
  { id: "commercial", label: "Commercial" },
  { id: "tenant", label: "Tenant" },
  { id: "gallery", label: "Gallery" },
  { id: "contact", label: "Contact" },
];

function Navbar({ page, navigate }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);
  const go = (id) => { navigate(id); setOpen(false); };
  return (
    <>
      <nav className={`nav${scrolled ? " scrolled" : ""}`}>
        <div className="nav-inner">
          <Logo light={!scrolled} onClick={() => go("home")} />
          <ul className="nav-links">
            {NAV_LINKS.map(l => (
              <li key={l.id}>
                <button className={`nav-link${page === l.id ? " active" : ""}`} onClick={() => go(l.id)}>{l.label}</button>
              </li>
            ))}
          </ul>
          <div className="nav-actions">
            <a href="tel:+353851297218" className="nav-phone">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/></svg>
              085 129 7218
            </a>
            <button className="btn btn-primary btn-sm" onClick={() => go("contact")}>Get a Quote</button>
          </div>
          <button className={`burger${open ? " open" : ""}`} onClick={() => setOpen(!open)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </nav>
      <div className={`mobile-menu${open ? " open" : ""}`}>
        {NAV_LINKS.map(l => (
          <button key={l.id} className={`mobile-link${page === l.id ? " active" : ""}`} onClick={() => go(l.id)}>{l.label}</button>
        ))}
        <div className="mobile-menu-bottom">
          <a href="tel:+353851297218" className="mobile-menu-phone">085 129 7218</a>
          <a href="mailto:info@tradesite-pro.com" className="mobile-menu-email">info@tradesite-pro.com</a>
          <button className="btn btn-primary" style={{ marginTop: 8 }} onClick={() => go("contact")}>Get a Free Quote</button>
        </div>
      </div>
    </>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Logo light />
          <p className="footer-tagline">Dublin's trusted electrical contractor since 1999. Family-owned, fully certified, proud to serve our community.</p>
          <div className="footer-contacts">
            <a href="tel:+353851297218" className="footer-contact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/></svg>
              085 129 7218
            </a>
            <a href="mailto:info@tradesite-pro.com" className="footer-contact">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg>
              info@tradesite-pro.com
            </a>
          </div>
        </div>
        <div>
          <span className="footer-col-title">Services</span>
          <div className="footer-links">
            {["residential","commercial","tenant"].map(p => (
              <button key={p} onClick={() => navigate(p)}>{p.charAt(0).toUpperCase()+p.slice(1)} Services</button>
            ))}
            <button onClick={() => navigate("gallery")}>Our Work</button>
          </div>
        </div>
        <div>
          <span className="footer-col-title">Company</span>
          <div className="footer-links">
            <button onClick={() => navigate("about")}>About Us</button>
            <button onClick={() => navigate("contact")}>Contact</button>
            <a href="https://www.google.com/search?q=primevolt+electrical+dublin" target="_blank" rel="noreferrer" style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>Google Reviews</a>
          </div>
        </div>
        <div>
          <span className="footer-col-title">Service Areas</span>
          <div className="footer-links">
            {["Dublin","Wicklow","Kildare","Meath","Louth","Wexford","Kilkenny"].map(a => (
              <span key={a} style={{ fontSize: 14, color: "rgba(255,255,255,0.6)" }}>{a}</span>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} PrimeVolt Electrical Ltd. All rights reserved. Licensed & Insured · RECI Registered · ECAI Member</p>
        <p>Dublin, Ireland</p>
      </div>
    </footer>
  );
}

function PageHero({ tag, title, sub }) {
  return (
    <div className="page-hero">
      <div className="page-hero-inner">
        <div className="page-hero-tag">{tag}</div>
        <h1 className="page-hero-title">{title}</h1>
        {sub && <p className="page-hero-sub">{sub}</p>}
      </div>
    </div>
  );
}

function CTABanner({ title, sub, navigate }) {
  return (
    <div className="cta-banner">
      <div className="wrap cta-banner-inner">
        <div>
          <h2>{title}</h2>
          <p>{sub}</p>
        </div>
        <div className="cta-banner-btns">
          <button className="btn btn-primary btn-lg" onClick={() => navigate("contact")}>Get a Free Quote</button>
          <a href="tel:+353851297218" className="btn btn-outline-white btn-lg">085 129 7218</a>
        </div>
      </div>
    </div>
  );
}

function QuoteForm() {
  const [f, setF] = useState({ first:"",last:"",phone:"",email:"",type:"",msg:"" });
  const [sent, setSent] = useState(false);
  const ch = e => setF({ ...f, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); };
  if (sent) return (
    <div className="form-sent">
      <div className="form-sent-icon">✓</div>
      <h3>Message received!</h3>
      <p>We'll get back to you within a few hours during business hours.</p>
    </div>
  );
  return (
    <div className="quote-card-body">
      <form onSubmit={submit}>
        <div className="qf-row">
          <div className="qf-field"><label>First Name *</label><input name="first" placeholder="John" value={f.first} onChange={ch} required /></div>
          <div className="qf-field"><label>Last Name *</label><input name="last" placeholder="Smith" value={f.last} onChange={ch} required /></div>
        </div>
        <div className="qf-field"><label>Phone Number *</label><input name="phone" type="tel" placeholder="(587) 000-0000" value={f.phone} onChange={ch} required /></div>
        <div className="qf-field"><label>Email Address *</label><input name="email" type="email" placeholder="you@example.com" value={f.email} onChange={ch} required /></div>
        <div className="qf-field">
          <label>Service Type</label>
          <select name="type" value={f.type} onChange={ch}>
            <option value="">Select a service...</option>
            <option>Residential</option><option>Commercial</option><option>Tenant / Suite</option><option>Other</option>
          </select>
        </div>
        <div className="qf-field"><label>Tell us about your project *</label><textarea name="msg" rows={3} placeholder="Briefly describe what you need..." value={f.msg} onChange={ch} required /></div>
        <button type="submit" className="qf-submit">Request Free Quote →</button>
      </form>
    </div>
  );
}

const TESTIMONIALS = [
  { text: "Ron and his team did an outstanding job on our garage-to-studio conversion. Sub-panel, 220V outlets, ceiling fan, in-wall heaters — everything done cleanly and professionally.", name: "David M.", loc: "North Dublin", rating: 5 },
  { text: "I called PrimeVolt for my basement suite wiring and could not be happier. Fast, knowledgeable, and priced fairly. Ron suggested improvements I hadn't even thought of.", name: "Sandra K.", loc: "South Dublin", rating: 5 },
  { text: "Panel issue on a Friday morning — Ron was on-site by 10am and had everything sorted before noon. Exceptional service. Won't call anyone else.", name: "Marcus T.", loc: "Wicklow", rating: 5 },
];

function Home({ navigate }) {
  return (
    <div>
      <section className="hero">
        <div className="hero-pattern" />
        <div className="hero-accent" />
        <div className="hero-body">
          <div>
            <div className="hero-tag"><span className="hero-tag-dot" />Serving Dublin Since 1999</div>
            <h1 className="hero-title">Dublin's Most<br />Trusted <em>Electrical</em><br />Contractor</h1>
            <p className="hero-desc">PrimeVolt Electrical is a family-owned, fully certified electrical contractor serving residential and commercial clients across Dublin and surrounding counties.</p>
            <div className="hero-btns">
              <button className="btn btn-primary btn-lg" onClick={() => navigate("contact")}>Get a Free Quote →</button>
              <button className="btn btn-outline-white btn-lg" onClick={() => navigate("gallery")}>View Our Work</button>
            </div>
            <div className="hero-trust">
              {["Licensed & Insured","ECAI Member","Free Estimates","RECI Certified"].map(t => (
                <div className="hero-trust-item" key={t}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="quote-card">
            <div className="quote-card-head">
              <h3>Request a Free Quote</h3>
              <p>No obligation · Fast response</p>
            </div>
            <QuoteForm />
          </div>
        </div>
        <div className="hero-stats">
          <div className="hero-stat"><span className="hero-stat-num"><Counter end={25} suffix="+" /></span><span className="hero-stat-label">Years Experience</span></div>
          <div className="hero-stat"><span className="hero-stat-num"><Counter end={1200} suffix="+" /></span><span className="hero-stat-label">Projects Completed</span></div>
          <div className="hero-stat"><span className="hero-stat-num">5.0 ★</span><span className="hero-stat-label">Google Rating</span></div>
          <div className="hero-stat"><span className="hero-stat-num">100%</span><span className="hero-stat-label">Licensed & Insured</span></div>
        </div>
      </section>

      <section className="services-strip">
        <div className="wrap">
          <div className="services-strip-head">
            <div>
              <div className="section-tag">What We Do</div>
              <h2 className="section-title">Electrical Services Built Around You</h2>
            </div>
            <button className="btn btn-navy" onClick={() => navigate("contact")}>Get a Quote →</button>
          </div>
          <div className="services-grid">
            {[
              { page:"residential", icon:"home", title:"Residential Services", desc:"Panel upgrades, EV chargers, lighting, basement suites, renovations, and everything your home needs — done right." },
              { page:"commercial", icon:"building", title:"Commercial Services", desc:"Complete commercial electrical contracting for offices, retail, restaurants, and industrial spaces across Dublin." },
              { page:"tenant", icon:"key", title:"Tenant Services", desc:"Legal suite wiring, sub-metering, permit assistance, and electrical upgrades for landlords and tenants." },
            ].map(s => (
              <div key={s.page} className="service-card" onClick={() => navigate(s.page)}>
                <div className="service-icon">
                  {s.icon === "home" && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>}
                  {s.icon === "building" && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/></svg>}
                  {s.icon === "key" && <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><circle cx="7.5" cy="15.5" r="5.5"/><path d="M21 2l-9.6 9.6M15.5 7.5l3 3"/></svg>}
                </div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                <div className="service-card-link">Learn more <span>→</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="why">
        <div className="wrap why-inner">
          <div className="why-img">
            <div className="why-img-pattern" />
            <div className="why-img-content">
              <div style={{width:64,height:64,background:"rgba(255,102,0,0.15)",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff6600" strokeWidth="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg></div>
              <div className="why-img-stat"><Counter end={25} suffix="+" /></div>
              <div className="why-img-stat-label">Years of Expertise</div>
            </div>
            <div className="why-badge">
              <div className="why-badge-icon">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <div className="why-badge-text">
                <strong>Master Electrician</strong>
                <span>ECAI Certified</span>
              </div>
            </div>
          </div>
          <div>
            <div className="section-tag">Why PrimeVolt</div>
            <h2 className="section-title">Quality You Can Trust.<br /><span className="text-gold">Service You'll Remember.</span></h2>
            <p className="section-sub">Since 1999, PrimeVolt Electrical has built its reputation one job at a time — on honest pricing, clean workmanship, and treating every home like our own.</p>
            <div className="why-items">
              {[
                { n:1, title:"Certified Master Electrician", desc:"Ron PrimeVolt is a fully certified Master Electrician and proud ECAI member with over 30 years in the trade." },
                { n:2, title:"Transparent, Upfront Pricing", desc:"You'll always receive a detailed quote before we begin. No surprises, no hidden fees — ever." },
                { n:3, title:"Safety on Every Job", desc:"We pull proper permits, follow code, and get every inspection signed off. Safety is never negotiable." },
                { n:4, title:"Clean, Respectful Work", desc:"We treat your home like our own — arriving on time, working neatly, and cleaning up completely." },
              ].map(w => (
                <div className="why-item" key={w.n}>
                  <div className="why-item-num">{w.n}</div>
                  <div>
                    <div className="why-item-title">{w.title}</div>
                    <div className="why-item-desc">{w.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="testi">
        <div className="wrap">
          <div className="testi-head">
            <div className="section-tag">Client Reviews</div>
            <h2 className="section-title">What Our Customers Say</h2>
            <p className="section-sub">Don't just take our word for it — here's what Dublin homeowners and business owners have to say.</p>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t, i) => (
              <div className="testi-card" key={i}>
                <div className="testi-stars">{"★".repeat(t.rating)}</div>
                <p className="testi-quote">"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar">{t.name[0]}</div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-loc">{t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="testi-cta">
            <a href="https://www.google.com/search?q=primevolt+electrical+dublin+dublin" target="_blank" rel="noreferrer" className="testi-google">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.545 10.239v3.821h5.445c-.712 2.315-2.647 3.972-5.445 3.972a6.033 6.033 0 110-12.064c1.498 0 2.866.549 3.921 1.453l2.814-2.814A9.969 9.969 0 0012.545 2C7.021 2 2.543 6.477 2.543 12s4.478 10 10.002 10c8.396 0 10.249-7.85 9.426-11.748l-9.426-.013z"/></svg>
              Read All Google Reviews
            </a>
          </div>
        </div>
      </section>

      <CTABanner title="Ready to start your project?" sub="Contact us today for a free, no-obligation estimate. We respond fast." navigate={navigate} />
    </div>
  );
}

function About({ navigate }) {
  return (
    <div>
      <PageHero tag="Our Story" title="About PrimeVolt Electrical" sub="A family-owned Dublin electrical contractor with over 25 years of experience, built on trust, quality, and community." />
      <section style={{ padding:"88px 0", background:"var(--white)" }}>
        <div className="wrap about-grid">
          <div>
            <div className="section-tag">Who We Are</div>
            <h2 className="section-title">Dublin's Trusted <span className="text-gold">Electrical Contractor</span></h2>
            <p style={{ fontSize:16, color:"var(--muted)", lineHeight:1.8, marginBottom:16 }}>PrimeVolt Electrical has been proudly serving the local Dublin community since 1999. As a family-owned business, we are a full-service electrical contractor specializing in commercial and residential wiring.</p>
            <p style={{ fontSize:16, color:"var(--muted)", lineHeight:1.8, marginBottom:28 }}>Our team is made up of fully certified Master Electricians who are proud members of the Electrical Contractors Association of Ireland. With decades of experience, we help you take your ideas from concept to reality — safely and on budget.</p>
            <div className="about-values">
              {[
                { icon:"shield", title:"Safety First", desc:"Strict protocols on every job. All permits pulled, all inspections signed off." },
                { icon:"star", title:"Quality Work", desc:"Premium materials and proven techniques on every single installation." },
                { icon:"chat", title:"Clear Communication", desc:"Detailed quotes upfront. No surprises. Updates throughout the project." },
                { icon:"handshake", title:"Honest Pricing", desc:"Fair, transparent pricing on every project, no matter the size." },
              ].map(v => (
                <div className="about-value" key={v.title}>
                  <div style={{width:36,height:36,background:"rgba(255,102,0,0.1)",borderRadius:8,display:"flex",alignItems:"center",justifyContent:"center",marginBottom:10}}>
                  {v.icon==="shield" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6600" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>}
                  {v.icon==="star" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6600" strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>}
                  {v.icon==="chat" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6600" strokeWidth="2"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>}
                  {v.icon==="handshake" && <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ff6600" strokeWidth="2"><path d="M16 11l-4 4-2-2m-2 6H5a2 2 0 01-2-2V7a2 2 0 012-2h3m10 0h1a2 2 0 012 2v10a2 2 0 01-2 2h-1"/><path d="M10 3h4a2 2 0 012 2v3H8V5a2 2 0 012-2z"/></svg>}
                </div>
                  <h4>{v.title}</h4>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="about-card">
              <div className="about-card-top">
                <div className="about-card-avatar">R</div>
                <div>
                  <div className="about-card-name">Ron PrimeVolt</div>
                  <div className="about-card-role">Owner & Master Electrician</div>
                </div>
              </div>
              <p className="about-card-bio">With over 30 years in the electrical trade, Ron leads every project with the expertise and personal care your home or business deserves. He founded PrimeVolt Electrical because he believed Dublin deserved an electrician they could genuinely trust — one who shows up on time, does the work right, and stands behind it completely.</p>
              <div className="about-card-creds">
                {["30+ Years of Experience","Certified Master Electrician","ECAI Member #4821","Safe Electric Registered","RECI Certified & Fully Insured"].map(c => (
                  <div className="about-card-cred" key={c}>{c}</div>
                ))}
              </div>
            </div>
            <div style={{ marginTop:24, background:"var(--off)", borderRadius:12, padding:"24px 28px", border:"1.5px solid var(--off2)" }}>
              <div style={{ fontSize:13, fontWeight:700, letterSpacing:"0.08em", textTransform:"uppercase", color:"var(--muted)", marginBottom:14 }}>Service Areas</div>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {["Dublin City","Wicklow","Kildare","Meath","Louth","Wexford","Kilkenny","Bray","Naas","Drogheda","Arklow"].map(a => (
                  <span key={a} style={{ background:"var(--white)", border:"1.5px solid var(--off2)", borderRadius:6, padding:"5px 12px", fontSize:13, color:"var(--text)", fontWeight:500 }}>{a}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <CTABanner title="Let's work together" sub="Get a free, no-obligation estimate for your next project." navigate={navigate} />
    </div>
  );
}

function ServicePage({ tag, title, sub, intro, items, ctaTitle, ctaSub, navigate }) {
  return (
    <div>
      <PageHero tag={tag} title={title} sub={sub} />
      <section style={{ padding:"88px 0", background:"var(--white)" }}>
        <div className="wrap">
          <div className="section-tag">What We Offer</div>
          <h2 className="section-title">{title}</h2>
          <p className="section-sub">{intro}</p>
          <div className="svc-page-list">
            {items.map((s,i) => (
              <div className="svc-page-item" key={i}><h3>{s.title}</h3><p>{s.desc}</p></div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner title={ctaTitle} sub={ctaSub} navigate={navigate} />
    </div>
  );
}

function Residential({ navigate }) {
  return <ServicePage navigate={navigate} tag="Residential Services" title="Home Electrical Services"
    sub="From simple repairs to full renovations, we handle every residential electrical need safely and efficiently."
    intro="Whether it's a single outlet or a complete rewire, PrimeVolt works cleanly, explains everything, and gets it done right."
    ctaTitle="Need a residential electrician?" ctaSub="Call or email us for a free, no-obligation estimate."
    items={[
      { title:"Panel Upgrades & Replacements", desc:"Upgrade your electrical panel to safely handle modern power demands. Includes permit and inspection." },
      { title:"EV Charger Installation", desc:"Level 2 home EV charger installation for all major brands. Dedicated circuit included." },
      { title:"Lighting Design & Installation", desc:"Recessed lighting, fixtures, dimmers, smart lighting, and landscape lighting solutions." },
      { title:"New Circuit Installation", desc:"Additional circuits for appliances, home offices, workshops, hot tubs, and more." },
      { title:"Outlet & Switch Upgrades", desc:"GFCI outlets, USB outlets, smart switches, and full-home replacements." },
      { title:"Home Renovation Wiring", desc:"Complete electrical for kitchen, bathroom, basement, and whole-home renovations." },
      { title:"Basement Suite Wiring", desc:"Full electrical installation for legal suites — sub-panel, circuits, permits included." },
      { title:"Smoke & CO Detector Install", desc:"Hardwired, interconnected detectors installed to current Irish wiring regulations." },
      { title:"Electrical Inspections", desc:"Pre-purchase and insurance inspections with a written report provided." },
    ]}
  />;
}

function Commercial({ navigate }) {
  return <ServicePage navigate={navigate} tag="Commercial Services" title="Commercial Electrical Services"
    sub="Reliable, code-compliant commercial electrical work for Dublin businesses and developers."
    intro="From small fit-outs to large construction projects, we deliver quality commercial electrical work on time and on budget."
    ctaTitle="Have a commercial project?" ctaSub="Let's discuss your requirements and put together a detailed quote."
    items={[
      { title:"New Construction Wiring", desc:"Full electrical from pre-wire to final connection for new commercial builds." },
      { title:"Tenant Improvement Wiring", desc:"Electrical for office, retail, and industrial tenant improvements and fit-outs." },
      { title:"Lighting Systems", desc:"LED retrofits, emergency lighting, exterior lighting, and lighting control systems." },
      { title:"Panel & Service Work", desc:"Panel installations, upgrades, and service entrance work for commercial properties." },
      { title:"Code Compliance Upgrades", desc:"Bring your property up to current Irish electrical regulations." },
      { title:"Preventive Maintenance", desc:"Scheduled maintenance programs to reduce downtime and extend equipment life." },
      { title:"Data & Low Voltage Cabling", desc:"Network cabling, phone lines, and structured cabling for offices and businesses." },
      { title:"Emergency Service", desc:"Fast response to urgent electrical issues to minimize business downtime." },
      { title:"Power Quality Analysis", desc:"Diagnose and fix power quality issues causing equipment problems or failures." },
    ]}
  />;
}

function Tenant({ navigate }) {
  return <ServicePage navigate={navigate} tag="Tenant Services" title="Tenant & Suite Electrical"
    sub="Electrical services for landlords, property managers, and tenants across the Dublin area."
    intro="We make suite electrical simple — proper permits, code-compliant installations, and inspections handled for you."
    ctaTitle="Landlord or tenant?" ctaSub="Get in touch for a free estimate on your suite electrical project."
    items={[
      { title:"Suite Electrical Wiring", desc:"Full wiring for legal basement suites, garage suites, and secondary units." },
      { title:"Sub-Metering", desc:"Independent metering for each suite so landlords and tenants can track usage fairly." },
      { title:"Electrical Upgrades", desc:"Upgrade older suites to meet current Irish Electrical Code requirements." },
      { title:"Separate Service Installation", desc:"Independent electrical service for multi-family and secondary suite properties." },
      { title:"Permit Assistance", desc:"We handle all permits, drawings, and inspections for suite electrical work." },
      { title:"Tenant Improvements", desc:"Electrical modifications and upgrades for rental property improvements." },
    ]}
  />;
}

const PROJECTS = [
  { title:"Garage-to-Studio Conversion", cat:"Residential", loc:"North Dublin, 2023", desc:"New sub-panel, 110V and 220V outlets, lighting circuits, ceiling fan, in-wall heaters. Cable and LAN lines run throughout.", img:"https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=450&fit=crop" },
  { title:"Basement Legal Suite Wiring", cat:"Residential", loc:"South Dublin, 2023", desc:"Full legal suite electrical — sub-panel, bedroom circuits, bathroom GFCI, kitchen circuits, and entrance lighting.", img:"https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600&h=450&fit=crop" },
  { title:"Commercial Office Fit-Out", cat:"Commercial", loc:"Dublin City Centre, 2022", desc:"4,000 sq ft open-plan office: 48 data drops, LED lighting controls, dedicated server room circuits, emergency lighting.", img:"https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=450&fit=crop" },
  { title:"200A Panel Upgrade", cat:"Residential", loc:"West Dublin, 2022", desc:"Full panel replacement and 200A service upgrade on a 1970s home. New breakers, surge protection, passed final inspection.", img:"https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=450&fit=crop" },
  { title:"EV Charger Installation", cat:"Residential", loc:"Wicklow, 2023", desc:"Level 2 ChargePoint Home Flex installed in attached double garage. Dedicated 50A circuit from main panel.", img:"https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=600&h=450&fit=crop" },
  { title:"Retail Lighting Retrofit", cat:"Commercial", loc:"Kildare, 2022", desc:"2,200 sq ft LED retrofit replacing fluorescent fixtures. Lutron dimming controls and occupancy sensors installed.", img:"https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=600&h=450&fit=crop" },
  { title:"Kitchen Renovation Wiring", cat:"Residential", loc:"Meath, 2023", desc:"Dedicated appliance circuits, under-cabinet LED lighting, and island outlets for a complete kitchen renovation.", img:"https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600&h=450&fit=crop" },
  { title:"Rental Suite Sub-Metering", cat:"Tenant", loc:"South Dublin, 2023", desc:"Separate metering for a 4-unit rental property. Independent meters and service panels with code compliance certification.", img:"https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&h=450&fit=crop" },
  { title:"Acreage 400A Service Upgrade", cat:"Residential", loc:"Wexford, 2022", desc:"400A service upgrade with new meter base, main disconnect, and load center. Coordinated with ATCO Electric.", img:"https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=600&h=450&fit=crop" },
];

function Gallery({ navigate }) {
  const [active, setActive] = useState("All");
  const filtered = active === "All" ? PROJECTS : PROJECTS.filter(p => p.cat === active);
  return (
    <div>
      <PageHero tag="Our Work" title="Project Gallery" sub="A selection of recent residential, commercial, and tenant electrical projects across Dublin and area." />
      <section style={{ padding:"88px 0", background:"var(--white)" }}>
        <div className="wrap">
          <div className="gallery-filters">
            {["All","Residential","Commercial","Tenant"].map(c => (
              <button key={c} className={`gal-btn${active===c?" active":""}`} onClick={() => setActive(c)}>{c}</button>
            ))}
            <span className="gal-count">{filtered.length} project{filtered.length!==1?"s":""}</span>
          </div>
          <div className="gal-grid">
            {filtered.map((p,i) => (
              <div className="gal-card" key={i}>
                <div className="gal-img">
                  <img
                    src={p.img}
                    alt={p.title}
                    style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}
                    onError={e => { e.target.onerror=null; e.target.src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=600&h=450&fit=crop"; }}
                  />
                  <div className="gal-cat-tag">{p.cat}</div>
                </div>
                <div className="gal-body">
                  <span className="gal-loc">{p.loc}</span>
                  <h3 className="gal-title">{p.title}</h3>
                  <p className="gal-desc">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTABanner title="Like what you see?" sub="Contact us to discuss your project and get a free estimate." navigate={navigate} />
    </div>
  );
}

const AREAS = ["Dublin City","Wicklow","Kildare","Meath","Louth","Wexford","Kilkenny","Bray","Naas","Drogheda","Arklow"];

function Contact() {
  const [f, setF] = useState({ first:"",last:"",phone:"",email:"",service:"",msg:"" });
  const [sent, setSent] = useState(false);
  const ch = e => setF({ ...f, [e.target.name]: e.target.value });
  const submit = e => { e.preventDefault(); setSent(true); };
  return (
    <div>
      <PageHero tag="Contact" title="Get in Touch" sub="Free estimates. Fast responses. No obligation. We typically reply within a few hours on business days." />
      <section style={{ padding:"88px 0", background:"var(--off)" }}>
        <div className="wrap contact-layout">
          <div>
            <div className="contact-info-card">
              <h3>PrimeVolt Electrical</h3>
              <p>Serving Dublin and surrounding counties with quality electrical work since 1999.</p>
              <div className="contact-item">
                <div className="contact-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.01 1.18 2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/></svg></div>
                <div><span className="contact-item-label">Phone</span><span className="contact-item-val"><a href="tel:+353851297218">085 129 7218</a></span></div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 7l10 7 10-7"/></svg></div>
                <div><span className="contact-item-label">Email</span><span className="contact-item-val"><a href="mailto:info@tradesite-pro.com">info@tradesite-pro.com</a></span></div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div>
                <div>
                  <span className="contact-item-label">Business Hours</span>
                  <span className="contact-item-val">Mon – Fri: 7:00am – 6:00pm</span>
                  <span className="contact-item-val">Saturday: 8:00am – 4:00pm</span>
                </div>
              </div>
              <div className="contact-item">
                <div className="contact-item-icon"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                <div>
                  <span className="contact-item-label">Credentials</span>
                  <span className="contact-item-val">Licensed Master Electrician</span>
                  <span className="contact-item-val">ECAI Member · RECI Certified</span>
                </div>
              </div>
              <div className="contact-areas">
                <h4>Service Areas</h4>
                <div className="contact-areas-chips">
                  {AREAS.map(a => <span className="area-chip" key={a}>{a}</span>)}
                </div>
              </div>
            </div>
          </div>
          <div className="contact-form-card">
            {sent ? (
              <div className="contact-sent">
                <div className="contact-sent-icon" style={{width:64,height:64,background:"#e8f8ef",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",margin:"0 auto 16px"}}><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#1e9a5a" strokeWidth="2.5"><polyline points="20 6 9 17 4 12"/></svg></div>
                <h3>Message Sent!</h3>
                <p>We'll get back to you within a few hours during business hours. Thank you for reaching out!</p>
              </div>
            ) : (
              <>
                <div className="contact-form-head">
                  <h3>Request a Free Quote</h3>
                  <p>Fill out the form and we'll be in touch shortly.</p>
                </div>
                <div className="contact-form-body">
                  <form onSubmit={submit}>
                    <div className="qf-row">
                      <div className="qf-field"><label>First Name *</label><input name="first" placeholder="John" value={f.first} onChange={ch} required /></div>
                      <div className="qf-field"><label>Last Name *</label><input name="last" placeholder="Smith" value={f.last} onChange={ch} required /></div>
                    </div>
                    <div className="qf-field"><label>Phone Number *</label><input name="phone" type="tel" placeholder="(587) 000-0000" value={f.phone} onChange={ch} required /></div>
                    <div className="qf-field"><label>Email Address *</label><input name="email" type="email" placeholder="you@example.com" value={f.email} onChange={ch} required /></div>
                    <div className="qf-field">
                      <label>Service Type</label>
                      <select name="service" value={f.service} onChange={ch}>
                        <option value="">Select a service...</option>
                        <option>Residential</option><option>Commercial</option><option>Tenant / Suite</option><option>Other / Not Sure</option>
                      </select>
                    </div>
                    <div className="qf-field"><label>About Your Project *</label><textarea name="msg" rows={5} placeholder="Describe what you need. Include property type, location, and any relevant details..." value={f.msg} onChange={ch} required /></div>
                    <button type="submit" className="qf-submit">Send Message →</button>
                    <p style={{ fontSize:12, color:"var(--muted)", textAlign:"center", marginTop:10 }}>Free estimate · No obligation · Fast response</p>
                  </form>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function App() {
  const { page, navigate } = useRouter();
  useEffect(() => {
    const style = document.createElement("style");
    style.id = "pv-styles";
    style.textContent = CSS;
    document.head.appendChild(style);
    return () => { const s = document.getElementById("pv-styles"); if (s) s.remove(); };
  }, []);
  const pages = { home:Home, about:About, residential:Residential, commercial:Commercial, tenant:Tenant, gallery:Gallery, contact:Contact };
  const PageComponent = pages[page] || Home;
  return (
    <>
      <Navbar page={page} navigate={navigate} />
      <PageComponent navigate={navigate} />
      <Footer navigate={navigate} />
    </>
  );
}