with open('portfolio.html', 'r', encoding='utf-8') as f:
    text = f.read()

target = """@media (max-width:639.98px){
  .hero .eyebrow,
  .hero__desc{display:none!important}
  .ctas{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;gap:.5rem!important;width:100%!important}
  .ctas .pill,.ctas button,.ctas a{flex:1 1 0!important;min-width:0!important;width:auto!important}
  .ctas .pill__in{padding:.65rem .6rem!important;font-size:.8125rem!important;justify-content:center!important;width:100%!important;text-align:center!important}
  .ctas .pill--arrow .pill__in{padding:.35rem .35rem .35rem .65rem!important}
  .ctas .pill__badge{width:1.85rem!important;height:1.85rem!important;font-size:.85rem!important;flex-shrink:0!important}
}"""

replacement = """@media (max-width:639.98px){
  .hero{
    height:100svh!important;
    min-height:100svh!important;
    max-height:100svh!important;
    overflow:hidden!important;
    display:flex!important;
    flex-direction:column!important;
    justify-content:flex-start!important;
    padding:0!important;
  }
  .hero .eyebrow,
  .hero__desc,
  .hero__bar,
  .fig__wm,
  .fig__card{
    display:none!important;
  }
  .hero__stage{
    position:absolute!important;
    inset:0!important;
    z-index:1!important;
    display:flex!important;
    justify-content:center!important;
    align-items:flex-end!important;
    pointer-events:none!important;
  }
  .fig{
    position:absolute!important;
    left:50%!important;
    transform:translateX(-50%)!important;
    bottom:0!important;
    height:72svh!important;
    width:auto!important;
    max-width:95vw!important;
    aspect-ratio:768/1024!important;
    pointer-events:auto!important;
    margin:0!important;
  }
  body.ready .fig{
    transform:translateX(-50%)!important;
  }
  .fig img,
  .fig canvas{
    position:absolute!important;
    inset:0!important;
    width:100%!important;
    height:100%!important;
    object-fit:contain!important;
    object-position:50% 100%!important;
  }
  .hero__content{
    position:relative!important;
    z-index:10!important;
    height:100svh!important;
    width:100%!important;
    max-width:100%!important;
    display:flex!important;
    flex-direction:column!important;
    justify-content:space-between!important;
    align-items:center!important;
    padding-top:max(4.5rem,calc(env(safe-area-inset-top) + 3.8rem))!important;
    padding-bottom:max(1.25rem,calc(env(safe-area-inset-bottom) + 0.85rem))!important;
    padding-left:1rem!important;
    padding-right:1rem!important;
    box-sizing:border-box!important;
    pointer-events:none!important;
  }
  .hero__left{
    display:flex!important;
    flex-direction:column!important;
    align-items:center!important;
    justify-content:space-between!important;
    width:100%!important;
    height:100%!important;
    text-align:center!important;
    gap:0!important;
  }
  .h1{
    display:flex!important;
    flex-direction:column!important;
    align-items:center!important;
    justify-content:space-between!important;
    width:100%!important;
    height:100%!important;
    margin:0!important;
    text-align:center!important;
  }
  .h1 > span[aria-hidden="true"]{
    display:flex!important;
    flex-direction:column!important;
    align-items:center!important;
    justify-content:space-between!important;
    width:100%!important;
    height:100%!important;
  }
  .h1 .line{
    display:block!important;
    text-align:center!important;
    font-size:clamp(2.1rem,9vw,2.75rem)!important;
    font-weight:700!important;
    letter-spacing:-0.03em!important;
    line-height:1.08!important;
    color:#111111!important;
  }
  html[data-mode="dark"] .h1 .line{
    color:#FFFFFF!important;
  }
  .h1 .line .soft{
    display:block!important;
    margin-top:0.15rem!important;
    font-size:clamp(1.9rem,8.2vw,2.5rem)!important;
    font-weight:600!important;
    color:#777777!important;
  }
  html[data-mode="dark"] .h1 .line .soft{
    color:rgba(255,255,255,0.6)!important;
  }
  .cal-line{
    display:flex!important;
    justify-content:center!important;
    align-items:center!important;
    width:100%!important;
    margin-top:auto!important;
    margin-bottom:0.85rem!important;
    padding:0!important;
    pointer-events:auto!important;
    z-index:15!important;
  }
  .cal{
    font-size:clamp(1.05rem,4.4vw,1.28rem)!important;
  }
  .ctas{
    display:flex!important;
    flex-direction:row!important;
    flex-wrap:nowrap!important;
    gap:0.5rem!important;
    width:min(100%,360px)!important;
    margin:0 auto!important;
    padding:0!important;
    pointer-events:auto!important;
    z-index:20!important;
  }
  .ctas .pill,
  .ctas button,
  .ctas a{
    flex:1 1 0!important;
    min-width:0!important;
    width:auto!important;
    pointer-events:auto!important;
  }
  .ctas .pill__in{
    padding:0.75rem 0.65rem!important;
    font-size:0.84rem!important;
    font-weight:600!important;
    justify-content:center!important;
    width:100%!important;
    text-align:center!important;
    border-radius:999px!important;
  }
  .ctas .pill--arrow .pill__in{
    padding:0.4rem 0.4rem 0.4rem 0.85rem!important;
  }
  .ctas .pill__badge{
    width:2rem!important;
    height:2rem!important;
    font-size:0.9rem!important;
    flex-shrink:0!important;
    margin-left:0.4rem!important;
  }
}"""

# Normalize CRLF and replace
norm_text = text.replace('\r\n', '\n')
norm_target = target.replace('\r\n', '\n')
norm_repl = replacement.replace('\r\n', '\n')

if norm_target in norm_text:
    new_text = norm_text.replace(norm_target, norm_repl)
    with open('portfolio.html', 'w', encoding='utf-8') as f:
        f.write(new_text)
    print("PORTFOLIO_HTML_MOBILE_CSS_UPDATED")
else:
    print("TARGET_NOT_FOUND")

