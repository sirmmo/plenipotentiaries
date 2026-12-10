// The envoys' voices: when the "language-model envoys" toggle is on, the bots' letters are written
// in character by a model, through the player's own OpenRouter account (they pay OpenRouter
// directly; the key stays in memory) or through a relay that holds the game's key. Decisions stay
// the rule bots'. Without either, or when the model fails, the letters come from the game's own
// templates.
import { createOpenRouter, costPerCongress, costParts } from '../vendor/opencongress/src/openrouter.js';
import { createVoice } from '../vendor/opencongress/src/envoy.js';
import { h, sheet, store, toast } from './dom.js';
import { t } from './lang.js';

const q = new URLSearchParams(location.search);
/** The relay's address: ?relay=… for tests, or the one in the settings. No relay is deployed yet. */
export const relayUrl = (app) => q.get('relay') || app.settings.relay || '';
let openrouter = null;
function router() {
  if (!openrouter) openrouter = createOpenRouter({ base: q.get('openrouter') || undefined, label: 'Plenipotentiaries', limit: 1, title: 'Plenipotentiaries', callbackUrl: 'openrouter-callback.html', model: 'anthropic/claude-haiku-5.5' });
  return openrouter;
}

/** The voice for this game, or null (templates). */
export function createVoiceFor(app) {
  const s = app.settings;
  if (s.llm === 'own' && router().connected) return createVoice(app.G, { openrouter: router() });
  if (s.llm === 'relay' && relayUrl(app)) return createVoice(app.G, { relay: relayUrl(app) });
  return null;
}

export function voiceSettingsSheet(app) {
  const s = app.settings;
  const body = h('div.voice-settings');
  const draw = async () => {
    const or = router();
    const models = s.llm === 'own' ? await or.models() : [];
    const m = models.find((x) => x.id === or.model);
    const cost = costParts(costPerCongress(m));
    body.replaceChildren(
      h('p', t('envoys.about')),
      ['off', 'own', 'relay'].map((k) => h('label.toggle', h('input', { type: 'radio', name: 'llm', value: k, checked: s.llm === k, onchange: () => { s.llm = k; store.set('settings', s); draw(); } }), h('span', t(`envoys.${k}`)), h('small', t(`envoys.${k}.about`)))),
      s.llm === 'own' ? h('div.field',
        or.connected ? h('p', t('envoys.connected')) : h('button.primary', { type: 'button', onclick: async () => { try { await or.connect(); toast(t('envoys.connected')); } catch (e) { toast(e.message); } draw(); } }, t('envoys.connect')),
        models.length ? h('label', t('envoys.model'), h('select', { onchange: (e) => { or.model = e.target.value; draw(); } }, models.filter((x) => x.structured).slice(0, 80).map((x) => h('option', { value: x.id, selected: x.id === or.model }, x.name)))) : null,
        cost ? h('p.hint', t(`envoys.cost.${cost.unit}`, { n: cost.n })) : h('p.hint', t('envoys.cost.unknown')),
        or.connected ? h('button', { type: 'button', onclick: () => { or.disconnect(); draw(); } }, t('envoys.disconnect')) : null) : null,
      s.llm === 'relay' ? h('label.field', t('envoys.relayurl'), h('input', { type: 'url', value: relayUrl(app), placeholder: 'https://…', onchange: (e) => { s.relay = e.target.value.trim(); store.set('settings', s); } }), h('small', t('envoys.relay.none'))) : null,
      h('p.hint', t('envoys.rules')));
  };
  draw();
  sheet({ title: t('title.envoys'), closeLabel: t('ui.close'), body, onclose: () => { app.voice = app.G ? createVoiceFor(app) : null; } });
}
