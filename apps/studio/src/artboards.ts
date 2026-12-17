/* The four artboards: real Kindling components, as on the Figma Studio page (Studio · Artboards). */
export const pic=(a: string, b: string)=>`data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 96 96"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="96" height="96" fill="url(#g)"/><circle cx="48" cy="38" r="16" fill="#fff" fill-opacity=".7"/><path d="M16 96c0-20 14-32 32-32s32 12 32 32z" fill="#fff" fill-opacity=".7"/></svg>`)}`;
export const PHOTO=pic('#c79ad8','#5b74b4');

export const checkout=()=>`<div class="ab ck-app">
  <nav class="crumbs" aria-label="Checkout steps"><ds-link href="#" variant="standalone" size="sm">Cart</ds-link><span>/</span><b aria-current="step">Shipping</b><span>/</span><span>Payment</span></nav>
  <div style="display:flex;justify-content:space-between;gap:12px;align-items:flex-start;margin-top:-8px"><h2 class="ah">Where should we send it?</h2><ds-badge tone="success" label="In stock"></ds-badge></div>
  <p class="ap" style="margin-top:-8px">Delivery times are estimates. You can change the address until the order ships.</p>
  <div class="two">
    <ds-field label="Country" required message="We ship to 40 countries."><ds-select label="Choose a country" value="co"><option value="co">Colombia</option><option value="mx">Mexico</option><option value="es">Spain</option></ds-select></ds-field>
    <ds-field label="Delivery" required invalid message="Choose a delivery speed"><ds-select label="Choose a speed"><option value="std">Standard · 5–7 days</option><option value="exp">Express · 2 days</option></ds-select></ds-field>
  </div>
  <div class="sum"><span>Subtotal</span><span class="r">$128.00</span><span>Express shipping</span><span class="r">$12.00</span><span class="t">Total</span><span class="r t">$140.00</span></div>
  <div class="acts"><ds-button variant="ghost" leading-icon><ds-icon slot="leading" name="arrow-left"></ds-icon>Back</ds-button><ds-button variant="primary" trailing-icon>Continue<ds-icon slot="trailing" name="arrow-right"></ds-icon></ds-button></div>
</div>`;

export const dashboard=()=>`<div class="ab dash">
  <div class="dhead"><h2 class="ah2">Overview</h2>
    <ds-avatar-group size="sm" max="4"><ds-avatar name="Ana Ruiz" src="${PHOTO}"></ds-avatar><ds-avatar name="Diego Gómez"></ds-avatar><ds-avatar name="Julia Pérez"></ds-avatar><ds-avatar></ds-avatar><ds-avatar name="Kai Doe"></ds-avatar><ds-avatar name="Lea Mora"></ds-avatar><ds-avatar name="Tom Vera"></ds-avatar></ds-avatar-group>
    <ds-button size="sm" variant="outline" id="shareBtn" leading-icon><ds-icon slot="leading" name="copy"></ds-icon>Share</ds-button><ds-tooltip for="shareBtn" placement="top" id="shareTip">Copy link</ds-tooltip>
    <ds-button size="sm" variant="primary" leading-icon><ds-icon slot="leading" name="plus"></ds-icon>New project</ds-button>
  </div>
  <ds-tabs label="Project" value="overview"><ds-tab value="overview">Overview</ds-tab><ds-tab value="activity">Activity</ds-tab><ds-tab value="settings">Settings</ds-tab><ds-tab value="members">Members</ds-tab></ds-tabs>
  <ds-alert tone="info"><span slot="title">Your trial ends in 5 days</span>Add a payment method to keep your projects and members.<ds-button slot="actions" size="sm" variant="outline">Add payment method</ds-button></ds-alert>
  <div class="metrics">
    <ds-card variant="outlined"><h3 slot="title">Revenue</h3><p slot="description">$48,210 this month</p></ds-card>
    <ds-card variant="elevated"><h3 slot="title">Active users</h3><p slot="description">1,284 · up 12%</p></ds-card>
    <ds-card variant="outlined"><h3 slot="title">Open issues</h3><p slot="description">17 · 3 urgent</p></ds-card>
  </div>
  <ds-toast tone="success" duration="0"><span slot="title">Invoice sent</span>Ana will get it in a minute.</ds-toast>
</div>`;

export const settings=()=>`<div class="ab sett">
  <h2 class="ah2">Settings</h2>
  <p class="ap" style="margin-top:-8px">Manage notifications, your plan and your profile.</p>
  <div class="cols">
    <div class="col">
      <ds-field group label="Notify me about" message="Pick the ones you want."><ds-checkbox label="Order updates" checked></ds-checkbox><ds-checkbox label="Receipts"></ds-checkbox><ds-checkbox label="Offers and news"></ds-checkbox></ds-field>
      <ds-field group label="Plan" show-message="false"><ds-radio name="plan" label="Starter · free" value="starter"></ds-radio><ds-radio name="plan" label="Pro · $12 a month" value="pro" checked></ds-radio></ds-field>
    </div>
    <div class="col">
      <ds-switch label="Dark mode" label-position="start" checked></ds-switch>
      <ds-switch label="Weekly digest" label-position="start"></ds-switch>
      <ds-field label="Bio" message="Shown on your profile." counter><ds-textarea rows="3" maxlength="160" value="Product designer in Barranquilla."></ds-textarea></ds-field>
    </div>
  </div>
  <div class="scrim" aria-hidden="true"></div>
  <ds-dialog size="sm" intent="destructive" class="inline-dlg"><span slot="title">Delete project?</span><p>This deletes "Checkout redesign" and its 24 files for everyone. You can't undo this.</p><ds-button slot="footer" variant="outline">Cancel</ds-button><ds-button slot="footer" variant="danger">Delete project</ds-button></ds-dialog>
</div>`;

export const ICONS='search calendar copy trash check-circle alert-triangle user sun'.split(' ');
export const cell=(name: string, tag: string, body: string, cls = '')=>`<section class="cell ${cls}"><h4>${name}<code>&lt;${tag}&gt;</code></h4>${body}</section>`;
export const components=()=>`<div class="comps">
  <div class="top"><h2 class="ah2">Components</h2><code>18 components · ds-*</code></div>
  <div class="cg">
   <div class="col" style="gap:16px">
    ${cell('Button','ds-button',`<div class="r">${['primary','secondary','outline','ghost','danger'].map(v=>`<ds-button size="sm" variant="${v}">${v[0].toUpperCase()+v.slice(1)}</ds-button>`).join('')}</div>`)}
    ${cell('Input','ds-input',`<div class="col2"><ds-input size="sm" placeholder="Search products" data-al="Search products"></ds-input><ds-input size="sm" value="ana@" invalid clearable data-al="Email"></ds-input></div>`)}
    ${cell('Textarea','ds-textarea',`<div class="col2" style="max-width:300px"><ds-textarea rows="2" value="Leave it at the front desk." data-al="Delivery notes"></ds-textarea></div>`)}
    ${cell('Checkbox','ds-checkbox',`<div class="r" style="gap:16px"><ds-checkbox label="Unchecked"></ds-checkbox><ds-checkbox label="Checked" checked></ds-checkbox><ds-checkbox label="Mixed" indeterminate></ds-checkbox></div>`)}
    ${cell('Switch','ds-switch',`<div class="r" style="gap:16px"><ds-switch label="Off"></ds-switch><ds-switch label="On" checked></ds-switch></div>`)}
    ${cell('Alert','ds-alert',`<ds-alert tone="success"><span slot="title">Payment received</span>We emailed the receipt to ana@example.com.</ds-alert>`)}
    ${cell('Card','ds-card',`<div class="col2" style="max-width:300px;width:100%"><ds-card variant="outlined" style="width:100%"><h3 slot="title" style="margin:0">Outlined</h3><p slot="description" style="margin:0">A surface that groups content.</p></ds-card><ds-card variant="elevated" style="width:100%"><h3 slot="title" style="margin:0">Elevated</h3><p slot="description" style="margin:0">A surface that groups content.</p></ds-card></div>`)}
    ${cell('Tabs','ds-tabs',`<ds-tabs variant="segmented" size="sm" label="Sections" value="overview"><ds-tab value="overview">Overview</ds-tab><ds-tab value="activity">Activity</ds-tab><ds-tab value="settings">Settings</ds-tab><ds-tab value="members">Members</ds-tab></ds-tabs>`)}
    ${cell('Link','ds-link',`<div class="r" style="gap:16px"><ds-link href="#">billing settings</ds-link><ds-link href="#" external>Help center</ds-link></div>`)}
   </div>
   <div class="col" style="gap:16px">
    ${cell('Icon','ds-icon',`<div class="icons">${ICONS.map(i=>`<ds-icon name="${i}" label="${i}"></ds-icon>`).join('')}</div>`)}
    ${cell('Select','ds-select',`<div class="col2"><ds-select size="sm" label="Choose a size" data-al="Size"><option value="s">Small</option><option value="m">Medium</option></ds-select><ds-select size="sm" label="Size" value="m" data-al="Size, filled"><option value="s">Small</option><option value="m">Medium</option></ds-select></div>`)}
    ${cell('Field','ds-field',`<div class="col2" style="max-width:320px;width:100%"><ds-field label="Email" message="We never share it." style="width:100%"><ds-select label="Choose an option"><option>Work</option><option>Personal</option></ds-select></ds-field></div>`)}
    ${cell('Radio','ds-radio',`<div class="r" style="gap:16px"><ds-radio name="cr" label="Option" value="a"></ds-radio><ds-radio name="cr" label="Selected" value="b" checked></ds-radio></div>`)}
    ${cell('Badge','ds-badge',`<div class="r" style="gap:6px"><ds-badge tone="neutral" label="Draft"></ds-badge><ds-badge tone="info" label="New"></ds-badge><ds-badge tone="success" label="In stock"></ds-badge><ds-badge tone="warning" label="Low stock"></ds-badge><ds-badge tone="danger" label="Out of stock"></ds-badge></div>`)}
    ${cell('Toast','ds-toast',`<ds-toast tone="info" duration="0" style="max-width:320px"><span slot="title">Message sent</span>We will reply within a day.</ds-toast>`)}
    ${cell('Tooltip','ds-tooltip',`<div class="r" style="gap:12px">${['top','bottom','start','end'].map((p,i)=>`<ds-button size="sm" variant="secondary" id="tt${i}">${['Top','Bottom','Start','End'][i]}</ds-button><ds-tooltip for="tt${i}" placement="${p}">${['Top','Bottom','Start','End'][i]}</ds-tooltip>`).join('')}</div><span style="font-size:12px;color:var(--ds-color-foreground-muted)">Hover or focus a button.</span>`)}
    ${cell('Avatar','ds-avatar',`<div class="r" style="gap:16px"><ds-avatar name="Ana Ruiz" src="${PHOTO}" status="online"></ds-avatar><ds-avatar name="Diego Gómez"></ds-avatar><ds-avatar></ds-avatar><ds-avatar name="Kai Doe" shape="square"></ds-avatar><ds-avatar-group size="sm" max="4"><ds-avatar name="Ana Ruiz" src="${PHOTO}"></ds-avatar><ds-avatar name="Diego Gómez"></ds-avatar><ds-avatar name="Julia Pérez"></ds-avatar><ds-avatar></ds-avatar><ds-avatar name="Lea Mora"></ds-avatar><ds-avatar name="Tom Vera"></ds-avatar><ds-avatar name="Ivo Sanz"></ds-avatar></ds-avatar-group></div>`)}
    ${cell('Dialog','ds-dialog',`<ds-dialog size="sm" class="inline-dlg"><span slot="title">Invite people</span><p>People you invite can view and comment on this project.</p><ds-button slot="footer" variant="outline">Cancel</ds-button><ds-button slot="footer" variant="primary">Send invites</ds-button></ds-dialog>`,'dlg')}
   </div>
  </div>
</div>`;


export const DURATIONS = ['instant', 'fast', 'base', 'slow', 'deliberate'];
export const EASINGS = ['standard', 'enter', 'exit', 'emphasis', 'linear'];
export const motionBoard=()=>`<div class="ab mot">
  <div class="mhead"><h2 class="ah2">Motion</h2><div class="mctl"><span class="mbadge" id="schemeBadge"></span><ds-switch id="redSw" label="Reduced motion" label-position="start"></ds-switch></div></div>
  <p class="ap" id="schemeNote" style="margin-top:-8px"></p>
  <div class="mgrid">
    <section class="cell"><h4>Duration<code>--ds-duration-*</code></h4>
      ${DURATIONS.map(d=>`<div class="mrow"><span class="mn">${d}</span><span class="mv" data-dv="${d}"></span><span class="mbar"><i class="mb" style="--d:var(--ds-duration-${d})"></i></span></div>`).join('')}
      <div class="mrow"><span class="mn">stagger</span><span class="mv" data-dv="stagger"></span><span class="mseq" id="stag"><i></i><i></i><i></i><i></i><i></i></span></div>
    </section>
    <section class="cell"><h4>Easing<code>--ds-easing-*</code></h4>
      ${EASINGS.map(e=>`<div class="mrow"><span class="mn">${e}</span><span class="mtrack"><i class="md" style="--e:var(--ds-easing-${e})"></i></span></div>`).join('')}
    </section>
  </div>
  <section class="cell"><h4>Presets<code>@kindling-ds/motion</code></h4>
    <div class="mpre">
      <div class="mtile"><div class="mstage"><div class="mchip" data-pre="enter">enter</div></div><ds-button size="sm" variant="outline" data-play="enter">Enter</ds-button></div>
      <div class="mtile"><div class="mstage"><div class="mchip" data-pre="exit">exit</div></div><ds-button size="sm" variant="outline" data-play="exit">Exit</ds-button></div>
      <div class="mtile"><div class="mstage"><ds-badge data-pre="emphasis" tone="success" label="New" icon></ds-badge></div><ds-button size="sm" variant="outline" data-play="emphasis">Emphasis</ds-button></div>
      <div class="mtile"><div class="mstage"><div class="mdisc"><ds-button size="sm" variant="ghost" full-width id="mdBtn" trailing-icon aria-expanded="true" aria-controls="mexp">Details<ds-icon slot="trailing" name="chevron-down" id="mdIcon"></ds-icon></ds-button><div class="mexp" id="mexp"><div class="mexpi"><p class="mdp">Ships in 2 days. Free returns.</p></div></div></div></div><ds-button size="sm" variant="outline" data-play="expand">Expand</ds-button></div>
    </div>
  </section>
  <div class="mfoot"><span class="muted" id="loopState" role="status"></span><ds-button size="sm" variant="primary" id="mLoop">Pause</ds-button></div>
</div>`;

export const BOARDS: [string, string, number, number, () => string][] = [["Checkout", "fCk", 344, 64, checkout], ["Dashboard", "fDash", 844, 64, dashboard], ["Settings", "fSet", 344, 780, settings], ["Components", "fComp", 1104, 780, components], ["Motion", "fMot", 344, 1460, motionBoard]];
