import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowUp, Check, ChevronDown, ChevronUp, Eye, EyeOff, History, Lock, Plus, Redo2, RotateCcw, Rocket, Save, Trash2, TriangleAlert, Undo2,
} from 'lucide-react';
import VisualPreview from './VisualPreview.jsx';
import ElementBar from './ElementBar.jsx';
import { defaultFormConfig } from '../../data/formConfig.js';
import {
  ALWAYS_REQUIRED, CUSTOM_TYPES, DELIVERY_LIMITS, deliveryOf, FILE_TYPES, isEmail, isStartText, KEEP_DAYS, LANGUAGE_NAME_MAX, LIMITS, LOCKED_FIELDS, NEW_TEXTS, OTHER_LANGUAGE,
  SITE_LANGS, sanitizeFormConfig, STEP_LIMITS, TEXT_PATHS, textAt, textIn,
} from '../../data/formSchema.js';
import { CONTACT } from '../../config/contact.js';
import { LEGAL_INFO } from '../../data/legalInfo.js';
import { LANG_META } from '../../data/translations.js';
import { fill } from './i18n.js';

const NO_PLACEHOLDER = ['service', 'file', 'checkbox', 'language', 'select'];
const randomId = (prefix) => `${prefix}${Math.random().toString(36).slice(2, 8)}`;
const newOption = () => ({ id: randomId('o'), label: { ...NEW_TEXTS.option } });
// A new field added by the admin. Every language gets the start text in its own language
// (never the admin's language), and the language badges count it until it is rewritten.
function newCustomField(id, type) {
  return {
    id, type, builtin: false, width: 'full', required: false, show: 'both', hidden: false,
    label: { ...NEW_TEXTS.field }, placeholder: {}, help: {},
    ...(type === 'select' ? { options: [newOption()] } : {}),
  };
}
const slug = (name) => String(name).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '').slice(0, 20);

async function api(body) {
  const response = await fetch('/api/admin/cms-form', body
    ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }
    : undefined);
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw Object.assign(new Error(data.error || `HTTP ${response.status}`), { status: response.status, code: data.code, params: data.params });
  return data;
}

// Where a too-long text is, from the sanitizer's place code ("field:Name:label", "step:2:desc", …).
function whereText(where, t) {
  const [kind, ...rest] = where.split(':');
  const parts = { label: t.label, placeholder: t.placeholder, help: t.help };
  if (kind === 'field') return `${t.el.field} "${rest.slice(0, -1).join(':')}" · ${parts[rest.at(-1)] || rest.at(-1)}`;
  if (kind === 'option') return `${t.options} · "${rest.join(':')}"`;
  if (kind === 'language') return `${t.langName} · "${rest.join(':')}"`;
  if (kind === 'step') return `${t.el.step} ${rest[0]} · ${rest[1] === 'desc' ? t.stepDesc : t.stepLabel}`;
  if (kind === 'reply') return `${t.dReplyTitle} · ${rest[0] === 'text' ? t.dReplyText : t.dReplySubject}`;
  if (kind === 'text') return t.el[rest[0]] || t.textNames?.[rest[0]] || rest[0];
  return where;
}

// Counts texts a language still needs (shown as a badge per language): empty while German has
// one, or still a start text such as "New field".
function missingTexts(config, lang) {
  let missing = 0;
  const check = (map) => { if (map?.de && (!map[lang] || isStartText(map[lang]))) missing += 1; };
  Object.keys(TEXT_PATHS).forEach((path) => check(textAt(config, path)));
  (config.steps || []).forEach((step) => { check(step.label); check(step.desc); });
  config.fields.filter((field) => !field.hidden).forEach((field) => {
    check(field.label); check(field.placeholder); check(field.help);
    (field.options || []).forEach((option) => check(option.label));
  });
  config.languages.forEach((language) => check(language.name));
  return missing;
}

// `max` is the same length the server accepts (formSchema LIMITS / TEXT_PATHS), so a text can
// never be refused on saving; a counter shows up close to the limit.
function TextField({ label, map, lang, onChange, multiline, hint, rows = 3, max }) {
  const value = map?.[lang] || '';
  const fallback = lang !== 'de' ? map?.de || '' : '';
  const props = {
    value, dir: LANG_META[lang].dir, placeholder: fallback, className: 'np-input', maxLength: max,
    onChange: (e) => onChange({ ...(map || {}), [lang]: e.target.value }),
  };
  return (
    <label className="np-field">
      <span>{label}</span>
      {multiline ? <textarea rows={rows} {...props} /> : <input type="text" {...props} />}
      {max && value.length >= max * 0.8 && <small className={value.length >= max ? 'np-error' : undefined} dir="ltr">{value.length} / {max}</small>}
      {hint && <small>{hint}</small>}
    </label>
  );
}

function Segmented({ value, options, onChange, small }) {
  return (
    <div className={`np-seg${small ? ' np-seg--sm' : ''}`} role="group">
      {options.map(([key, label]) => (
        <button key={key} type="button" className={value === key ? 'is-active' : ''} aria-pressed={value === key} onClick={() => onChange(key)}>{label}</button>
      ))}
    </div>
  );
}

function FieldRow({ field, hiddenIn, index, count, lang, t, update, open, setOpen }) {
  const locked = LOCKED_FIELDS.includes(field.id);
  const name = textIn(field.label, lang) || t.types[field.type];
  const set = (fn) => update((config) => fn(config.fields[index]));
  const move = (delta) => update((config) => {
    const [item] = config.fields.splice(index, 1);
    config.fields.splice(index + delta, 0, item);
  });
  const remove = () => {
    if (!window.confirm(fill(t.confirmDeleteField, { name }))) return;
    update((config) => { config.fields.splice(index, 1); });
  };
  const canRequire = !['service', 'language', 'file'].includes(field.type) && !ALWAYS_REQUIRED.includes(field.id);

  return (
    <li className={`np-frow${field.hidden ? ' is-hidden' : ''}${open ? ' is-open' : ''}`} data-edit-key={`field:${field.id}`}>
      <div className="np-frow-main">
        <div className="np-frow-move">
          <button type="button" className="np-mini" onClick={() => move(-1)} disabled={index === 0} aria-label={t.moveUp} title={t.moveUp}><ArrowUp size={14} /></button>
          <button type="button" className="np-mini" onClick={() => move(1)} disabled={index === count - 1} aria-label={t.moveDown} title={t.moveDown}><ArrowDown size={14} /></button>
        </div>
        <button type="button" className="np-frow-name" onClick={() => setOpen(open ? null : field.id)} aria-expanded={open}>
          <strong dir="auto">{name}</strong>
          <span className="np-frow-meta">
            <em>{t.types[field.type]}</em>
            {field.width === 'half' && <em>{t.half}</em>}
            {field.required && <em>{t.required}</em>}
            {field.show !== 'both' && <em>{field.show === 'translation' ? t.showTranslation : t.showInterpreting}</em>}
            {field.hidden && <em className="is-warn">{t.hidden}</em>}
            {!field.hidden && hiddenIn?.length > 0 && <em className="is-warn">{fill(t.hiddenIn, { lang: hiddenIn.map((l) => l.toUpperCase()).join(', ') })}</em>}
          </span>
        </button>
        <div className="np-frow-tools">
          {locked && <span className="np-mini is-static" title={t.locked} aria-label={t.locked}><Lock size={14} /></span>}
          {field.builtin && !locked && (
            <button type="button" className="np-mini" onClick={() => set((f) => { f.hidden = !f.hidden; })} title={field.hidden ? t.unhide : t.hide} aria-label={field.hidden ? t.unhide : t.hide}>
              {field.hidden ? <Eye size={14} /> : <EyeOff size={14} />}
            </button>
          )}
          {!field.builtin && (
            <button type="button" className="np-mini is-danger" onClick={remove} title={t.delete} aria-label={t.delete}><Trash2 size={14} /></button>
          )}
          <button type="button" className="np-mini" onClick={() => setOpen(open ? null : field.id)} aria-label={open ? t.close : t.edit} title={open ? t.close : t.edit}>
            {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="np-frow-edit">
          <div className="np-frow-settings">
            {!field.builtin && (
              <label className="np-field np-field--inline">
                <span>{t.type}</span>
                <select className="np-input" value={field.type} onChange={(e) => set((f) => {
                  f.type = e.target.value;
                  if (f.type === 'select' && !f.options?.length) f.options = [newOption()];
                  if (f.type !== 'select') delete f.options;
                })}>
                  {CUSTOM_TYPES.map((type) => <option key={type} value={type}>{t.types[type]}</option>)}
                </select>
              </label>
            )}
            {field.type !== 'service' && (
              <div className="np-field np-field--inline">
                <span>{t.width}</span>
                <Segmented small value={field.width} options={[['half', t.half], ['full', t.full]]} onChange={(width) => set((f) => { f.width = width; })} />
              </div>
            )}
            {field.type !== 'service' && !LOCKED_FIELDS.includes(field.id) && (
              <label className="np-field np-field--inline">
                <span>{t.show}</span>
                <select className="np-input" value={field.show} onChange={(e) => set((f) => { f.show = e.target.value; })}>
                  <option value="both">{t.showBoth}</option>
                  <option value="translation">{t.showTranslation}</option>
                  <option value="interpreting">{t.showInterpreting}</option>
                </select>
              </label>
            )}
            {canRequire && (
              <div className="np-field np-field--inline">
                <span>{t.required}</span>
                <button type="button" role="switch" aria-checked={field.required} className={`np-switch${field.required ? ' is-on' : ''}`} onClick={() => set((f) => { f.required = !f.required; })}>
                  <i /> <span>{field.required ? t.on : t.off}</span>
                </button>
              </div>
            )}
          </div>

          {field.type !== 'service' && <TextField label={t.label} map={field.label} max={LIMITS.label} lang={lang} onChange={(label) => set((f) => { f.label = label; })} />}
          {field.type === 'service' && (
            <div className="np-grid2">
              <TextField label={t.label} map={field.label} max={LIMITS.label} lang={lang} onChange={(label) => set((f) => { f.label = label; })} />
              {field.options.map((option, i) => (
                <TextField key={option.id} label={`${t.serviceNames} · ${i + 1}`} map={option.label} max={LIMITS.label} lang={lang} onChange={(label) => set((f) => { f.options[i].label = label; })} />
              ))}
            </div>
          )}
          {!NO_PLACEHOLDER.includes(field.type) && (
            <TextField label={t.placeholder} map={field.placeholder} max={LIMITS.placeholder} lang={lang} onChange={(placeholder) => set((f) => { f.placeholder = placeholder; })} />
          )}
          {field.type === 'select' && (
            <>
              <TextField label={t.placeholder} map={field.placeholder} max={LIMITS.placeholder} lang={lang} onChange={(placeholder) => set((f) => { f.placeholder = placeholder; })} />
              <div className="np-options">
                <span className="np-options-title">{t.options}</span>
                {field.options.map((option, i) => (
                  <div key={option.id} className="np-option">
                    <input className="np-input" type="text" dir={LANG_META[lang].dir} value={option.label[lang] || ''} placeholder={lang !== 'de' ? option.label.de : ''} maxLength={LIMITS.label}
                      onChange={(e) => set((f) => { f.options[i].label = { ...f.options[i].label, [lang]: e.target.value }; })} aria-label={`${t.options} ${i + 1}`} />
                    <button type="button" className="np-mini" disabled={i === 0} onClick={() => set((f) => { const [o] = f.options.splice(i, 1); f.options.splice(i - 1, 0, o); })} aria-label={t.moveUp}><ArrowUp size={14} /></button>
                    <button type="button" className="np-mini" disabled={i === field.options.length - 1} onClick={() => set((f) => { const [o] = f.options.splice(i, 1); f.options.splice(i + 1, 0, o); })} aria-label={t.moveDown}><ArrowDown size={14} /></button>
                    <button type="button" className="np-mini is-danger" disabled={field.options.length === 1} onClick={() => set((f) => { f.options.splice(i, 1); })} aria-label={t.delete}><Trash2 size={14} /></button>
                  </div>
                ))}
                <button type="button" className="np-btn np-btn--ghost np-btn--sm" disabled={field.options.length >= LIMITS.options}
                  title={field.options.length >= LIMITS.options ? fill(t.limitReached, { max: LIMITS.options }) : undefined} onClick={() => set((f) => { f.options.push(newOption()); })}>
                  <Plus size={14} /> {t.addOption}
                </button>
              </div>
            </>
          )}
          {field.type !== 'service' && (
            <TextField label={t.help} map={field.help} max={LIMITS.help} lang={lang} onChange={(help) => set((f) => { f.help = help; })} multiline rows={2} />
          )}
          {locked && <p className="np-muted np-lockline"><Lock size={13} /> {t.locked}</p>}
        </div>
      )}
    </li>
  );
}

// Heading and steps of the "Ablauf & Kontakt" section above the form.
function SectionCard({ config, lang, t, update }) {
  const steps = config.steps || [];
  const moveStep = (i, delta) => update((c) => { const [step] = c.steps.splice(i, 1); c.steps.splice(i + delta, 0, step); });
  return (
    <section className="np-card" data-edit-key="section">
      <header className="np-card-head"><div><h2>{t.sectionTitle}</h2><p>{t.sectionSub}</p></div></header>
      <TextField label={t.sEyebrow} map={config.section?.eyebrow} max={TEXT_PATHS['section.eyebrow']} lang={lang} onChange={(v) => update((c) => { c.section = { ...c.section, eyebrow: v }; })} />
      <TextField label={t.sTitle} map={config.section?.title} max={TEXT_PATHS['section.title']} lang={lang} onChange={(v) => update((c) => { c.section = { ...c.section, title: v }; })} />
      <TextField label={t.sPageTitle} map={config.section?.pageTitle} max={TEXT_PATHS['section.pageTitle']} lang={lang} onChange={(v) => update((c) => { c.section = { ...c.section, pageTitle: v }; })} />
      <TextField label={t.sSub} map={config.section?.sub} max={TEXT_PATHS['section.sub']} lang={lang} onChange={(v) => update((c) => { c.section = { ...c.section, sub: v }; })} multiline rows={2} />
      <div className="np-options">
        <span className="np-options-title">{t.steps} · <span className="np-muted">{t.stepsHint}</span></span>
        {steps.map((step, i) => (
          <div key={step.id} className="np-step-edit" data-edit-key={`step:${step.id}`}>
            <span className="np-step-num">{String(i + 1).padStart(2, '0')}</span>
            <input className="np-input" type="text" dir={LANG_META[lang].dir} value={step.label[lang] || ''} placeholder={lang !== 'de' ? step.label.de : ''} maxLength={STEP_LIMITS.label} aria-label={`${t.stepLabel} ${i + 1}`}
              onChange={(e) => update((c) => { c.steps[i].label = { ...c.steps[i].label, [lang]: e.target.value }; })} />
            <input className="np-input" type="text" dir={LANG_META[lang].dir} value={step.desc[lang] || ''} placeholder={lang !== 'de' ? step.desc.de : t.stepDesc} maxLength={STEP_LIMITS.desc} aria-label={`${t.stepDesc} ${i + 1}`}
              onChange={(e) => update((c) => { c.steps[i].desc = { ...c.steps[i].desc, [lang]: e.target.value }; })} />
            <div className="np-step-tools">
              <button type="button" className="np-mini" disabled={i === 0} onClick={() => moveStep(i, -1)} aria-label={t.moveUp} title={t.moveUp}><ArrowUp size={14} /></button>
              <button type="button" className="np-mini" disabled={i === steps.length - 1} onClick={() => moveStep(i, 1)} aria-label={t.moveDown} title={t.moveDown}><ArrowDown size={14} /></button>
              <button type="button" className="np-mini is-danger" disabled={steps.length <= LIMITS.minSteps} onClick={() => update((c) => { c.steps.splice(i, 1); })} aria-label={t.delete} title={t.delete}><Trash2 size={14} /></button>
            </div>
          </div>
        ))}
        <button type="button" className="np-btn np-btn--ghost np-btn--sm" disabled={steps.length >= LIMITS.maxSteps}
          onClick={() => update((c) => { c.steps = [...(c.steps || []), { id: randomId('s'), label: { ...NEW_TEXTS.step }, desc: {} }]; })}>
          <Plus size={14} /> {t.addStep}
        </button>
      </div>
    </section>
  );
}

// Texts of the contact card next to the form. Phone, e-mail and address are shared site data,
// so they are shown here with a note instead of being editable.
function ContactSection({ config, lang, t, update }) {
  const contact = config.contact || {};
  const set = (prop) => (value) => update((c) => { c.contact = { ...c.contact, [prop]: value }; });
  return (
    <section className="np-card" data-edit-key="contact">
      <header className="np-card-head"><div><h2>{t.cardTitle}</h2><p>{t.cardSub}</p></div></header>
      <div className="np-grid2">
        <TextField label={t.ctTitle} map={contact.title} max={TEXT_PATHS['contact.title']} lang={lang} onChange={set('title')} />
        <TextField label={t.ctWhatsapp} map={contact.whatsapp} max={TEXT_PATHS['contact.whatsapp']} lang={lang} onChange={set('whatsapp')} />
      </div>
      <TextField label={t.ctSub} map={contact.sub} max={TEXT_PATHS['contact.sub']} lang={lang} onChange={set('sub')} multiline rows={2} />
      <div className="np-grid2">
        <TextField label={t.ctPhone} map={contact.phoneLabel} max={TEXT_PATHS['contact.phoneLabel']} lang={lang} onChange={set('phoneLabel')} />
        <TextField label={t.ctEmail} map={contact.emailLabel} max={TEXT_PATHS['contact.emailLabel']} lang={lang} onChange={set('emailLabel')} />
        <TextField label={t.ctHq} map={contact.hqLabel} max={TEXT_PATHS['contact.hqLabel']} lang={lang} onChange={set('hqLabel')} />
        <TextField label={t.ctHours} map={contact.hours} max={TEXT_PATHS['contact.hours']} lang={lang} onChange={set('hours')} />
      </div>
      <div className="np-notice np-shared" role="note">
        <TriangleAlert size={16} />
        <div>
          <strong>{t.sharedTitle}</strong>
          <p dir="ltr">{CONTACT.phones.map((p) => p.label).join(' · ')} · {CONTACT.email} · {LEGAL_INFO.street}, {LEGAL_INFO.postalCity}</p>
          <p>{t.sharedText}</p>
        </div>
      </div>
    </section>
  );
}

function FieldsSection({ config, lang, t, update, selectedKey, setSelectedKey }) {
  const open = selectedKey?.startsWith('field:') ? selectedKey.slice(6) : null;
  const setOpen = (id) => setSelectedKey(id ? `field:${id}` : null);
  const [adding, setAdding] = useState(false);
  const full = config.fields.length >= LIMITS.fields;
  const add = (type) => {
    if (full) return;
    const id = randomId('c_');
    update((next) => { next.fields.push(newCustomField(id, type)); });
    setAdding(false);
    setOpen(id);
  };
  return (
    <>
      <SectionCard config={config} lang={lang} t={t} update={update} />
      <ContactSection config={config} lang={lang} t={t} update={update} />
      <section className="np-card" data-edit-key="formtexts">
        <header className="np-card-head"><div><h2>{t.formTexts}</h2></div></header>
        <div className="np-grid2">
          <TextField label={t.fTitle} map={config.texts.title} max={TEXT_PATHS['texts.title']} lang={lang} onChange={(v) => update((c) => { c.texts.title = v; })} />
          <TextField label={t.fSubmit} map={config.texts.submit} max={TEXT_PATHS['texts.submit']} lang={lang} onChange={(v) => update((c) => { c.texts.submit = v; })} />
        </div>
        <TextField label={t.fSub} map={config.texts.sub} max={TEXT_PATHS['texts.sub']} lang={lang} onChange={(v) => update((c) => { c.texts.sub = v; })} />
      </section>
      <section className="np-card">
        <header className="np-card-head">
          <div><h2>{t.fieldsTitle}</h2><p>{t.fieldsSub}</p></div>
          <div className="np-addwrap">
            <button type="button" className="np-btn np-btn--sm" onClick={() => setAdding((a) => !a)} aria-expanded={adding} disabled={full}
              title={full ? fill(t.limitReached, { max: LIMITS.fields }) : undefined}><Plus size={15} /> {t.addField}</button>
            {adding && !full && (
              <div className="np-addmenu" role="menu">
                {CUSTOM_TYPES.map((type) => <button key={type} type="button" role="menuitem" onClick={() => add(type)}>{t.types[type]}</button>)}
              </div>
            )}
          </div>
        </header>
        <ul className="np-frows">
          {config.fields.map((field, index) => (
            <FieldRow key={field.id} field={field} hiddenIn={config.ui?.[`field:${field.id}`]?.hiddenIn} index={index} count={config.fields.length} lang={lang} t={t} update={update}
              open={open === field.id} setOpen={setOpen} />
          ))}
        </ul>
      </section>
    </>
  );
}

function LanguagesSection({ config, lang, t, update }) {
  const [newName, setNewName] = useState('');
  // A name that is already in the list (in any language) would add the same language twice.
  const typed = newName.trim().toLowerCase();
  const full = config.languages.length >= LIMITS.languages;
  const exists = Boolean(typed) && config.languages.some((language) => Object.values(language.name).some((value) => String(value).trim().toLowerCase() === typed));
  const add = (e) => {
    e.preventDefault();
    const name = newName.trim();
    if (!name || exists || full) return;
    const base = slug(name) || 'lang';
    let id = base;
    while (id === OTHER_LANGUAGE || config.languages.some((language) => language.id === id) || !/^[a-z]/.test(id)) id = `${/^[a-z]/.test(base) ? base : 'l'}${Math.random().toString(36).slice(2, 5)}`;
    update((c) => { c.languages.push({ id, name: { de: name, ...(lang !== 'de' ? { [lang]: name } : {}) }, source: true, target: true }); });
    setNewName('');
  };
  const nameOf = (language) => textIn(language.name, lang);
  return (
    <>
      <section className="np-card">
        <header className="np-card-head">
          <div><h2>{t.langTitle}</h2><p>{t.langSub}</p></div>
          <span className="np-chip">{fill(t.langCount, { n: config.languages.length })}</span>
        </header>
        <div className="np-grid2 np-langdefaults">
          <label className="np-field">
            <span>{t.preSource}</span>
            <select className="np-input" value={config.defaultSource} onChange={(e) => update((c) => { c.defaultSource = e.target.value; })}>
              {config.languages.filter((l) => l.source).map((l) => <option key={l.id} value={l.id}>{nameOf(l)}</option>)}
            </select>
          </label>
          <label className="np-field">
            <span>{t.preTarget}</span>
            <select className="np-input" value={config.defaultTarget} onChange={(e) => update((c) => { c.defaultTarget = e.target.value; })}>
              {config.languages.filter((l) => l.target).map((l) => <option key={l.id} value={l.id}>{nameOf(l)}</option>)}
            </select>
          </label>
        </div>
        <div className="np-langtable" role="table">
          <div className="np-langrow is-head" role="row">
            <span />
            <span role="columnheader">{t.langName}</span>
            <span role="columnheader">{t.source}</span>
            <span role="columnheader">{t.target}</span>
            <span />
          </div>
          {config.languages.map((language, i) => (
            <div key={language.id} className="np-langrow" role="row">
              <div className="np-frow-move">
                <button type="button" className="np-mini" disabled={i === 0} onClick={() => update((c) => { const [l] = c.languages.splice(i, 1); c.languages.splice(i - 1, 0, l); })} aria-label={t.moveUp}><ArrowUp size={14} /></button>
                <button type="button" className="np-mini" disabled={i === config.languages.length - 1} onClick={() => update((c) => { const [l] = c.languages.splice(i, 1); c.languages.splice(i + 1, 0, l); })} aria-label={t.moveDown}><ArrowDown size={14} /></button>
              </div>
              <input className="np-input" type="text" dir={LANG_META[lang].dir} value={language.name[lang] || ''} placeholder={lang !== 'de' ? language.name.de : ''} maxLength={LANGUAGE_NAME_MAX}
                aria-label={t.langName} onChange={(e) => update((c) => { c.languages[i].name = { ...c.languages[i].name, [lang]: e.target.value }; })} />
              <input type="checkbox" checked={language.source} aria-label={t.source} onChange={() => update((c) => {
                c.languages[i].source = !c.languages[i].source;
                if (!c.languages[i].source && c.defaultSource === language.id) c.defaultSource = c.languages.find((l) => l.source)?.id || OTHER_LANGUAGE;
              })} />
              <input type="checkbox" checked={language.target} aria-label={t.target} onChange={() => update((c) => {
                c.languages[i].target = !c.languages[i].target;
                if (!c.languages[i].target && c.defaultTarget === language.id) c.defaultTarget = c.languages.find((l) => l.target)?.id || OTHER_LANGUAGE;
              })} />
              <button type="button" className="np-mini is-danger" aria-label={t.delete} title={t.delete} onClick={() => {
                if (!window.confirm(fill(t.confirmDeleteLang, { name: nameOf(language) }))) return;
                update((c) => {
                  c.languages.splice(i, 1);
                  if (c.defaultSource === language.id) c.defaultSource = c.languages.find((l) => l.source)?.id || OTHER_LANGUAGE;
                  if (c.defaultTarget === language.id) c.defaultTarget = c.languages.find((l) => l.target)?.id || OTHER_LANGUAGE;
                });
              }}><Trash2 size={14} /></button>
            </div>
          ))}
        </div>
        <form className="np-addlang" onSubmit={add}>
          <input className="np-input" type="text" value={newName} onChange={(e) => setNewName(e.target.value)} placeholder={t.addLanguagePh} maxLength={LANGUAGE_NAME_MAX} dir="auto" />
          <button type="submit" className="np-btn np-btn--sm" disabled={!newName.trim() || exists || full}
            title={full ? fill(t.limitReached, { max: LIMITS.languages }) : undefined}><Plus size={15} /> {t.addLanguage}</button>
        </form>
        {exists && <p className="np-error np-note">{t.langExists}</p>}
      </section>
      <section className="np-card">
        <header className="np-card-head"><div><h2>{t.otherTitle}</h2></div></header>
        <div className="np-grid2">
          <TextField label={t.otherName} map={config.texts.otherName} max={TEXT_PATHS['texts.otherName']} lang={lang} onChange={(v) => update((c) => { c.texts.otherName = v; })} />
          <TextField label={t.otherLabel} map={config.texts.otherLabel} max={TEXT_PATHS['texts.otherLabel']} lang={lang} onChange={(v) => update((c) => { c.texts.otherLabel = v; })} />
        </div>
        <TextField label={t.otherPh} map={config.texts.otherPlaceholder} max={TEXT_PATHS['texts.otherPlaceholder']} lang={lang} onChange={(v) => update((c) => { c.texts.otherPlaceholder = v; })} />
      </section>
    </>
  );
}

function ConfirmationSection({ config, lang, t, update }) {
  const c = config.confirmation;
  const set = (key) => (value) => update((next) => { next.confirmation[key] = value; });
  return (
    <section className="np-card" data-edit-key="confirm">
      <header className="np-card-head"><div><h2>{t.confTitle}</h2><p>{t.confSub}</p></div></header>
      <TextField label={t.cTitle} map={c.title} max={TEXT_PATHS['confirmation.title']} lang={lang} onChange={set('title')} />
      <TextField label={t.cText} map={c.text} max={TEXT_PATHS['confirmation.text']} lang={lang} onChange={set('text')} multiline rows={4} hint={t.phoneHint} />
      <div className="np-grid2">
        <TextField label={t.cCall} map={c.call} max={TEXT_PATHS['confirmation.call']} lang={lang} onChange={set('call')} />
        <TextField label={t.cAgain} map={c.again} max={TEXT_PATHS['confirmation.again']} lang={lang} onChange={set('again')} />
      </div>
      <label className="np-field">
        <span>{t.cPhone}</span>
        <input className="np-input" type="tel" dir="ltr" value={c.phone} maxLength={40} onChange={(e) => update((next) => { next.confirmation.phone = e.target.value; })} />
      </label>
    </section>
  );
}

// Several e-mail addresses in one box (comma or new line). The typed text is kept while typing;
// the cleaned list goes to the settings, wrong addresses are listed under the box.
function EmailList({ label, hint, value, onChange }) {
  const [raw, setRaw] = useState(value.join(', '));
  const parse = (text) => text.split(/[\s,;]+/).map((item) => item.trim()).filter(Boolean);
  useEffect(() => {
    if (parse(raw).join(',') !== value.join(',')) setRaw(value.join(', '));
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps -- only outside changes (undo, load) reset the text
  const invalid = parse(raw).filter((item) => !isEmail(item));
  return (
    <label className="np-field">
      <span>{label}</span>
      <input className="np-input" type="text" dir="ltr" value={raw} placeholder="name@noon-sprachdienst.de"
        onChange={(e) => { setRaw(e.target.value); onChange(parse(e.target.value)); }} />
      {invalid.length > 0 ? <small className="np-error">{invalid.join(', ')}</small> : hint && <small>{hint}</small>}
    </label>
  );
}

// What happens after a request is sent: who gets it, the e-mail, the confirmation to the customer,
// upload limits and how long requests are listed. Secrets and technical limits stay on the server
// (shown at the end so the client knows what needs a developer).
function SettingsSection({ config, lang, t, update }) {
  const d = deliveryOf(config);
  const set = (fn) => update((c) => { c.delivery = deliveryOf(c); fn(c.delivery); });
  const reply = d.autoReply;
  return (
    <>
      <section className="np-card" data-edit-key="delivery">
        <header className="np-card-head"><div><h2>{t.dTitle}</h2><p>{t.dSub}</p></div></header>
        <div className="np-grid2">
          <EmailList label={t.dToTranslation} hint={fill(t.dStandard, { email: 'uebersetzung@noon-sprachdienst.de' })} value={d.to.translation}
            onChange={(list) => set((x) => { x.to = { ...x.to, translation: list }; })} />
          <EmailList label={t.dToInterpreting} hint={fill(t.dStandard, { email: 'info@noon-sprachdienst.de' })} value={d.to.interpreting}
            onChange={(list) => set((x) => { x.to = { ...x.to, interpreting: list }; })} />
        </div>
        <EmailList label={t.dCc} hint={t.dCcHint} value={d.cc} onChange={(list) => set((x) => { x.cc = list; })} />
        <div className="np-grid2">
          <label className="np-field">
            <span>{t.dSubject}</span>
            <input className="np-input" type="text" value={d.subject} maxLength={DELIVERY_LIMITS.subject} placeholder="Neue Website-Anfrage: {service} – {name}"
              onChange={(e) => set((x) => { x.subject = e.target.value; })} />
            <small>{t.dSubjectHint}</small>
          </label>
          <label className="np-field">
            <span>{t.dSender}</span>
            <input className="np-input" type="text" value={d.senderName} maxLength={DELIVERY_LIMITS.senderName} placeholder="NOON Website Anfrage"
              onChange={(e) => set((x) => { x.senderName = e.target.value; })} />
          </label>
        </div>
      </section>

      <section className="np-card">
        <header className="np-card-head">
          <div><h2>{t.dReplyTitle}</h2><p>{t.dReplySub}</p></div>
          <button type="button" role="switch" aria-checked={reply.enabled} className={`np-switch${reply.enabled ? ' is-on' : ''}`}
            onClick={() => set((x) => { x.autoReply = { ...x.autoReply, enabled: !x.autoReply.enabled }; })}>
            <i /> <span>{reply.enabled ? t.on : t.off}</span>
          </button>
        </header>
        <TextField label={t.dReplySubject} map={reply.subject} max={DELIVERY_LIMITS.subject} lang={lang}
          onChange={(map) => set((x) => { x.autoReply = { ...x.autoReply, subject: map }; })} />
        <TextField label={t.dReplyText} map={reply.text} max={DELIVERY_LIMITS.replyText} lang={lang} multiline rows={5}
          onChange={(map) => set((x) => { x.autoReply = { ...x.autoReply, text: map }; })}
          hint={fill(t.dReplyHint, { title: textIn(config.confirmation.title, lang) })} />
      </section>

      <section className="np-card">
        <header className="np-card-head"><div><h2>{t.dFilesTitle}</h2><p>{t.dFilesSub}</p></div></header>
        <div className="np-grid2">
          <label className="np-field">
            <span>{t.dMaxFiles}</span>
            <input className="np-input" type="number" min={1} max={DELIVERY_LIMITS.maxFiles} value={d.maxFiles}
              onChange={(e) => set((x) => { x.maxFiles = Math.min(DELIVERY_LIMITS.maxFiles, Math.max(1, Number(e.target.value) || 1)); })} />
            <small>{fill(t.dMax, { n: DELIVERY_LIMITS.maxFiles })}</small>
          </label>
          <label className="np-field">
            <span>{t.dMaxMb}</span>
            <input className="np-input" type="number" min={1} max={DELIVERY_LIMITS.maxFileMb} value={d.maxFileMb}
              onChange={(e) => set((x) => { x.maxFileMb = Math.min(DELIVERY_LIMITS.maxFileMb, Math.max(1, Number(e.target.value) || 1)); })} />
            <small>{fill(t.dMax, { n: `${DELIVERY_LIMITS.maxFileMb} MB` })}</small>
          </label>
        </div>
        <div className="np-field">
          <span>{t.dTypes}</span>
          <div className="np-checks">
            {Object.keys(FILE_TYPES).map((type) => (
              <label key={type} className="np-check">
                <input type="checkbox" checked={d.fileTypes.includes(type)} disabled={d.fileTypes.length === 1 && d.fileTypes.includes(type)}
                  onChange={() => set((x) => { x.fileTypes = x.fileTypes.includes(type) ? x.fileTypes.filter((v) => v !== type) : Object.keys(FILE_TYPES).filter((v) => v === type || x.fileTypes.includes(v)); })} />
                {t.dType[type]}
              </label>
            ))}
          </div>
        </div>
        <p className="np-muted np-note">{t.dFilesNote}</p>
        <div className="np-field np-field--inline">
          <span>{t.dKeep}</span>
          <Segmented small value={String(d.keepDays)} options={KEEP_DAYS.map((n) => [String(n), fill(t.dDays, { n })])} onChange={(v) => set((x) => { x.keepDays = Number(v); })} />
        </div>
      </section>

      <section className="np-card">
        <header className="np-card-head"><div><h2>{t.dServerTitle}</h2><p>{t.dServerSub}</p></div></header>
        <ul className="np-server-list">
          {t.dServerItems.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>
    </>
  );
}

function HistorySection({ history, published, t, locale, onLoadVersion, onLoadDefault }) {
  return (
    <>
      <section className="np-card">
        <header className="np-card-head"><div><h2>{t.histTitle}</h2><p>{t.histSub}</p></div></header>
        {history.length ? (
          <ul className="np-history">
            {history.map((item) => (
              <li key={item.rev}>
                <History size={15} />
                <span><strong>v{item.rev}</strong> · {new Date(item.publishedAt).toLocaleString(locale)}</span>
                {published?.rev === item.rev
                  ? <span className="np-chip np-chip--live"><Check size={12} /> {t.current}</span>
                  : <button type="button" className="np-btn np-btn--ghost np-btn--sm" onClick={() => onLoadVersion(item.rev)}><Undo2 size={14} /> {t.load}</button>}
              </li>
            ))}
          </ul>
        ) : <p className="np-muted">{t.histEmpty}</p>}
      </section>
      <section className="np-card">
        <header className="np-card-head"><div><h2>{t.resetTitle}</h2><p>{t.resetText}</p></div></header>
        <button type="button" className="np-btn np-btn--ghost" onClick={onLoadDefault}><RotateCcw size={15} /> {t.resetBtn}</button>
      </section>
    </>
  );
}

export default function FormEditor({ t, locale, onDirtyChange }) {
  const [state, setState] = useState({ loading: true });
  const [config, setConfig] = useState(null);
  const [baseline, setBaseline] = useState('');
  const [lang, setLang] = useState('de');
  const [section, setSection] = useState('fields');
  const [previewMode, setPreviewMode] = useState('form');
  const [busy, setBusy] = useState('');
  const [message, setMessage] = useState(null);
  const [selectedKey, setSelectedKey] = useState(null);
  // Hide and style changes go to all languages or only the one being edited.
  const [scope, setScope] = useState('all');
  const [tool, setTool] = useState('edit');
  // Preview width (desktop / tablet / phone) and full-screen editing (panel hidden, toolbar floats).
  const [device, setDevice] = useState('desktop');
  const [wide, setWide] = useState(false);
  const [flash, setFlash] = useState(null);
  const messageRef = useRef(null);
  // Undo / redo: earlier states of the form in this editing session. Quick edits in a row
  // (typing a word) are grouped into one step.
  const configRef = useRef(null);
  configRef.current = config;
  const historyRef = useRef({ undo: [], redo: [], last: 0 });
  const [, setHistoryTick] = useState(0);
  const resetHistory = () => { historyRef.current = { undo: [], redo: [], last: 0 }; setHistoryTick((n) => n + 1); };
  const remember = (previous) => {
    const h = historyRef.current;
    const now = Date.now();
    if (previous && now - h.last > 700) {
      h.undo.push(previous);
      if (h.undo.length > 80) h.undo.shift();
    }
    h.last = now;
    h.redo = [];
    setHistoryTick((n) => n + 1);
  };
  // Changes the form and keeps the previous state for undo.
  const change = (next) => {
    remember(configRef.current);
    configRef.current = next;
    setConfig(next);
  };
  const stepHistory = (from, to) => {
    const h = historyRef.current;
    if (!h[from].length) return;
    h[to].push(configRef.current);
    const target = h[from].pop();
    h.last = 0;
    configRef.current = target;
    setConfig(target);
    setHistoryTick((n) => n + 1);
  };
  const undo = () => stepHistory('undo', 'redo');
  const redo = () => stepHistory('redo', 'undo');

  const load = async () => {
    setState({ loading: true });
    setMessage(null);
    try {
      const data = await api();
      const start = structuredClone(data.draft?.config || data.published?.config || defaultFormConfig());
      // Settings saved before the section heading and steps were editable get the built-in ones.
      const builtIn = defaultFormConfig();
      if (!start.section) start.section = builtIn.section;
      if (!start.section.pageTitle) start.section.pageTitle = builtIn.section.pageTitle;
      if (!start.steps?.length) start.steps = builtIn.steps;
      if (!start.contact) start.contact = builtIn.contact;
      if (!start.delivery) start.delivery = builtIn.delivery;
      setConfig(start);
      setBaseline(JSON.stringify(start));
      resetHistory();
      setState({ published: data.published, draft: data.draft, history: data.history || [] });
    } catch {
      setState({ error: true });
    }
  };
  useEffect(() => { load(); }, []);

  const dirty = Boolean(config) && JSON.stringify(config) !== baseline;
  useEffect(() => { onDirtyChange?.(dirty); }, [dirty, onDirtyChange]);
  useEffect(() => {
    if (!dirty) return undefined;
    const warn = (e) => { e.preventDefault(); e.returnValue = ''; };
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);
  useEffect(() => { if (message) messageRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }, [message]);
  // A click in the preview selects the element: open its settings and bring them into view.
  // Preview keys are per element ("section.title", "confirm.call"); the panel has one card per group.
  const select = (key) => {
    setSelectedKey(key);
    if (!key) return;
    const panelKey = key.startsWith('section.') || key === 'steps' ? 'section'
      : key.startsWith('form.') || key === 'submit' ? 'formtexts'
        : key.startsWith('contact.') ? 'contact'
          : key.startsWith('confirm') ? 'confirm' : key;
    if (panelKey === 'confirm') setSection('confirmation');
    else if (section !== 'fields') setSection('fields');
    setFlash({ key: panelKey, at: Date.now() });
  };
  useEffect(() => {
    if (!flash) return undefined;
    const el = document.querySelector(`[data-edit-key="${flash.key}"]`);
    if (!el) return undefined;
    el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    el.classList.add('is-flash');
    const timer = setTimeout(() => el.classList.remove('is-flash'), 1200);
    return () => { clearTimeout(timer); el.classList.remove('is-flash'); };
  }, [flash]);
  const insertField = (afterId, type) => {
    const id = randomId('c_');
    update((next) => { next.fields.splice(next.fields.findIndex((f) => f.id === afterId) + 1, 0, newCustomField(id, type)); });
    select(`field:${id}`);
  };
  const deleteField = (id) => {
    const field = config.fields.find((f) => f.id === id);
    if (!field || field.builtin || !window.confirm(fill(t.confirmDeleteField, { name: textIn(field.label, lang) || t.types[field.type] }))) return;
    update((next) => { next.fields = next.fields.filter((f) => f.id !== id); });
    if (selectedKey === `field:${id}`) setSelectedKey(null);
  };

  // Switching the preview between form and message opens the matching settings.
  const showPreview = (next) => {
    setPreviewMode(next);
    if (next === 'done') setSection('confirmation');
    else if (section === 'confirmation') setSection('fields');
  };

  // The confirmation section previews the message, the other sections the form.
  useEffect(() => { setPreviewMode(section === 'confirmation' ? 'done' : 'form'); }, [section]);

  const update = (fn) => {
    const next = structuredClone(configRef.current);
    fn(next);
    change(next);
  };
  // Ctrl+Z / Ctrl+Shift+Z / Ctrl+Y (⌘ on Mac). Inside a text box the browser's own undo for that box is used.
  useEffect(() => {
    const onKey = (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key !== 'z' && key !== 'y') return;
      const el = e.target;
      if (el?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(el?.tagName)) return;
      e.preventDefault();
      if (key === 'y' || e.shiftKey) redo(); else undo();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });
  const missing = useMemo(() => (config ? Object.fromEntries(SITE_LANGS.map((l) => [l, missingTexts(config, l)])) : {}), [config]);

  // A refusal from sanitizeFormConfig (here or on the server) in the admin's language, with the
  // names the client sees. Unknown errors (network, server) keep their own message.
  const describe = (error) => {
    const template = error.code && t.saveErrors[error.code];
    if (!template) return error.message;
    const params = { ...error.params };
    const field = config.fields.find((f) => f.id === params.field);
    if (field) params.field = textIn(field.label, lang) || `${t.types[field.type]} ${config.fields.indexOf(field) + 1}`;
    if (params.list) params.list = { translation: t.dToTranslation, interpreting: t.dToInterpreting, copy: t.dCc }[params.list] || params.list;
    if (params.where) params.where = whereText(params.where, t);
    return fill(template, params);
  };
  const fail = (error) => {
    if (error.status === 409) setMessage({ tone: 'warn', text: t.conflict, conflict: true });
    else setMessage({ tone: 'warn', text: fill(t.saveFailed, { error: describe(error) }) });
  };
  const validate = () => {
    try {
      sanitizeFormConfig(config);
      return true;
    } catch (error) {
      setMessage({ tone: 'warn', text: fill(t.saveFailed, { error: describe(error) }) });
      return false;
    }
  };
  // After a conflict: take the latest revisions from the server but keep the edits on screen,
  // so the next save or publish replaces the other version on purpose.
  const keepMine = async () => {
    try {
      const data = await api();
      setState((s) => ({ ...s, published: data.published, draft: data.draft, history: data.history || [] }));
      setMessage({ tone: 'info', text: t.keptMine });
    } catch (error) { fail(error); }
  };

  const saveDraft = async () => {
    if (!validate()) return;
    setBusy('save');
    try {
      const data = await api({ action: 'save', config, draftRev: state.draft?.rev || 0 });
      setState((s) => ({ ...s, draft: data.draft }));
      setConfig(data.draft.config);
      setBaseline(JSON.stringify(data.draft.config));
      setMessage({ tone: 'good', text: t.savedOk });
    } catch (error) { fail(error); } finally { setBusy(''); }
  };
  const publish = async () => {
    if (!validate() || !window.confirm(t.confirmPublish)) return;
    setBusy('publish');
    try {
      const data = await api({ action: 'publish', config, publishedRev: state.published?.rev || 0 });
      setState((s) => ({ ...s, published: data.published, draft: null, history: data.history }));
      setConfig(data.published.config);
      setBaseline(JSON.stringify(data.published.config));
      setMessage({ tone: 'good', text: t.publishedOk });
    } catch (error) { fail(error); } finally { setBusy(''); }
  };
  const discard = async () => {
    if (!window.confirm(t.confirmDiscard)) return;
    setBusy('discard');
    try {
      await api({ action: 'discard' });
      const live = state.published?.config || defaultFormConfig();
      setState((s) => ({ ...s, draft: null }));
      setConfig(live);
      setBaseline(JSON.stringify(live));
      resetHistory();
      setMessage({ tone: 'good', text: t.discarded });
    } catch (error) { fail(error); } finally { setBusy(''); }
  };
  const loadVersion = async (rev) => {
    try {
      const data = await api({ action: 'version', rev });
      change(data.version.config);
      setSection('fields');
      setMessage({ tone: 'info', text: fill(t.loadedVersion, { rev }) });
    } catch (error) { fail(error); }
  };
  const loadDefault = () => {
    change(defaultFormConfig());
    setSection('fields');
    setMessage({ tone: 'info', text: t.loadedDefault });
  };

  if (state.loading) return <div className="np-card"><p className="np-muted">{t.checking}</p></div>;
  if (state.error || !config) {
    return (
      <div className="np-notice np-notice--warn np-cms-msg">
        <TriangleAlert size={16} /> <span>{t.loadFailed}</span>
        <button type="button" className="np-btn np-btn--sm" onClick={load}>{t.reload}</button>
      </div>
    );
  }

  const status = dirty ? t.statusDirty
    : state.draft ? fill(t.statusDraft, { date: new Date(state.draft.savedAt).toLocaleString(locale) })
      : state.published ? fill(t.statusPublished, { rev: state.published.rev, date: new Date(state.published.publishedAt).toLocaleString(locale) })
        : t.statusDefault;
  const props = { config, lang, t, update };
  // History and Settings have no preview of the section.
  const noPreview = section === 'history' || section === 'settings';
  const isWide = wide && !noPreview;
  const elementBar = !noPreview && tool === 'edit' && selectedKey ? (
    <ElementBar config={config} lang={lang} t={t} update={update} elementKey={selectedKey} scope={scope} setScope={setScope}
      onDeleteField={deleteField} onClose={() => setSelectedKey(null)} />
  ) : null;

  return (
    <div className="np-cms">
      <div className="np-cms-bar">
        <span className={`np-cms-status${dirty ? ' is-dirty' : ''}`}><i />{status}</span>
        <div className="np-cms-actions">
          <div className="np-undo" role="group">
            <button type="button" className="np-mini" onClick={undo} disabled={!historyRef.current.undo.length} title={`${t.undo} (Ctrl+Z)`} aria-label={t.undo}><Undo2 size={15} /></button>
            <button type="button" className="np-mini" onClick={redo} disabled={!historyRef.current.redo.length} title={`${t.redo} (Ctrl+Shift+Z)`} aria-label={t.redo}><Redo2 size={15} /></button>
          </div>
          {state.draft && !busy && <button type="button" className="np-btn np-btn--ghost np-btn--sm" onClick={discard}><RotateCcw size={14} /> {t.discardDraft}</button>}
          <button type="button" className="np-btn np-btn--ghost" onClick={saveDraft} disabled={!dirty || Boolean(busy)}><Save size={15} /> {busy === 'save' ? t.saving : t.saveDraft}</button>
          <button type="button" className="np-btn" onClick={publish} disabled={Boolean(busy) || (!dirty && !state.draft && Boolean(state.published))}>
            <Rocket size={15} /> {busy === 'publish' ? t.publishing : t.publish}
          </button>
        </div>
      </div>

      {message && (
        <div ref={messageRef} className={`np-notice np-cms-msg${message.tone === 'warn' ? ' np-notice--warn' : message.tone === 'good' ? ' np-notice--good' : ''}`} role="status">
          {message.tone === 'warn' ? <TriangleAlert size={16} /> : <Check size={16} />}
          <span>{message.text}</span>
          {message.conflict && (
            <>
              <button type="button" className="np-btn np-btn--sm" onClick={keepMine}>{t.keepMine}</button>
              <button type="button" className="np-btn np-btn--ghost np-btn--sm" onClick={() => { if (!dirty || window.confirm(t.confirmReload)) load(); }}>{t.reloadTheirs}</button>
            </>
          )}
        </div>
      )}

      <div className="np-cms-tabs">
        <Segmented value={section} onChange={setSection} options={[['fields', t.secFields], ['languages', t.secLanguages], ['confirmation', t.secConfirmation], ['settings', t.secSettings], ['history', t.secHistory]]} />
      </div>

      {section !== 'history' && (
        <div className="np-cms-langs">
          <span className="np-muted">{t.textsIn}</span>
          <div className="np-langchips" role="group" aria-label={t.textsIn}>
            {SITE_LANGS.map((l) => (
              <button key={l} type="button" className={lang === l ? 'is-active' : ''} aria-pressed={lang === l} onClick={() => setLang(l)}
                title={missing[l] ? fill(t.missing, { n: missing[l] }) : t.allTranslated}>
                {l.toUpperCase()}
                {missing[l] > 0 && <b>{missing[l]}</b>}
              </button>
            ))}
          </div>
          <span className="np-muted np-cms-note">{t.layoutNote}</span>
        </div>
      )}

      <div className={`np-cms-grid${noPreview ? ' is-single' : ''}${isWide ? ' is-wide' : ''}`}>
        <div className="np-cms-col">
          {/* Toolbar of the element selected in the preview; stays in view while the panel scrolls. */}
          {elementBar && !isWide && elementBar}
          {section === 'fields' && <FieldsSection {...props} selectedKey={selectedKey} setSelectedKey={setSelectedKey} />}
          {section === 'languages' && <LanguagesSection {...props} />}
          {section === 'confirmation' && <ConfirmationSection {...props} />}
          {section === 'settings' && <SettingsSection {...props} />}
          {section === 'history' && (
            <HistorySection history={state.history} published={state.published} t={t} locale={locale} onLoadVersion={loadVersion} onLoadDefault={loadDefault} />
          )}
        </div>
        {!noPreview && (
          <VisualPreview config={config} lang={lang} t={t} update={update} mode={previewMode} setMode={showPreview}
            selectedKey={selectedKey} onSelect={select} onInsertField={insertField} onDeleteField={deleteField} scope={scope} tool={tool} setTool={setTool}
            device={device} setDevice={setDevice} wide={isWide} setWide={setWide} />
        )}
      </div>
      {/* Full screen: the toolbar floats over the preview. */}
      {elementBar && isWide && <div className="np-elbar-float">{elementBar}</div>}
    </div>
  );
}
