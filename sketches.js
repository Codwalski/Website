// Decorative notebook drawings. Each path is a pen stroke or a set of hatch marks.
(() => {
  // Two pitch circles at the same module, with one gear offset by half a tooth.
  function gear(x, y, teeth, phase) {
    const radius = teeth * 4;
    function point(angle, r) {
      const a = phase + angle * 2 * Math.PI / teeth;
      return [x + Math.cos(a) * r, y + Math.sin(a) * r].map(v => v.toFixed(2)).join(' ');
    }
    const outline = [];
    for (let i = 0; i < teeth; i++) {
      for (const [offset, depth] of [[-.34,-9],[-.17,7],[.17,7],[.34,-9]]) {
        outline.push(point(i + offset, radius + depth));
      }
    }
    let spokes = '';
    for (let i = 0; i < teeth / 2; i++) {
      const [cx, cy] = point(i * 2, radius * .56).split(' ');
      spokes += `<circle cx="${cx}" cy="${cy}" r="${radius * .15}"/>`;
    }
    return `<g>
      <circle class="guide" cx="${x}" cy="${y}" r="${radius}"/>
      <path d="M${outline.join('L')}Z"/>
      <circle class="light" cx="${x}" cy="${y}" r="${radius - 13}"/>
      <circle cx="${x}" cy="${y}" r="${radius * .3}"/>
      <circle cx="${x}" cy="${y}" r="${radius * .19}"/>
      <g class="light">${spokes}</g>
    </g>`;
  }

  const gears = `
    <g transform="rotate(-19 143 98)">
      <path class="guide" d="M7 98L280 98M95 11L95 185M207 41L207 160"/>
      ${gear(95, 98, 16, 0)}
      ${gear(207, 98, 12, Math.PI / 12)}
      <path class="light" d="M32 140Q60 189 124 171M227 43Q271 57 265 112"/>
      <path class="flow" d="M26 54Q60 4 123 20L112 11m11 9-15 5M177 151Q219 176 258 132L242 137m16-5-5 16"/>
      <path class="hand" d="M36 18q-10 24 6 9 5 11 11-6m3 12 4-4-1 9M260 156q-10 24 6 9 5 11 11-6m2 8q9-8 7-1l-8 8 8-1"/>
    </g>`;

  // Exploded hex bolt, flat washer, and hex nut along a shared centerline.
  const bolt = `
    <g transform="rotate(-7 150 108)">
      <g class="guide">
        <path d="M14 104H288"/>
        <path d="M76 54V32 M188 86V32"/>
      </g>
      <!-- Length dimension line above the shank -->
      <g class="light">
        <path d="M76 40H122 M142 40H188 M83 37L76 40L83 43 M181 37L188 40L181 43"/>
      </g>
      <path class="hand" d="M129 33L126 46H136"/>
      <!-- Hex bolt head (side 3/4 view) -->
      <path d="M44 60H76 V148H44 M38 82H76 M38 126H76"/>
      <path d="M44 60Q32 71 38 82Q30 104 38 126Q32 137 44 148"/>
      <g class="light">
        <path d="M42 134l10-8 M48 141l15-12 M56 146l16-13 M67 146l7-6"/>
      </g>
      <!-- Unthreaded shank -->
      <path d="M76 84H118 M76 124H118"/>
      <path class="light" d="M81 91H114"/>
      <!-- Right-hand threaded section and chamfered tip -->
      <path d="M118 84L123 89L128 84L133 89L138 84L143 89L148 84L153 89L158 84L163 89L168 84L173 89L178 84L183 89"/>
      <path d="M118 119L123 124L128 119L133 124L138 119L143 124L148 119L153 124L158 119L163 124L168 119L173 124L178 119L183 124"/>
      <path d="M183 89L188 94V114L183 124"/>
      <path d="M128 84L123 124 M138 84L133 124 M148 84L143 124 M158 84L153 124 M168 84L163 124 M178 84L173 124"/>
      <g class="light">
        <path d="M118 84V119 M123 89L118 119 M133 89L128 119 M143 89L138 119 M153 89L148 119 M163 89L158 119 M173 89L168 119 M183 89L178 119"/>
      </g>
      <!-- Exploded flat washer -->
      <path d="M206 72C215 72 215 136 206 136C197 136 197 72 206 72"/>
      <path d="M211 72C220 72 220 136 211 136 M206 72H211 M206 136H211"/>
      <path class="light" d="M206 85C211 85 211 123 206 123C201 123 201 85 206 85"/>
      <!-- Exploded hex nut -->
      <path d="M238 62H268 M238 82H268 M238 126H268 M238 146H268"/>
      <path d="M238 62Q230 72 234 82Q228 104 234 126Q230 136 238 146"/>
      <path d="M268 62Q276 72 272 82Q278 104 272 126Q276 136 268 146"/>
      <g class="light">
        <path d="M238 134l10-8 M244 142l16-13 M254 145l14-11"/>
      </g>
      <!-- Blue assembly and tightening motion arcs -->
      <path class="flow" d="M226 164Q254 184 278 156 L268 157 M278 156L275 166"/>
      <path class="flow" d="M264 46Q244 36 226 48 L235 48 M226 48L230 40"/>
    </g>`;

  const grad = `
    <g transform="rotate(-2 150 112)">
      <g class="guide">
        <path d="M18 188L282 188"/>
        <path d="M151 16L151 34 M151 188L151 203"/>
      </g>
      <!-- Bottom book (spine facing front, pages on right end) -->
      <path d="M46 162H228 M46 188H228 M46 162C33 163 33 187 46 188 M46 162L57 156"/>
      <path d="M228 162L256 146 M228 188L256 172 M228 162C220 167 220 183 228 188 M256 146C249 152 249 166 256 172"/>
      <g class="light">
        <path d="M68 162V188 M73 162V188 M194 162V188 M199 162V188"/>
        <path d="M90 175H160"/>
        <path d="M226 169L252 154 M225 175L251 160 M226 181L252 166"/>
      </g>
      <!-- Top book (curved spine on left, pages facing front) -->
      <path d="M62 138H216 M62 162H216 M62 138C50 139 50 161 62 162"/>
      <path d="M62 138L90 122 M216 138L244 122 M216 162L244 146 M244 122V146 M90 122H104 M198 122H244"/>
      <g class="light">
        <path d="M64 143H212 M63 148H212 M63 153H212 M64 157H212"/>
        <path d="M216 144L244 128 M216 150L244 134 M216 156L244 140"/>
      </g>
      <!-- Bookmark ribbon peeking between top book pages -->
      <path class="flow" d="M174 152L179 182L174 176L169 183L171 152"/>
      <!-- Graduation cap crown (skullcap) -->
      <path d="M104 92V118 M198 91V118 M104 118C104 133 198 133 198 118"/>
      <g class="light">
        <path d="M112 103l6 17 M120 109l6 16 M129 113l5 13 M138 116l3 11"/>
      </g>
      <!-- Mortarboard (flat diamond top + front edge thickness) -->
      <path d="M48 69L152 34L254 67L150 102Z"/>
      <path d="M48 69V74L150 107L254 72V67 M150 102V107"/>
      <g class="light">
        <path d="M74 61l18-6 M80 65l28-9 M88 68l36-12"/>
      </g>
      <!-- Center button and flowing blue tassel -->
      <circle class="flow" cx="151" cy="68" r="4"/>
      <path class="flow" d="M155 68Q197 72 229 77Q237 78 237 88V116"/>
      <path class="flow" d="M233 116H241 M236 117L230 133 M237 117L235 134 M238 117L240 134 M239 117L244 133"/>
    </g>`;

  // Line studies from the supplied ISO view, mounting section M and detail AF.
  // Each keeps the coordinate system of its source drawing.
  const frame = `
    <path d="M728 58L921 169V306L728 195Z"/>
    <path d="M729 57L732 54L925 165L921 169M925 165V302L921 306"/>
    <path d="M732 54V49L739 45L739 42L746 38L950 155V290L941 296V301L932 306L925 302"/>
    <path d="M732 49L926 161L932 159L739 48M739 42L941 159V296M941 159L950 155"/>
    <path d="M739 45L938 160V299M932 159V305M926 161V302M928 171L931 173V289L928 288Z"/>
    <g class="light">
      <path d="M730 62L919 171V302L730 193ZM732 65L917 172V298L732 191Z"/>
      <path d="M755 78V204M784 95V222M816 114V240M849 132V259M884 153V279"/>
      <path d="M732 127L917 234M733 129L917 236"/>
      <path d="M944 159V289M948 157V291M934 162V299M924 168V302"/>
      <path d="M751 47L946 159M751 45L948 157"/>
    </g>
    <path d="M762 60V66L766 68V62M801 83V89L805 91V85M842 106V112L847 115V109M890 134V140L895 143V137M945 175L949 173V185L945 187ZM945 260L949 258V270L945 272Z"/>
    <path class="guide" d="M714 50L735 62M912 301L940 317M921 313V292M719 200L738 189M739 27V52M959 150L931 165"/>
  `;

  const mount = `
    <path d="M584 268V90H714V269M618 267V102H700V255L711 258V267"/>
    <path d="M583 268Q601 262 631 267T687 265Q701 260 714 267M617 90V268M698 103V267"/>
    <path d="M625 101V145H632V108H673V101M638 102V252H655V104M687 103V252H698M632 147V267"/>
    <path d="M642 101V63H647V101M639 63H650V59H639ZM641 74H649M641 78H649M641 82H649M641 86H649"/>
    <path d="M678 101V89H682V67H688V89H692V101M682 67V58H688V67M679 59H691V55H679ZM681 73H689M681 78H689M681 83H689"/>
    <path d="M625 145V155H610V161H625V224H610V230H625V264M638 147H628M638 225H629"/>
    <path d="M570 150H580V165H570ZM580 155H610V161H580M570 220H580V235H570ZM580 225H610V231H580"/>
    <path class="light" d="M584 106L600 90M584 125L617 92M584 144L617 111M592 155L617 130M604 161L617 148M584 181L604 161M584 201L617 168M584 221L617 188M599 225L617 207M584 243L596 231M584 263L616 231M600 266L617 249"/>
    <path class="light" d="M618 92H713V263M620 103V267M640 107V250M653 110V250M689 108V250M588 154L593 162M593 154L598 162M598 154L603 162M588 224L593 232M593 224L598 232M598 224L603 232"/>
    <path class="guide" d="M548 90H600M548 158H635M548 228H635M556 81V240M646 40V116M685 37V119M561 100L556 90L551 100M551 147L556 158L561 147M551 169L556 158L561 169M551 217L556 228L561 217"/>
  `;

  const joint = `
    <circle cx="482" cy="431" r="103"/>
    <path d="M380 419H505V331M509 332V426H380M518 335V436H380M519 435H584"/>
    <path d="M405 396V416H447V335H439V395H386M448 395H505M448 413H505M419 398V414M428 398V414"/>
    <path d="M505 436V531M513 436V529M522 437V504H552M522 514H540M514 480H571V482H521"/>
    <path d="M470 446V468L507 491M471 446H507M465 436V473L505 499M505 453H482V440H471"/>
    <path d="M440 395V435H449V395M442 394H447V439L456 443V447H433V443L442 439M436 443H452M444 434V442"/>
    <path d="M491 462V478H496V475H534L540 471L535 467H496V462ZM497 464V476M500 470H537"/>
    <g class="light">
      <path d="M388 390L418 351M394 396L432 341M403 395L439 345M413 395L439 358M423 395L439 371M433 395L439 385"/>
      <path d="M523 359L533 344M525 374L542 349M528 385L551 355M531 396L557 362M539 398L563 369M548 398L569 378M559 398L574 387M570 398L578 394"/>
      <path d="M518 398H580M518 415H584M383 430H512V333M453 449H472M469 469L505 493M524 506H550"/>
      <path d="M439 403L450 407M439 408L450 412M439 413L450 417M439 418L450 422M439 423L450 427M504 466L501 476M509 466L506 476M514 466L511 476M519 466L516 476M524 466L521 476M529 466L526 476"/>
    </g>
    <path class="guide" d="M354 431H610M482 306V554M445 375V464M486 471H555M506 385L546 320H580M534 469L587 412H620M428 411L386 357H357M445 339L413 302H385"/>
  `;

  function insert(section, kind, artwork, viewBox) {
    const heading = document.querySelector('#' + section + ' h2');
    heading.insertAdjacentHTML('afterend',
      `<svg class="sketch ${kind}${viewBox ? ' blueprint' : ''}" aria-hidden="true" viewBox="${viewBox || '0 0 300 220'}">
        ${viewBox ? artwork : `<g filter="url(#graphite)">${artwork}</g>`}
      </svg>`);
    const sketch = heading.nextElementSibling;
    if (!('IntersectionObserver' in window)) sketch.classList.add('drawn');
    const strokes = sketch.querySelectorAll('path,circle');
    strokes.forEach((stroke, i) => {
      stroke.setAttribute('pathLength', '1');
      stroke.style.setProperty('--delay', (i / strokes.length).toFixed(3) + 's');
    });
  }

  insert('experience', 'bolt', bolt);
  insert('experience', 'gears', gears);
  insert('about', 'grad', grad);
  insert('projects', 'frame', frame, '710 25 255 300');
  insert('experience', 'mount', mount, '540 35 185 245');
  insert('about', 'joint', joint, '350 296 275 264');
})();
