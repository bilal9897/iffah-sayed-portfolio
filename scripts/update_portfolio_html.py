import json
import re

print("Loading base64 portrait data...", flush=True)
with open('public/images/bilal_b64.json', 'r') as f:
    b64_data = json.load(f)

bw_b64 = b64_data['b64_bw']
colour_b64 = b64_data['b64_colour']

print("Reading portfolio.html...", flush=True)
with open('portfolio.html', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update figBase img src using lambda to avoid re escape issues
content = re.sub(r'id="figBase"\s+src="data:image/webp;base64,[^"]+"', lambda m: f'id="figBase" src="{bw_b64}"', content)

# 2. Update COLOUR_SRC
content = re.sub(r'const COLOUR_SRC = "data:image/webp;base64,[^"]+";', lambda m: f'const COLOUR_SRC = "{colour_b64}";', content)

# 3. Update Title & SEO meta tags
content = re.sub(r'<title>.*?</title>', '<title>Bilal Salmani — Freelance Software Engineer, Full-Stack Developer &amp; AI Builder</title>', content)

# Meta description
new_desc = '<meta name="description" content="Bilal Salmani is a freelance software engineer and full-stack developer building scalable web applications, mobile apps, and AI solutions for clients worldwide. Available for freelance &amp; contract work." />'
content = re.sub(r'<meta name="description" content="[^"]*" />', new_desc, content)

# Canonical
content = re.sub(r'<link rel="canonical" href="[^"]*" />', '<link rel="canonical" href="https://bilalsalmani.com/" />', content)

# Author
content = re.sub(r'<meta name="author" content="[^"]*" />', '<meta name="author" content="Bilal Salmani" />', content)

# Keywords & Robots
seo_keywords = '<meta name="keywords" content="Bilal Salmani, Bilal, software engineer, full-stack developer, freelance developer, Next.js developer, AI solutions, web development, app development, UI/UX designer, React, TypeScript, Python" />\n<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />'
if '<meta name="keywords"' in content:
    content = re.sub(r'<meta name="keywords" content="[^"]*" />', seo_keywords, content)
else:
    content = content.replace('<meta name="author" content="Bilal Salmani" />', f'<meta name="author" content="Bilal Salmani" />\n{seo_keywords}')

# OG tags
content = re.sub(r'<meta property="og:site_name" content="[^"]*" />', '<meta property="og:site_name" content="Bilal Salmani" />', content)
content = re.sub(r'<meta property="og:url" content="[^"]*" />', '<meta property="og:url" content="https://bilalsalmani.com/" />', content)
content = re.sub(r'<meta property="og:title" content="[^"]*" />', '<meta property="og:title" content="Bilal Salmani — Freelance Software Engineer, Full-Stack Developer &amp; AI Builder" />', content)
content = re.sub(r'<meta property="og:description" content="[^"]*" />', '<meta property="og:description" content="Freelance software engineer and full-stack developer building scalable web applications, mobile apps, and AI solutions for clients worldwide." />', content)
content = re.sub(r'<meta property="og:image:alt" content="[^"]*" />', '<meta property="og:image:alt" content="Bilal Salmani portfolio" />', content)

# Twitter tags
content = re.sub(r'<meta name="twitter:title" content="[^"]*" />', '<meta name="twitter:title" content="Bilal Salmani — Freelance Software Engineer, Full-Stack Developer &amp; AI Builder" />', content)
content = re.sub(r'<meta name="twitter:description" content="[^"]*" />', '<meta name="twitter:description" content="Freelance software engineer and full-stack developer building scalable web applications, mobile apps, and AI solutions for clients worldwide." />', content)

# JSON-LD Schema
schema = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Person",
            "@id": "https://bilalsalmani.com/#bilal",
            "name": "Bilal Salmani",
            "alternateName": ["Bilal", "Bilal Developer"],
            "url": "https://bilalsalmani.com",
            "jobTitle": "Freelance Software Engineer, Full-Stack Developer and AI Solutions Builder",
            "description": "Freelance full-stack developer, software engineer, and AI builder specializing in Next.js, React, Python, mobile apps, and scalable web platforms.",
            "knowsAbout": [
                "Full-Stack Development",
                "Software Engineering",
                "Artificial Intelligence",
                "Web Development",
                "App Development",
                "Next.js",
                "React",
                "TypeScript",
                "Python",
                "UI/UX Design"
            ],
            "alumniOf": {
                "@type": "EducationalOrganization",
                "name": "BCA Graduate"
            }
        },
        {
            "@type": "WebSite",
            "@id": "https://bilalsalmani.com/#website",
            "url": "https://bilalsalmani.com",
            "name": "Bilal Salmani — Portfolio",
            "publisher": {"@id": "https://bilalsalmani.com/#bilal"}
        }
    ]
}
schema_json = json.dumps(schema)
content = re.sub(r'<script type="application/ld\+json">.*?</script>', lambda m: f'<script type="application/ld+json">{schema_json}</script>', content, flags=re.DOTALL)

# 4. In-page textual references
content = re.sub(r'<span><b>Rishi\s+Thakor</b>', '<span><b>Bilal Salmani</b>', content, flags=re.IGNORECASE)
content = re.sub(r'<span><b>Rishi</b>', '<span><b>Bilal</b>', content, flags=re.IGNORECASE)

# Headline
content = re.sub(r'<span class="sr-only">Hi,\s*I\'m\s*Rishi[^<]*</span>', '<span class="sr-only">Hi, I\'m Bilal. I am a software engineer, full-stack developer, and AI solutions builder.</span>', content)
content = re.sub(r'Hi,\s*I\'m\s*Rishi\.', "Hi, I'm Bilal.", content)

# Mobile menu brand
content = content.replace('Rishi</span>', 'Bilal</span>')

# Footer
content = re.sub(r'©\s*<span data-fyear>\d+</span>\s*Rishi\s*Thakor', '© <span data-fyear>2026</span> Bilal Salmani', content)

# Contact form & emails
content = content.replace("['rishithakor218', 'gmail.com']", "['bilalsalmani', 'gmail.com']")
content = content.replace("Hi Rishi,", "Hi Bilal,")
content = content.replace("Rishi Thakor's ability card", "Bilal Salmani's ability card")
content = content.replace("document.title = TITLES[i] + ' — Rishi';", "document.title = TITLES[i] + ' — Bilal';")
content = content.replace("'rishi-mode'", "'bilal-mode'")
content = content.replace("'rishi-analytics'", "'bilal-analytics'")

with open('portfolio.html', 'w', encoding='utf-8') as f:
    f.write(content)

print("Updated portfolio.html successfully!", flush=True)
