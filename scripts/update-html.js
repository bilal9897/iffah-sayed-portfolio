const fs = require('fs');

let s = fs.readFileSync('portfolio.html', 'utf8');

const target = `          <button class="pill pill--dark pill--arrow" data-contact>
            <span class="pill__in" data-h="s 1 1.04" data-hs="320 18" data-ht=".pill">Get In Touch
              <span class="pill__badge"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-h="x 0 3" data-hs="320 18" data-ht=".pill"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </span>
          </button>
          <button class="pill pill--outline" data-go="works">
            <span class="pill__in" data-h="s 1 1.04" data-hs="320 18" data-ht=".pill">View My Work</span>
          </button>`;

const replacement = `          <button class="pill pill--dark pill--arrow" data-contact>
            <span class="pill__in" data-h="s 1 1.04" data-hs="320 18" data-ht=".pill">
              <span class="cta-label-desktop">Get In Touch</span>
              <span class="cta-label-mobile">
                <svg class="cta-mail-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                Say Hello
              </span>
              <span class="pill__badge"><svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" data-h="x 0 3" data-hs="320 18" data-ht=".pill"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
            </span>
          </button>
          <button class="pill pill--outline" data-go="works">
            <span class="pill__in" data-h="s 1 1.04" data-hs="320 18" data-ht=".pill">
              <span class="cta-label-desktop">View My Work</span>
              <span class="cta-label-mobile">
                <svg class="cta-grid-icon" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect></svg>
                View My Work
              </span>
            </span>
          </button>`;

const normalize = (str) => str.replace(/\r\n/g, '\n');
const sNorm = normalize(s);
const targetNorm = normalize(target);

if (sNorm.includes(targetNorm)) {
  const resultNorm = sNorm.replace(targetNorm, normalize(replacement));
  // Preserve original crlf if it had it
  const finalResult = s.includes('\r\n') ? resultNorm.replace(/\n/g, '\r\n') : resultNorm;
  fs.writeFileSync('portfolio.html', finalResult, 'utf8');
  console.log('REPLACED SUCCESSFULLY');
} else {
  console.log('TARGET NOT FOUND');
}

