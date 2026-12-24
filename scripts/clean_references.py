with open('portfolio.html', 'r', encoding='utf-8') as f:
    text = f.read()

text = text.replace('https://therishithakor.com/og.jpg', 'https://bilalsalmani.com/og.jpg')
text = text.replace('<span>Rishi Thakor</span>', '<span>Bilal Salmani</span>')
text = text.replace('Designed and built by Rishi.', 'Designed and built by Bilal.')
text = text.replace("aria-label=\"Rishi's ability card\"", "aria-label=\"Bilal's ability card\"")
text = text.replace('<p class="cl__name">Rishi Thakor</p>', '<p class="cl__name">Bilal Salmani</p>')
text = text.replace('therishithakor.com', 'bilalsalmani.com')
text = text.replace('therishithakor', 'bilalsalmani')
text = text.replace('rishi', 'bilal')
text = text.replace('Rishi', 'Bilal')
text = text.replace('Thakor', 'Salmani')
text = text.replace('thakor', 'salmani')
text = text.replace('thakur', 'salmani')
text = text.replace('Thakur', 'Salmani')

with open('portfolio.html', 'w', encoding='utf-8') as f:
    f.write(text)

print("CLEANED_PORTFOLIO_HTML_SUCCESS")

