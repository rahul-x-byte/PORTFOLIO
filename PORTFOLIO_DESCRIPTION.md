# Rahul M - AI & Data Science Portfolio Description

This portfolio is a modern, animated personal website created for Rahul M, a B.Tech Artificial Intelligence and Data Science student at Sri Ramakrishna Engineering College, Coimbatore. The website presents Rahul as an aspiring AI and Data Science developer with practical experience in machine learning, deep learning, computer vision, face analytics, and assistive technology.

The portfolio uses a cyberpunk-inspired visual style with neon colors, animated scanlines, a futuristic city background, glowing interface panels, reveal animations, and a custom cursor effect. This design direction gives the site a strong technology-focused identity and makes it suitable for an AI/ML profile. The layout is structured as a single-page portfolio with smooth section-based navigation, allowing visitors to quickly move through the main areas: Home, About, Work, Skills, Experience, Education, and Contact.

The hero section introduces Rahul with a bold statement: he is an AI and Data Science developer who builds practical AI systems. It highlights his main areas of interest, including computer vision, deep learning, face analytics, and assistive technology. The section also includes quick action buttons for viewing projects and contacting him, along with a compact profile stats card showing his CGPA, graduation year, and AI focus.

The About section gives visitors a short professional overview. It describes Rahul as an Artificial Intelligence and Data Science student with hands-on exposure to machine learning, computer vision, and deep learning through internships and academic projects. It also includes key personal and academic details such as location, program, college, and known languages.

The Work section highlights Rahul's selected AI projects. The first project, Vision Talk, is an intelligent blind assistance system that combines real-time object detection, scene understanding, and voice feedback. It uses technologies such as Python, OpenCV, Flask, PyTorch, YOLOv8, and BLIP. The second project, Face Analytics System, focuses on age and gender classification using face detection, confidence scoring, model evaluation, and real-world image testing. It includes tools and models such as RetinaFace, EfficientNet, NumPy, and Python.

The Skills section summarizes Rahul's technical and professional abilities. His programming skills include Python, SQL, Kotlin, and Java. His AI and Data Science strengths include machine learning, deep learning, computer vision, and natural language processing. The portfolio also lists tools and frameworks such as OpenCV, YOLOv8, Flask, PyTorch, RetinaFace, and EfficientNet. In addition to technical skills, the section highlights soft skills such as problem solving, teamwork, communication, and fast learning.

The Experience section presents Rahul's internship background. It includes an AI internship at Ciyes Systems Pvt. Ltd., where he developed and evaluated a face analytics system for age and gender classification using deep learning. It also includes an internship at Zomibi Gourmet, where he worked with POS software, handled customer orders, and strengthened his communication skills in a fast-paced environment.

The Education section covers Rahul's academic background and achievements. It includes his B.Tech in Artificial Intelligence and Data Science at Sri Ramakrishna Engineering College with a CGPA of 7.89, his higher secondary education at Aggarwal Matriculation Higher Secondary School with 89%, his role as an AI Ambassador in Vishwaguru Club, and certifications from Infosys, Celonis, ServiceNow CSA, and NPU Acceleration Using Hugging Face Models.

The Contact section is designed to encourage opportunities and collaboration. It states that Rahul is open to AI/ML internships and collaborations in computer vision, deep learning, and assistive technology. Visitors can contact him through email, phone, or LinkedIn, and the portfolio also displays his location in Coimbatore, Tamil Nadu.

Technically, the portfolio is built as a static frontend using HTML, CSS, and JavaScript, with a lightweight Node.js server for local hosting. The project is organized into separate folders for styling, animation scripts, and backend server logic. The CSS controls the visual identity, responsive layout, neon panels, project cards, timeline, and cyberpunk background effects. The JavaScript handles scroll reveal animations, active navigation state, and the animated custom cursor. The Node.js backend serves the portfolio page and static assets, automatically trying the next available port if the default port is busy.

Overall, this portfolio presents Rahul M as a motivated AI and Data Science student with a clear interest in building useful real-world AI systems. It combines a strong technical profile with an energetic futuristic design, making it suitable for internship applications, academic showcases, personal branding, and sharing project work with recruiters or collaborators.

## Tech Stack

The portfolio is built with a simple and lightweight web stack:

- HTML5: Used in `portfolio.html` to structure the full single-page portfolio, including the hero, about, work, skills, experience, education, contact, navigation, social links, and footer sections.
- CSS3: Used in `css/style.css` and `animation/effects.css` to control layout, colors, typography, responsive behavior, cyberpunk styling, glowing panels, project cards, timelines, and animation effects.
- JavaScript: Used in `animation/scroll.js` and `animation/cursor.js` for interactive behavior such as scroll reveal animations, active navigation highlighting, and the custom cursor trail.
- Node.js: Used in `backend/server.js` to run a lightweight local server for the portfolio.
- Native HTTP module: The backend uses Node's built-in `http` module, so no Express dependency is required.
- Google Fonts: The design uses Orbitron, Rajdhani, and Share Tech Mono to create a futuristic AI/developer visual style.
- CSS gradients and pseudo-elements: Used heavily for backgrounds, scanlines, borders, holographic panels, city skyline shapes, and neon lighting.
- Intersection Observer API: Used in JavaScript to detect when sections and elements enter the viewport.

## Project File Structure

- `portfolio.html`: Main portfolio page and all visible content.
- `css/style.css`: Main visual design, layout, colors, responsive rules, panels, cards, skyline background, navigation, sections, and contact styling.
- `animation/effects.css`: Animation-specific CSS, keyframes, custom cursor styling, reveal effects, glitch effects, scan effects, and motion accessibility rules.
- `animation/scroll.js`: Scroll reveal logic and active navigation section tracking.
- `animation/cursor.js`: Custom cursor dot, cursor ring, hover expansion, and smooth cursor-follow animation.
- `backend/server.js`: Local Node.js server that serves the portfolio and static files.
- `package.json`: Project metadata and the `npm start` command.
- `start-portfolio.bat`: Windows shortcut file for starting the portfolio.

## Animation Effects Included

### 1. Custom Cursor Animation

Files:

- `portfolio.html`
- `animation/cursor.js`
- `animation/effects.css`

Elements:

- `.cursor-dot`
- `.cursor-ring`
- `.cursor-ring.is-hovering`

How it works:

The portfolio hides the default mouse cursor on desktop and replaces it with a small glowing dot and a larger ring. The dot follows the mouse directly, while the ring follows with a slight delay using `requestAnimationFrame()`. When the user hovers over links, buttons, project cards, or skill cards, the cursor ring expands and changes color.

What to improve:

- Increase the cursor ring delay for a smoother floating effect.
- Add a click ripple effect when the user clicks.
- Add different cursor states for project cards, contact links, and navigation.
- Use blend modes to make the cursor feel more holographic.

### 2. Scroll Reveal Animation

Files:

- `portfolio.html`
- `animation/scroll.js`
- `animation/effects.css`

Classes:

- `.reveal`
- `.reveal.is-visible`

How it works:

Elements with the `.reveal` class start with low opacity, downward movement, and blur. When they enter the viewport, JavaScript adds `.is-visible`, making them fade in, slide upward, and sharpen into focus. This creates a smooth section-by-section loading effect while scrolling.

What to improve:

- Use different reveal directions for different sections.
- Add staggered delays for project cards, skill cards, timeline items, and education cards.
- Add scale or rotation for a stronger futuristic entrance.
- Reduce blur if the effect feels too heavy on low-end devices.

### 3. Active Navigation Highlight

Files:

- `portfolio.html`
- `animation/scroll.js`
- `css/style.css`

Classes:

- `.nav-link`
- `.nav-link.active`

How it works:

The JavaScript watches each section using the Intersection Observer API. When a section becomes visible, the matching navigation link receives the `.active` class. CSS then highlights the active link with a magenta neon background.

What to improve:

- Add an animated underline that slides between nav links.
- Add a small glowing indicator bar below the active section.
- Make the active transition smoother using transform or clip-path.

### 4. Glitch Title Animation

Files:

- `portfolio.html`
- `animation/effects.css`

Classes and keyframes:

- `.glitch-title`
- `.glitch-title::before`
- `.glitch-title::after`
- `@keyframes soft-flicker`
- `@keyframes glitch-top`
- `@keyframes glitch-bottom`

How it works:

The hero title uses pseudo-elements to create duplicated text layers. One layer is magenta and clipped to the top portion of the text, while the other is cyan and clipped to the bottom portion. These layers shift slightly at different times, creating a digital glitch effect. The main title also uses a soft flicker animation.

What to improve:

- Add random glitch bursts using JavaScript.
- Increase clip-path variation for a more broken signal effect.
- Add short horizontal scan slices across the text.
- Use `text-shadow` changes during the glitch for stronger intensity.

### 5. Futuristic City Background

Files:

- `portfolio.html`
- `css/style.css`
- `animation/effects.css`

Elements and classes:

- `.city-bg`
- `.moon`
- `.skyline`
- `.skyline-back`
- `.skyline-front`
- `.road-line`
- `@keyframes road-flow`

How it works:

The background is created with CSS gradients, pseudo-elements, and clipped skyline shapes. The city scene includes a glowing moon, grid overlay, layered skyline blocks, and a glowing road line. The road line uses animation to move slightly left and right, giving the background subtle motion.

What to improve:

- Animate the skyline lights with small blinking windows.
- Add parallax movement based on mouse position.
- Add moving light trails on the road line.
- Add a slow moon glow pulse.
- Add rain lines or digital particles for more atmosphere.

### 6. Scanline and Noise Overlay

Files:

- `portfolio.html`
- `css/style.css`

Classes:

- `.noise`
- `.scanlines`

How it works:

The noise layer uses an embedded SVG turbulence filter as a background image. The scanline layer uses a repeating linear gradient to create a retro display effect. Both are fixed over the page and use `pointer-events: none`, so they do not block interaction.

What to improve:

- Animate the noise background position.
- Lower opacity for a cleaner professional look.
- Add occasional screen flicker.
- Add horizontal distortion strips during hero title glitches.

### 7. Project Scan Beam

Files:

- `portfolio.html`
- `css/style.css`
- `animation/effects.css`

Classes and keyframes:

- `.scan-beam`
- `.vision-screen`
- `@keyframes scan-project`

How it works:

The Vision Talk project card has a horizontal scan beam that moves vertically across the project screen. It imitates an object-detection scanner passing over a computer vision feed.

What to improve:

- Add multiple scan beams with different speeds.
- Add glowing particles where the beam crosses target boxes.
- Add changing labels such as `object.detected`, `scene.scan`, or `voice.output`.
- Add hover-triggered scan speed changes.

### 8. Object Detection Target Jitter

Files:

- `portfolio.html`
- `css/style.css`
- `animation/effects.css`

Classes and keyframes:

- `.box`
- `.box-one`
- `.box-two`
- `@keyframes target-jitter`

How it works:

The project screen contains two detection boxes with green glowing borders. The boxes use a small stepped translation animation to simulate a live tracking lock.

What to improve:

- Add confidence score text near each box.
- Animate width and height slightly to mimic live detection.
- Add corner-only bounding boxes instead of full rectangles.
- Add hover effects that make the boxes lock onto new positions.

### 9. Face Analytics Lock Animation

Files:

- `portfolio.html`
- `css/style.css`
- `animation/effects.css`

Classes:

- `.face-screen`
- `.face-lock`
- `.data-line`
- `.line-one`
- `.line-two`
- `.line-three`
- `@keyframes data-pulse`

How it works:

The Face Analytics project card uses a magenta square face lock and cyan data bars. The data bars pulse horizontally to represent model output, classification confidence, and live analysis.

What to improve:

- Add facial landmark dots.
- Animate a face grid inside the lock box.
- Add labels such as `age.model`, `gender.model`, and `confidence`.
- Add a rotating corner bracket effect around the face lock.

### 10. Holographic Avatar Grid Pulse

Files:

- `portfolio.html`
- `css/style.css`
- `animation/effects.css`

Classes and keyframes:

- `.holo-card`
- `.avatar-grid`
- `.avatar-grid span`
- `@keyframes grid-pulse`

How it works:

The hero stat card contains a grid of small glowing squares. Each square has a staggered animation delay using a CSS variable, creating a pulsing holographic pattern.

What to improve:

- Turn the grid into a simple animated profile silhouette.
- Add random opacity changes for a live data-panel feel.
- Add hover interaction that expands the grid cells.
- Add color changes based on the displayed profile stats.

### 11. Neon Hover Effects

Files:

- `css/style.css`
- `animation/effects.css`

Classes:

- `.neon-btn`
- `.nav-link`
- `.social-rail a`
- `.project-card`
- `.skill-card`
- `.contact-grid a`

How it works:

Buttons, nav links, social links, and cards use color transitions, glowing shadows, border highlights, and small transform changes on hover. These effects make the interface feel interactive and responsive.

What to improve:

- Add card tilt on mouse move.
- Add border light sweeps on hover.
- Add button click compression using `transform: scale()`.
- Add animated gradient borders for project and skill cards.

### 12. Responsive Motion and Accessibility

Files:

- `css/style.css`
- `animation/effects.css`

Rules:

- `@media (prefers-reduced-motion: reduce)`
- `@media (max-width: 980px)`

How it works:

The portfolio disables animations and transitions when the user has reduced motion enabled. It also hides the custom cursor on smaller screens and touch devices where cursor effects are not useful.

What to improve:

- Keep reduced-motion support while adding new animations.
- Add lighter animation versions for mobile.
- Avoid heavy blur and large shadows on low-power devices.
- Test animation performance in Chrome DevTools Performance panel.

## Best Places to Improve Animation

- Improve `animation/effects.css` first, because it contains most keyframes and motion behavior.
- Improve `animation/cursor.js` if you want a more advanced cursor, click ripple, magnetic hover, or hover-specific cursor modes.
- Improve `animation/scroll.js` if you want more advanced section entrance effects, staggered reveals, or section-specific animations.
- Improve `css/style.css` if you want stronger neon visuals, better hover states, more detailed project screens, animated borders, or a richer city background.

## Suggested Animation Upgrade Ideas

- Add animated project-card borders that sweep around the card edges.
- Add mouse parallax to the hero window and city background.
- Add small floating particles in the hero section.
- Add a typing animation for the `SYSTEM: PORTFOLIO_BOOT / RAHUL_M` line.
- Add a loading intro screen before the portfolio appears.
- Add animated counters for CGPA, graduation year, and AI focus.
- Add hover tilt effects for project cards and skill cards.
- Add moving skyline window lights.
- Add a stronger face-recognition animation for the Face Analytics project.
- Add object detection confidence labels for the Vision Talk project.
- Add section transition lines that connect About, Work, Skills, Experience, and Education.
