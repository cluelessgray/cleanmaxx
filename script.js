(() => {
  'use strict';
  const root = document.getElementById('cmx-site');
  if (!root || root.dataset.initialized === 'true') return;
  root.dataset.initialized = 'true';
  const $ = (selector, scope = root) => scope.querySelector(selector);
  const $$ = (selector, scope = root) => Array.from(scope.querySelectorAll(selector));
  const STORAGE_KEY = 'cleanmaxx_studio_2026';
  const defaults = {
    name: 'Beanie', focus: 'Build a consistent routine', about: 'Focus on what I can control.',
    theme: 'graphite', compact: false, reducedMotion: false, introSeen: false,
    completed: [], habits: {}, habitDate: new Date().toLocaleDateString(), activity: [],
    gamePoints: 0, mythTaps: 0
  };
  let state;
  try { state = { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') }; }
  catch { state = { ...defaults }; }
  if (!Array.isArray(state.completed)) state.completed = [];
  if (!Array.isArray(state.activity)) state.activity = [];
  if (!state.habits || typeof state.habits !== 'object') state.habits = {};
  if (state.habitDate !== new Date().toLocaleDateString()) {
    state.habits = {};
    state.habitDate = new Date().toLocaleDateString();
  }

  const habits = [
    ['Keep skincare simple', 'Cleanse and moisturize in a way your skin tolerates'],
    ['Use sunscreen outdoors', 'Broad-spectrum SPF 30+ when exposed to daylight'],
    ['Make time to move', 'Walk, play a sport, or do comfortable exercise'],
    ['Prepare tomorrow', 'Set out clothes or organize your essentials'],
    ['Wind down', 'Make time for sleep and recovery']
  ];

  // Each lesson has five substantial reading notes. The writing is original and age-appropriate.
  const courses = [
    { id:'foundation', title:'The Foundation', icon:'✳', category:'Mindset', duration:'25 MIN', summary:'Set a realistic baseline and build habits that support your life instead of taking it over.', lessons:[
      { title:'Start with a realistic baseline', intro:'A useful plan starts with an honest look at what you can influence and what you cannot.', paragraphs:[
        'Separate adjustable choices from things that are largely outside your control. Haircuts, grooming, clothing fit, basic skincare, posture habits, and how you present yourself are practical places to begin. Inherited facial structure is not something a daily routine can reliably redesign.',
        'Write specific observations instead of harsh judgments. “My hair loses its shape by the afternoon” gives you something to experiment with. A broad statement such as “I look terrible” does not identify a useful next step and can make self-improvement feel hopeless.',
        'Choose only two or three priorities for your first few weeks. A simple skincare routine, a haircut that works with your natural hair, and clothes that fit comfortably are enough to create a sensible foundation. You do not need to overhaul everything simultaneously.',
        'Be careful when comparing yourself with photos online. Lighting, camera distance, lens distortion, posing, filters, makeup, and editing all change what an image looks like. A carefully selected picture is not an objective standard for everyday appearance.',
        'Your baseline is information, not a score. The point is to make daily life feel easier and help you feel more comfortable in your presentation. If tracking makes you preoccupied or anxious, take a break and focus on the rest of your life.'
      ]},
      { title:'Build consistency, not obsession', intro:'A routine should fit into an ordinary day without becoming the center of it.', paragraphs:[
        'Start with a few minutes in the morning and evening. Basic hygiene, skincare that your skin tolerates, a little grooming, and preparing clothes for the next day are enough. A long routine is not automatically a better routine.',
        'Attach habits to things you already do. After brushing your teeth, you might wash your face and moisturize. After changing in the evening, you might prepare tomorrow’s clothes. Existing habits make useful reminders.',
        'Keep your products and tools in convenient places. A comb near the mirror, clean towels in the bathroom, and an organized place for clothes reduce friction. The less effort a routine takes to begin, the easier it is to repeat.',
        'Track actions rather than rating your appearance each day. Results are affected by lighting, weather, stress, sleep, and natural variation. You can control whether you completed a habit; you cannot demand that your face or body look different every morning.',
        'Review your routine weekly. Keep the steps that are useful, remove unnecessary ones, and adjust around school, work, hobbies, and family life. A good routine supports your life instead of turning your life into a checklist.'
      ]}
    ]},
    { id:'skin', title:'Skin & Skincare', icon:'◌', category:'GROOMING', duration:'30 MIN', summary:'Understand gentle cleansing, moisturizing, sunscreen, and sensible acne care.', lessons:[
      { title:'A simple morning routine', intro:'A comfortable routine you can repeat is better than a shelf full of products.', paragraphs:[
        'Start with a gentle cleanser or a lukewarm water rinse, depending on how your skin feels. A cleanser should leave your face comfortable rather than tight or burning. Scrubbing harder does not make skin healthier.',
        'Apply a moisturizer that suits your skin. Lightweight lotions may feel more comfortable on oily skin, while a cream may work better for dry skin. The goal is to support the skin barrier, not to make your face feel coated.',
        'Use a broad-spectrum sunscreen of SPF 30 or higher when exposed to daylight. Apply it to exposed skin and reapply as directed, especially during extended outdoor time. A texture you like makes regular use more realistic.',
        'Introduce new products one at a time. If you begin several products together and your skin becomes irritated, it is difficult to identify the cause. Stop using a product that causes persistent burning, rash, or swelling.',
        'An effective starting routine can be inexpensive: cleanser, moisturizer, and sunscreen. Do not buy a creator’s entire product shelf without considering your skin, allergies, budget, and whether the products are suitable for you.'
      ]},
      { title:'Evening care and breakouts', intro:'Clean your skin without stripping it or attacking every blemish.', paragraphs:[
        'At the end of the day, gently wash away sweat, sunscreen, and everyday buildup. Use your fingertips, avoid rough brushes, and rinse with comfortable lukewarm water. Repeated harsh cleansing can make irritation worse.',
        'Moisturize after washing while the skin is slightly damp. If your face consistently feels tight, consider whether your cleanser is too harsh or you are washing too often. More cleansing does not automatically mean better results.',
        'Do not combine multiple strong exfoliants and acne treatments just because a video recommends the combination. Ingredients such as acids and retinoids can irritate skin if used incorrectly. Ask a qualified professional before trying a treatment you do not understand.',
        'Avoid picking, squeezing, or scraping blemishes. These actions can increase irritation and may contribute to marks or scars. Acne is not proof that you are dirty, and aggressively drying your face is not a reliable solution.',
        'If acne is painful, deep, persistent, leaving scars, or affecting your confidence, speak to a trusted adult and healthcare professional. They can help identify appropriate options. Prescription treatments should never be copied from an influencer’s routine.'
      ]}
    ]},
    { id:'hair', title:'Hair & Grooming', icon:'⌁', category:'GROOMING', duration:'35 MIN', summary:'Choose a haircut for your natural texture and refine the details of everyday grooming.', lessons:[
      { title:'Find a haircut that suits your hair', intro:'A great reference shows more than just the front of someone’s haircut.', paragraphs:[
        'Collect reference photos from the front, side, and back. A single front-facing picture does not tell a barber how the sides, neckline, or crown should look. Multiple views make the conversation much clearer.',
        'Consider your own hair texture, density, and growth direction. A style that looks effortless on thick straight hair may behave quite differently on fine, curly, or wavy hair. The haircut should work with your hair rather than fight it.',
        'Explain the detail you like in the reference. It might be the fringe, silhouette, taper, or amount of length on top. A barber can adapt that element to your hair instead of copying a different person’s haircut exactly.',
        'Think about the amount of styling you are willing to do each day. Some cuts need heat, product, and precise shaping; others look good with very little work. A haircut that fits your schedule is often the better choice.',
        'Take a photo of the result in ordinary lighting and note what you might change next time. Hair grows back, so each appointment is an opportunity to refine the shape. Learn how to style the cut before deciding it was a mistake.'
      ]},
      { title:'Styling and grooming details', intro:'A handful of simple techniques can make everyday grooming look intentional.', paragraphs:[
        'Learn how your hair behaves as it dries. Some textures benefit from a small amount of leave-in conditioner, while others need very little product. Begin with a small amount and add more only when necessary.',
        'Choose styling products by their finish and hold rather than their marketing. Creams can create a softer finish; clays and pastes can add texture. Product names are not standardized, so test a small amount in your own hair.',
        'Use heat cautiously. Keep a dryer moving, avoid high heat close to the scalp, and do not repeatedly pass a hot tool over the same area. Heat protection can help, but it does not make excessive heat harmless.',
        'Keep grooming tools clean and in good condition. Trim nails comfortably, clean glasses, and keep facial hair tidy if you choose to have it. Avoid aggressive eyebrow shaping or experimenting with products near your eyes.',
        'If your scalp becomes painful, unusually itchy, or persistently irritated, do not hide the problem under more styling products. A healthcare professional can help identify the cause. Grooming is about comfort and care, not constant correction.'
      ]}
    ]},
    { id:'style', title:'Personal Style', icon:'◇', category:'STYLE', duration:'30 MIN', summary:'Learn fit, proportion, color, and how to create outfit combinations you enjoy wearing.', lessons:[
      { title:'Make fit your foundation', intro:'Clothing feels intentional when the proportions work and you are comfortable moving in it.', paragraphs:[
        'Look at shoulder seams on tops. They often provide a useful reference for where a shirt should sit, although an intentionally oversized design may place them lower. What matters is that the proportions feel deliberate.',
        'Check sleeve and body lengths. Your sleeves should not constantly get in the way, and a shirt should sit comfortably when you reach, sit, or move. Pants should not need constant adjustment throughout the day.',
        'Understand the difference between relaxed and oversized clothing. Relaxed items have more room without necessarily looking dramatically large. Oversized clothing uses volume intentionally, so balancing the top and bottom can help the outfit feel composed.',
        'Try clothing while standing and sitting. A garment that looks fine for a moment in a mirror may feel uncomfortable after an hour. Comfort is part of a good outfit, not something to sacrifice for a photo.',
        'You do not need expensive brands. A well-fitting basic shirt, clean jeans, and shoes in good condition can look more considered than a collection of costly pieces that do not work together.'
      ]},
      { title:'Build a wardrobe that works together', intro:'A small collection of versatile pieces can create many different outfits.', paragraphs:[
        'Start with neutral colors you already like: black, white, grey, navy, tan, or brown. These colors are easy to combine, and they provide a foundation for more distinctive items.',
        'Choose one or two accent colors that feel like your style. A green hoodie, blue jacket, or burgundy accessory can give an outfit personality without requiring every piece to compete for attention.',
        'Balance visual interest. When one item is bold, let the other pieces support it. A statement jacket may work best with a simple shirt and jeans. Several competing focal points can make an outfit feel busy.',
        'Build outfit rotations from what you own. Notice which jeans work with which shoes, which shirts layer well, and which pieces you avoid because the fit or feel is wrong. Take photos of combinations you like for future reference.',
        'Buy deliberately. Before purchasing an item, ask whether it works with several pieces you already own and whether you will genuinely wear it. Style is about expressing yourself, not constantly replacing your wardrobe.'
      ]}
    ]},
    { id:'fitness', title:'Fitness & Recovery', icon:'↗', category:'WELLBEING', duration:'35 MIN', summary:'Build a balanced relationship with movement, strength, nutrition, and recovery.', lessons:[
      { title:'Movement and strength basics', intro:'Fitness should improve your health, ability, and energy — not punish your body.', paragraphs:[
        'Choose movement you genuinely enjoy: walking, cycling, swimming, a sport, dancing, or supervised strength training. Enjoyment helps exercise become a normal part of life instead of something you force yourself to do.',
        'Build up gradually. If you are new to a type of exercise, begin with manageable sessions and allow your body to adapt. Sudden jumps in intensity or volume can cause soreness and injury.',
        'Learn basic movement patterns such as squatting, hinging, pushing, pulling, carrying, and stabilizing. You do not need an elaborate workout to develop a useful foundation. Technique and control come first.',
        'Use appropriate supervision and resistance, especially when learning strength exercises. Do not attempt maximal lifts or intense challenges just because a clip makes them look easy. A qualified coach can help with technique and progression.',
        'Make recovery part of the plan. Rest days, comfortable pacing, and enough sleep support your ability to keep moving. Training at maximum intensity every day is not necessary and may make consistency harder.'
      ]},
      { title:'Food, hydration, and recovery', intro:'Your body needs regular nourishment and rest to support everyday life and activity.', paragraphs:[
        'Eat regular, satisfying meals and snacks. A varied pattern that includes carbohydrates, protein, fats, fruit, and vegetables supports energy and normal development. There is no need to create a list of forbidden foods.',
        'Drink water regularly, especially when active or in hot weather. You do not need extreme water targets or complicated products for ordinary daily activity. Hydration should support your comfort and needs.',
        'Avoid aggressive cutting, calorie restriction, dehydration, or chasing a particular body-fat percentage. These approaches can be harmful, especially while you are still growing. If you have nutrition concerns, ask a qualified professional.',
        'Sleep is a part of recovery, not optional time left over after everything else. Keep a steady bedtime when possible and create a wind-down routine that helps you put away late-night scrolling.',
        'If food, weight, or exercise starts dominating your thoughts, talk with a trusted adult or healthcare professional. A healthy routine should give you more energy and freedom, not make you feel trapped by numbers.'
      ]}
    ]},
    { id:'presence', title:'Posture & Presence', icon:'◎', category:'PRESENTATION', duration:'30 MIN', summary:'Build comfortable posture habits and understand photo presentation and facial trends.', lessons:[
      { title:'Comfortable posture and presence', intro:'Posture is about comfortable movement, not holding a rigid pose all day.', paragraphs:[
        'Notice how you sit, stand, and use your phone. Staying in one position for long periods can make anyone feel stiff. Change positions regularly and take short movement breaks rather than trying to hold one perfect pose.',
        'When standing, allow your weight to feel balanced and your shoulders to rest naturally. Avoid forcing your chest upward, locking your knees, or pulling your shoulders backward as hard as possible. Comfortable alignment should not feel strained.',
        'Set up your desk or gaming area so you can look forward without constantly bending your neck. Support your arms when useful, and take regular breaks to stand, stretch gently, and walk around.',
        'If an activity causes pain, change your setup and seek appropriate advice if discomfort persists. Pain is not proof that a posture technique is working. Exercises should be suitable for you and should not cause sharp discomfort.',
        'For everyday presence, a relaxed expression and comfortable movement are enough. You do not need to monitor every angle or force yourself into an unnatural pose in every conversation.'
      ]},
      { title:'Photos, facial structure, and online trends', intro:'Be skeptical of claims that promise major structural changes through simple tricks.', paragraphs:[
        'Lighting and camera distance influence photos substantially. A phone lens held very close can distort proportions, making features nearer the lens look larger. Soft light and a comfortable camera distance often create a more representative photo.',
        'Take a few natural photos rather than forcing one exact expression. A still image captures a fraction of a second and cannot represent how people experience you in person. Real-life presence includes movement, personality, and conversation.',
        'Internet trends often promote mewing, hard chewing, jaw trainers, and exaggerated tongue positioning as ways to transform facial structure. Strong claims that these routines can reliably reshape someone’s face are not well established.',
        'Do not hit, compress, or intentionally injure facial bones. Bonesmashing is not a safe or evidence-based way to change facial structure. Repeated impacts can cause fractures, dental injury, nerve damage, scarring, and lasting problems.',
        'If you have concerns about your bite, jaw pain, breathing, or dental development, speak with a qualified dentist or healthcare professional. For everyday presentation, focus on safe grooming, a haircut you like, and comfortable posture.'
      ]}
    ]},
    { id:'confidence', title:'Confidence & Social Skills', icon:'✦', category:'MINDSET', duration:'30 MIN', summary:'Practice conversation, self-respect, and social habits that matter beyond appearance.', lessons:[
      { title:'Become comfortable in your own presence', intro:'Confidence grows through small experiences, not a perfect appearance or a scripted persona.', paragraphs:[
        'Confidence does not mean never feeling nervous. It means being willing to take part even when something feels awkward. Most people are focused on their own day, so a minor conversational stumble usually matters less than it feels.',
        'Use approachable basics: offer a natural greeting, make comfortable eye contact, and listen to what the other person says. You do not have to perform a character or copy a creator’s mannerisms to be interesting.',
        'Build confidence in areas unrelated to appearance. Learn a skill, participate in a hobby, spend time with friends, and follow through on responsibilities. These experiences make your identity broader than how you look.',
        'Be reliable. Show up when you say you will, communicate clearly, and treat people respectfully. These actions affect how others experience you much more meaningfully than online ratings or arbitrary measurements.',
        'Appearance goals should be one small part of personal growth. Feeling comfortable in your clothes, taking care of yourself, enjoying your interests, and connecting with people are all valuable outcomes.'
      ]},
      { title:'Have more natural conversations', intro:'Good conversations come from shared experiences, curiosity, and mutual effort.', paragraphs:[
        'Start with something you share: a class, hobby, event, game, or funny moment. A simple observation can be enough to open a conversation. You do not need an elaborate line.',
        'Balance questions with your own thoughts. Instead of asking question after question, share a short related experience. That gives the other person something to respond to and helps the conversation feel mutual.',
        'Listen for details that interest you. If someone mentions a show, sport, or band, follow that topic or share what you know. You do not need to treat a conversation like a checklist of questions.',
        'Pay attention to signals without analyzing every message. If someone seems busy, gives short replies, or does not continue the conversation, give them space. Interest should be mutual; pressure cannot create a genuine connection.',
        'Practice in low-pressure settings. Say hello to classmates, teammates, and people you already know. Repetition makes interaction feel more natural, and not every conversation needs to become a friendship or relationship.'
      ]}
    ]},
    { id:'myths', title:'Myth Check: Hardmaxxing', icon:'⚑', category:'EVIDENCE', duration:'35 MIN', summary:'Separate useful self-care from unsupported claims, risky interventions, and dangerous shortcuts.', lessons:[
      { title:'Evaluate an appearance claim', intro:'A dramatic transformation video is not the same as reliable evidence.', paragraphs:[
        'Ask exactly what a person is claiming. “This moisturizer makes my skin feel less dry” is different from “this routine permanently changes facial bones.” Specific claims need evidence that actually measures the promised result.',
        'Look for qualified sources and relevant professional guidance. A creator’s personal experience may be interesting, but it cannot establish that a technique is safe or effective for everyone. Verify medical claims independently.',
        'Be cautious with before-and-after images. Lighting, angle, lens distortion, facial expression, grooming, editing, and timing can all change the result. A pair of photographs does not prove that a product or technique caused the difference.',
        'Look for omitted risks. Does the person explain side effects, who should avoid the method, what happens if something goes wrong, and what evidence supports it? A video showing only benefits is not a balanced explanation.',
        'Consider incentives. Creators may earn money from products, coaching, memberships, or promoting a particular ideal. That does not automatically make everything they say false, but it is a reason to verify claims rather than accept them.'
      ]},
      { title:'Why dangerous shortcuts are not worth it', intro:'A quick transformation claim does not make injury or unprescribed treatment a good idea.', paragraphs:[
        'Bonesmashing is an online trend that suggests repeated blunt force can create a more attractive facial structure. It is not a safe, evidence-based method of reshaping facial bones. Intentionally striking your face can cause serious harm.',
        'Facial impacts can cause fractures, dental damage, nerve injury, swelling, scarring, and long-term functional problems. Injury does not guarantee a controlled cosmetic result, and complications can leave someone with lasting pain or worse appearance.',
        'Do not use hormones, testosterone, peptides, anabolic drugs, or prescription medication for appearance goals without legitimate medical care. These substances can affect health and development. A streamer’s routine is not a medical assessment.',
        'Be careful with extreme dieting, dehydration, unregulated supplements, cosmetic injections, and aggressive at-home procedures. Natural marketing does not guarantee safety, and a cosmetic trend is not a substitute for qualified professional guidance.',
        'If you have injured yourself, stop and seek medical care. Severe pain, vision changes, numbness, unusual swelling, trouble breathing, or dental injury deserve prompt professional attention. The mini-game here rewards spotting misinformation — not physical impacts.'
      ]}
    ]}
  ];

  let currentView = 'dashboard';
  let selectedCourse = 'foundation';
  let selectedLesson = 0;
  let searchQuery = '';
  let activeGame = '';
  let quizIndex = 0;
  let quizAnswers = [];
  let toastTimer = 0;
  let ringFrame = 0;
  let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;

  const questions = [
    { q:'What is a sensible basic morning skincare routine?', a:['A harsh scrub and several strong acids','Gentle cleansing, moisturizer, and sunscreen','A different new product every day'], correct:1, why:'A simple, repeatable routine is easier on your skin and easier to maintain.' },
    { q:'A skincare product repeatedly burns your face. What should you do?', a:['Use extra to force your skin to adapt','Scrub the area harder','Stop using it and seek advice if irritation persists'], correct:2, why:'Persistent irritation is a signal to stop and reassess, not push through.' },
    { q:'What should influence your haircut choice?', a:['Your natural hair texture and growth pattern','Only the model’s face shape','The most expensive styling product'], correct:0, why:'A cut should work with your hair and maintenance preferences.' },
    { q:'What is bonesmashing?', a:['A proven facial exercise','A dangerous internet myth involving facial impacts','A recommended jaw-strength routine'], correct:1, why:'Intentionally striking facial bones can cause serious injury. It is not a safe reshaping method.' },
    { q:'What is a balanced approach to fitness?', a:['Extreme cutting and daily maximum effort','Skipping meals to improve definition','Enjoyable movement, balanced training, food, and rest'], correct:2, why:'A sustainable routine supports health and is easier to maintain.' }
  ];

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (error) { console.warn('CLEANMAXX could not save locally:', error); }
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[char]);
  }
  function percent(done, total) { return total ? Math.round(done / total * 100) : 0; }
  function totalLessons() { return courses.reduce((sum, course) => sum + course.lessons.length, 0); }
  function completedLessons() { return state.completed.length; }
  function countCourseDone(course) { return course.lessons.filter((lesson, i) => state.completed.includes(`${course.id}-${i}`)).length; }
  function logActivity() {
    const today = new Date().toLocaleDateString();
    if (!state.activity.includes(today)) state.activity.push(today);
    state.activity = state.activity.slice(-60);
  }
  function currentStreak() {
    let count = 0;
    const today = new Date();
    for (let offset = 0; offset < 60; offset++) {
      const day = new Date(today); day.setDate(today.getDate() - offset);
      if (state.activity.includes(day.toLocaleDateString())) count++;
      else if (offset !== 0) break;
    }
    return count;
  }
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  function updateTheme() {
    root.classList.remove('theme-graphite','theme-paper','theme-violet','theme-ocean','theme-moss');
    root.classList.add(`theme-${['graphite','paper','violet','ocean','moss'].includes(state.theme) ? state.theme : 'graphite'}`);
    root.classList.toggle('reduced-motion', !!state.reducedMotion);
    root.classList.toggle('compact', !!state.compact);
    updateCursorMode();
  }
  function habitMarkup(item, index) {
    const done = !!state.habits[index];
    return `<div class="habit-row"><button class="habit-check ${done ? 'done' : ''}" data-habit="${index}" aria-label="Toggle ${escapeHTML(item[0])}" aria-pressed="${done}">${done ? '✓' : ''}</button><b>${escapeHTML(item[0])}</b><small>${escapeHTML(item[1])}</small></div>`;
  }
  function courseCard(course) {
    const progress = percent(countCourseDone(course), course.lessons.length);
    return `<article class="panel course-card" data-course="${course.id}" role="button" tabindex="0" aria-label="Open ${escapeHTML(course.title)}">
      <div class="course-top"><span class="course-icon">${course.icon}</span><span class="category-tag">${escapeHTML(course.category)}</span></div>
      <h3>${escapeHTML(course.title)}</h3><p>${escapeHTML(course.summary)}</p>
      <div class="track"><span style="width:${progress}%"></span></div>
      <div class="course-card-foot"><span>${course.lessons.length} LESSONS · ${course.duration}</span><b>${progress}% &nbsp;↗</b></div>
    </article>`;
  }
  function dashboardView() {
    const courseProgress = percent(completedLessons(), totalLessons());
    const habitsDone = habits.filter((item, index) => !!state.habits[index]).length;
    const nextCourse = courses.find(course => countCourseDone(course) < course.lessons.length) || courses[0];
    const nextLesson = nextCourse.lessons[countCourseDone(nextCourse)] || nextCourse.lessons[0];
    return `<div class="view dashboard-view">
      <header class="page-head"><div><div class="eyebrow">YOUR STUDIO / OVERVIEW</div><h1>Welcome back, ${escapeHTML(state.name)}.</h1><p>Keep the basics consistent. You do not need an extreme routine to make meaningful progress.</p></div><button class="button button-quiet button-small" data-nav="routine">Today’s routine <span>↗</span></button></header>
      <div class="grid stats-grid">
        <div class="panel stat-card"><div class="stat-top"><span>LEARNING PROGRESS</span><i class="stat-icon">↗</i></div><div class="stat-value">${courseProgress}%</div><div class="stat-caption">${completedLessons()} of ${totalLessons()} lessons completed</div></div>
        <div class="panel stat-card"><div class="stat-top"><span>DAILY ESSENTIALS</span><i class="stat-icon">✓</i></div><div class="stat-value">${habitsDone}<span style="font-size:13px;color:var(--muted)"> / 5</span></div><div class="stat-caption">Habits checked today</div></div>
        <div class="panel stat-card"><div class="stat-top"><span>ACTIVE DAYS</span><i class="stat-icon">◷</i></div><div class="stat-value">${currentStreak()}</div><div class="stat-caption">Consecutive active days</div></div>
        <div class="panel stat-card"><div class="stat-top"><span>MYTH POINTS</span><i class="stat-icon">✳</i></div><div class="stat-value">${state.gamePoints}</div><div class="stat-caption">Earned by spotting bad advice</div></div>
      </div>
      <div class="grid dashboard-hero">
        <section class="panel focus-card"><span class="pill">YOUR CURRENT FOCUS</span><h2>${escapeHTML(state.focus || 'Build a consistent routine')}</h2><p>Work on the things you can control: grooming, style, fitness, confidence, and healthy everyday habits.</p><button class="button button-primary button-small" data-nav="routine">Open daily routine <span>↗</span></button></section>
        <section class="panel continue-card"><div><div class="eyebrow">CONTINUE LEARNING</div><div class="continue-icon">${nextCourse.icon}</div><h3>${escapeHTML(nextCourse.title)}</h3><p>${escapeHTML(nextLesson.title)}</p></div><div><div class="track"><span style="width:${percent(countCourseDone(nextCourse), nextCourse.lessons.length)}%"></span></div><div class="track-foot"><span>${countCourseDone(nextCourse)} / ${nextCourse.lessons.length} LESSONS</span><button data-course="${nextCourse.id}">CONTINUE ↗</button></div></div></section>
      </div>
      <div class="section-heading"><div><div class="eyebrow">YOUR LEARNING PATH</div><h2>Explore the academy</h2></div><button class="app-button" data-nav="academy">ALL COURSES ↗</button></div>
      <div class="grid course-grid">${courses.slice(0,3).map(courseCard).join('')}</div>
      <div class="grid dashboard-lower">
        <section class="panel habit-mini"><div class="habit-title">TODAY’S ESSENTIALS</div>${habits.slice(0,3).map(habitMarkup).join('')}</section>
        <section class="panel quote-mini"><div class="eyebrow">A SMALL REMINDER</div><blockquote>“You do not need to become someone else to take better care of yourself.”</blockquote><p>Use this studio to support your life — not to turn your appearance into a full-time job.</p></section>
      </div>
      <div class="footer-note">General educational guidance only. Personal health concerns belong with a qualified professional.</div>
    </div>`;
  }
  function academyView() {
    const filtered = courses.filter(course => `${course.title} ${course.summary} ${course.category}`.toLowerCase().includes(searchQuery.toLowerCase()));
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">THE CLEANMAXX CURRICULUM</div><h1>Academy.</h1><p>Detailed lessons covering grooming, style, health, social confidence, and how to recognize unreliable appearance advice.</p></div><span class="pill">${courses.length} LEARNING PATHS</span></header>
      <div class="panel search-wrap"><input class="search-input" id="course-search" type="search" placeholder="Search courses and topics…" value="${escapeHTML(searchQuery)}" aria-label="Search courses"></div>
      <div class="grid academy-results" id="academy-results">${filtered.map(courseCard).join('') || '<div class="panel" style="padding:22px;grid-column:1/-1;color:var(--muted);font-size:9px">No matching courses. Try another search.</div>'}</div>
      <div class="callout"><b>About the curriculum.</b> The topic map is informed by publicly available themes from Zeta Looksmaxxing and Clavicular. All lesson text is newly written. Dangerous practices and unsupported medical claims are treated critically, not taught as instructions.</div>
      <div class="footer-note">These lessons are general education, not medical, nutritional, dermatological, or mental-health advice.</div>
    </div>`;
  }
  function lessonView() {
    const course = courses.find(item => item.id === selectedCourse) || courses[0];
    const lesson = course.lessons[selectedLesson] || course.lessons[0];
    const id = `${course.id}-${selectedLesson}`;
    const completed = state.completed.includes(id);
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">ACADEMY / ${escapeHTML(course.category)}</div><h1>${escapeHTML(course.title)}.</h1><p>${escapeHTML(course.summary)}</p></div><button class="app-button" data-nav="academy">← ALL COURSES</button></header>
      <div class="grid lesson-layout">
        <aside class="panel lesson-menu"><div class="lesson-menu-title">COURSE CONTENT</div>${course.lessons.map((item,index)=>`<button class="lesson-link ${index===selectedLesson?'active':''}" data-lesson="${index}"><span class="lesson-number">${state.completed.includes(`${course.id}-${index}`)?'✓':String(index+1).padStart(2,'0')}</span><span><b>${escapeHTML(item.title)}</b><small>${state.completed.includes(`${course.id}-${index}`)?'COMPLETED':`LESSON ${index+1} · 5 NOTES`}</small></span></button>`).join('')}</aside>
        <section class="panel lesson-panel"><div class="lesson-panel-inner"><div class="lesson-meta"><span class="pill">LESSON ${selectedLesson+1} OF ${course.lessons.length}</span><span class="eyebrow">${completed?'COMPLETED':'IN PROGRESS'}</span></div><div class="eyebrow">${escapeHTML(course.category)} / CLEANMAXX ACADEMY</div><h2 class="lesson-title">${escapeHTML(lesson.title)}</h2><p class="lesson-intro">${escapeHTML(lesson.intro)}</p>
          <div class="lesson-paragraphs">${lesson.paragraphs.map((paragraph,index)=>`<div class="lesson-paragraph"><strong>NOTE ${String(index+1).padStart(2,'0')}</strong>${escapeHTML(paragraph)}</div>`).join('')}</div>
          <div class="callout"><b>Apply it thoughtfully.</b> Take what is useful, ignore what is not relevant, and never put your health at risk for an appearance trend.</div>
          <div class="lesson-actions"><button class="app-button" data-lesson-prev ${selectedLesson===0?'disabled':''}>← PREVIOUS</button><div style="display:flex;gap:7px"><button class="app-button ${completed?'':'primary'}" data-lesson-complete>${completed?'✓ COMPLETED':'MARK COMPLETE'}</button><button class="app-button" data-lesson-next ${selectedLesson===course.lessons.length-1?'disabled':''}>NEXT →</button></div></div>
        </div></section>
      </div><div class="footer-note">Original educational summaries informed by publicly listed topics. Private or paid course transcripts are not reproduced.</div>
    </div>`;
  }
  function routineView() {
    const done = habits.filter((item,index)=>!!state.habits[index]).length;
    const progress = percent(done,habits.length);
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">SMALL ACTIONS / EVERYDAY CONSISTENCY</div><h1>Daily routine.</h1><p>A flexible checklist to support self-care. It is not a test, and you do not need to complete every item every day.</p></div><span class="pill">${new Date().toLocaleDateString(undefined,{weekday:'short',month:'short',day:'numeric'}).toUpperCase()}</span></header>
      <div class="grid routine-grid"><section class="panel routine-panel"><div class="eyebrow">TODAY’S CHECKLIST</div><h2 style="font-size:17px;margin:7px 0">The essentials</h2><p style="font-size:8px;line-height:1.6;color:var(--muted)">Check off a habit when you have done it. Keep the routine comfortable and realistic.</p>${habits.map(habitMarkup).join('')}<button class="app-button" style="margin-top:12px" data-action="reset-habits">RESET TODAY’S CHECKS</button></section>
      <section class="panel routine-score"><div class="eyebrow">DAILY COMPLETION</div><div class="score-number">${progress}<span style="font-size:15px;color:var(--muted)">%</span></div><div class="track"><span style="width:${progress}%"></span></div><p>${done} of ${habits.length} essentials checked. A missed habit is an opportunity to try again tomorrow.</p><div class="callout"><b>Keep it flexible.</b> Never skip meals, lose sleep, or overexercise just to finish a checklist.</div></section></div>
    </div>`;
  }
  function progressView() {
    const progress = percent(completedLessons(), totalLessons());
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">YOUR ACTIVITY / OVER TIME</div><h1>Progress.</h1><p>These numbers measure actions inside this workspace — not attractiveness or personal worth.</p></div><button class="app-button" data-nav="academy">CONTINUE LEARNING ↗</button></header>
      <div class="grid progress-grid"><section class="panel progress-card"><div class="eyebrow">TOTAL COURSE PROGRESS</div><div class="progress-number">${progress}%</div><div class="track"><span style="width:${progress}%"></span></div><p style="font-size:8px;color:var(--muted);margin:9px 0 0">${completedLessons()} of ${totalLessons()} lessons completed</p></section><section class="panel progress-card"><div class="eyebrow">ACTIVE DAYS</div><div class="progress-number">${currentStreak()}</div><p style="font-size:8px;line-height:1.65;color:var(--muted)">Consecutive days with at least one recorded action.</p></section></div>
      <div class="section-heading"><div><div class="eyebrow">COURSE BREAKDOWN</div><h2>Learning activity</h2></div></div><section class="panel" style="padding:17px">${courses.map(course=>`<div class="bar-row"><span>${escapeHTML(course.title)}</span><div class="track"><span style="width:${percent(countCourseDone(course),course.lessons.length)}%"></span></div><span>${countCourseDone(course)}/${course.lessons.length}</span></div>`).join('')}</section>
      <div class="section-heading"><div><div class="eyebrow">YOUR RECORD</div><h2>Myth points</h2></div></div><section class="panel progress-card" style="display:flex;align-items:center;justify-content:space-between"><div><h3 style="font-size:11px;margin:0 0 5px">Earned in the arcade</h3><p style="font-size:8px;color:var(--muted);margin:0">Points come from games that reward critical thinking.</p></div><div class="progress-number" style="margin:0">${state.gamePoints}</div></section></div>`;
  }
  function profileView() {
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">YOUR SPACE / YOUR PREFERENCES</div><h1>Profile.</h1><p>Set a name and focus that feel useful. Change them whenever your priorities change.</p></div></header>
      <div class="grid profile-grid"><section class="panel profile-card"><div class="profile-big-avatar">${escapeHTML((state.name||'C').trim().charAt(0).toUpperCase())}</div><h3>${escapeHTML(state.name)}</h3><p>Personal improvement workspace</p><span class="pill">MEMBER PROFILE</span><div style="text-align:left;border-top:1px solid var(--line);margin-top:17px;padding-top:14px"><div class="eyebrow">COURSE COMPLETION</div><div style="font-size:22px;font-weight:800;margin-top:6px">${percent(completedLessons(),totalLessons())}%</div></div></section>
      <form class="panel profile-form" id="profile-form"><div class="eyebrow">PERSONAL DETAILS</div><h2 style="font-size:17px;margin:7px 0 17px">Your profile</h2><div class="form-field"><label for="profile-name">DISPLAY NAME</label><input id="profile-name" name="name" maxlength="24" value="${escapeHTML(state.name)}"></div><div class="form-field"><label for="profile-focus">CURRENT FOCUS</label><input id="profile-focus" name="focus" maxlength="70" value="${escapeHTML(state.focus)}"></div><div class="form-field"><label for="profile-about">PERSONAL NOTE</label><textarea id="profile-about" name="about" maxlength="260">${escapeHTML(state.about)}</textarea></div><button class="app-button primary" type="submit">SAVE PROFILE →</button></form></div></div>`;
  }
  function settingsView() {
    const themes = [['graphite','Graphite','#090d0b','#c8f28f'],['paper','Paper','#f2f5ef','#618a3c'],['violet','Violet','#0d0b12','#c9a9ff'],['ocean','Ocean','#091116','#8fd9e7'],['moss','Moss','#0b110c','#b8e49a']];
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">MAKE THE STUDIO YOURS</div><h1>Settings.</h1><p>Choose a theme, adjust motion, and manage your workspace data.</p></div></header>
      <div class="grid settings-grid"><section class="panel settings-card"><div class="eyebrow">APPEARANCE</div><h3>Color theme</h3><p>Choose the palette that feels best to use.</p><div class="theme-options">${themes.map(theme=>`<button class="theme-choice ${state.theme===theme[0]?'selected':''}" data-theme="${theme[0]}"><div class="theme-swatch" style="background:linear-gradient(135deg,${theme[2]} 55%,${theme[3]} 55%)"></div><b>${theme[1]}</b></button>`).join('')}</div></section>
      <section class="panel settings-card"><div class="eyebrow">INTERFACE</div><h3>Display preferences</h3><p>Adjust spacing and movement to your comfort.</p><div class="setting-row"><div><b>Compact layout</b><small>Reduce spacing in the workspace</small></div><button class="switch ${state.compact?'on':''}" data-toggle="compact" aria-label="Toggle compact layout" aria-pressed="${state.compact}"></button></div><div class="setting-row"><div><b>Reduce motion</b><small>Minimize animations and cursor effects</small></div><button class="switch ${state.reducedMotion?'on':''}" data-toggle="reducedMotion" aria-label="Toggle reduced motion" aria-pressed="${state.reducedMotion}"></button></div></section>
      <section class="panel settings-card"><div class="eyebrow">YOUR DATA</div><h3>Browser storage</h3><p>Your profile, preferences, and progress are saved locally in this browser. Nothing is uploaded to a CLEANMAXX server.</p><button class="app-button" data-action="export">EXPORT WORKSPACE JSON ↓</button><button class="app-button" style="margin-left:6px" data-action="replay-intro">REPLAY INTRO ↗</button></section>
      <section class="panel settings-card"><div class="eyebrow">RESET</div><h3>Start fresh</h3><p>This resets course progress, profile details, settings, and local data. Export a backup first if you want to keep a copy.</p><button class="app-button" data-action="reset">RESET WORKSPACE</button></section></div>
      <div class="footer-note">Local-first workspace. Clearing this browser’s site data may remove saved progress. Export a JSON backup to keep a copy.</div></div>`;
  }
  function arcadeView() {
    if (activeGame === 'bones') return bonesGameView();
    if (activeGame === 'quiz') return quizGameView();
    return `<div class="view"><header class="page-head"><div><div class="eyebrow">PLAY / LEARN / REPEAT</div><h1>Arcade.</h1><p>Small games that reward useful knowledge and spotting ridiculous internet claims.</p></div><span class="pill">${state.gamePoints} MYTH POINTS</span></header>
      <div class="grid arcade-grid"><section class="panel game-card"><div class="eyebrow">GAME 01 / SATIRE</div><div class="game-art">🦴</div><h3>Bonesmash Myth Lab</h3><p>Tap the fake bone to break the misinformation meter. The only thing getting smashed is the myth.</p><button class="button button-primary button-small" data-game="bones">PLAY MYTH LAB ↗</button></section><section class="panel game-card"><div class="eyebrow">GAME 02 / KNOWLEDGE</div><div class="game-art">✳</div><h3>Routine Rush</h3><p>Test your knowledge of skincare, grooming, fitness, and sensible self-care.</p><button class="button button-primary button-small" data-game="quiz">START THE QUIZ ↗</button></section></div>
      <div class="callout"><b>Reality check.</b> Bonesmashing is a parody game. Never hit or intentionally injure your face. Facial impacts can cause fractures, nerve damage, and serious lasting harm.</div></div>`;
  }
  function bonesGameView() {
    const count = state.mythTaps % 10;
    return `<div class="view game-view"><button class="app-button" data-game="">← ARCADE</button><div class="eyebrow" style="margin-top:19px">GAME 01 / MYTH LAB</div><h1 style="font-size:31px;margin:8px 0">Break the myth.</h1><p style="font-size:9px;color:var(--muted);line-height:1.7">This is a parody clicker. You are not hitting anything real. Each tap removes a layer of misinformation.</p><div class="game-stage"><div class="eyebrow">MISINFORMATION LEVEL</div><span class="bone" id="game-bone">🦴</span><h2 style="font-size:17px">The bonesmashing myth</h2><p style="font-size:8px;color:var(--muted)">${count} / 10 myth fragments removed</p><div class="meter"><span style="width:${count*10}%"></span></div><button class="button button-primary button-small" data-action="break-myth">BREAK ONE MYTH ✳</button><p style="font-size:8px;color:var(--muted);margin:12px 0 0">MYTH POINTS: ${state.gamePoints}</p></div><div class="callout"><b>The actual lesson:</b> Bonesmashing is not a safe way to alter facial structure. Intentional facial impacts can cause fractures, dental injuries, nerve damage, swelling, and lasting harm.</div></div>`;
  }
  function quizGameView() {
    if (quizIndex >= questions.length) return `<div class="view game-view"><button class="app-button" data-game="">← ARCADE</button><div class="game-stage"><div class="eyebrow">QUIZ COMPLETE</div><div style="font-size:42px;margin:15px">✳</div><h2>Nice work.</h2><p style="font-size:9px;color:var(--muted)">Correct answers: ${quizAnswers.filter(Boolean).length} / ${questions.length}.</p><button class="button button-primary button-small" data-action="restart-quiz">PLAY AGAIN ↗</button></div></div>`;
    const question = questions[quizIndex];
    return `<div class="view game-view"><button class="app-button" data-game="">← ARCADE</button><div class="eyebrow" style="margin-top:19px">GAME 02 / ROUTINE RUSH</div><h1 style="font-size:31px;margin:8px 0">Quick knowledge check.</h1><section class="panel" style="padding:19px;margin-top:16px"><div class="eyebrow">QUESTION ${quizIndex+1} OF ${questions.length}</div><div class="track" style="margin:11px 0 17px"><span style="width:${percent(quizIndex,questions.length)}%"></span></div><h2 style="font-size:16px;line-height:1.4">${question.q}</h2>${question.a.map((answer,index)=>`<button class="quiz-choice" data-answer="${index}">${String.fromCharCode(65+index)}. &nbsp;${escapeHTML(answer)}</button>`).join('')}<div id="quiz-feedback" style="min-height:35px;font-size:8px;line-height:1.7;color:var(--muted);margin-top:10px"></div><div style="display:flex;justify-content:flex-end"><button class="app-button primary" id="quiz-next" data-action="next-question" disabled>NEXT QUESTION →</button></div></section></div>`;
  }
  function render() {
    updateTheme();
    const labels = { dashboard:'Overview', academy:'Academy', lesson:'Academy / Lesson', routine:'Daily routine', progress:'Progress', arcade:'Arcade', profile:'Profile', settings:'Settings' };
    $('#page-breadcrumb').textContent = labels[currentView] || 'Overview';
    $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.nav === currentView || (currentView === 'lesson' && button.dataset.nav === 'academy')));
    let html;
    switch (currentView) {
      case 'dashboard': html = dashboardView(); break;
      case 'academy': html = academyView(); break;
      case 'lesson': html = lessonView(); break;
      case 'routine': html = routineView(); break;
      case 'progress': html = progressView(); break;
      case 'arcade': html = arcadeView(); break;
      case 'profile': html = profileView(); break;
      case 'settings': html = settingsView(); break;
      default: currentView = 'dashboard'; html = dashboardView();
    }
    // Replacing the active view prevents old pages from stacking below the current page.
    const stage = $('#page-stage');
    stage.innerHTML = html;
    stage.classList.toggle('no-page-scroll', currentView === 'dashboard');
    $('#sidebar-name').textContent = state.name || 'Your profile';
    $('#sidebar-avatar').textContent = (state.name || 'C').trim().charAt(0).toUpperCase();
    $('#page-stage').scrollTop = 0;
  }
  function openApp(destination = 'dashboard') {
    currentView = destination;
    activeGame = '';
    render();
    const app = $('#app-shell');
    const intro = $('#intro-screen');
    app.hidden = false;
    requestAnimationFrame(() => {
      intro.classList.add('leaving');
      setTimeout(() => { intro.hidden = true; }, state.reducedMotion ? 30 : 820);
    });
    state.introSeen = true;
    logActivity();
    save();
  }
  function replayIntro() {
    const intro = $('#intro-screen');
    intro.hidden = false;
    intro.classList.remove('leaving');
    currentView = 'dashboard';
    render();
    requestAnimationFrame(() => window.scrollTo?.(0, 0));
  }

  // Delegated click handler: navigation always renders exactly one active screen.
  root.addEventListener('click', event => {
    const button = event.target.closest('button,[data-course]');
    if (!button || !root.contains(button)) return;
    if (button.dataset.nav) {
      currentView = button.dataset.nav;
      activeGame = '';
      render();
      return;
    }
    if (button.dataset.course) {
      selectedCourse = button.dataset.course;
      selectedLesson = 0;
      currentView = 'lesson'; activeGame = '';
      render(); return;
    }
    if (button.dataset.lesson !== undefined) { selectedLesson = Number(button.dataset.lesson); render(); return; }
    if (button.hasAttribute('data-lesson-prev')) { selectedLesson = Math.max(0, selectedLesson - 1); render(); return; }
    if (button.hasAttribute('data-lesson-next')) { selectedLesson = Math.min((courses.find(c=>c.id===selectedCourse)||courses[0]).lessons.length - 1, selectedLesson + 1); render(); return; }
    if (button.hasAttribute('data-lesson-complete')) {
      const id = `${selectedCourse}-${selectedLesson}`;
      if (state.completed.includes(id)) state.completed = state.completed.filter(item => item !== id);
      else { state.completed.push(id); logActivity(); }
      save(); render(); showToast(state.completed.includes(id) ? 'Lesson completed.' : 'Completion removed.'); return;
    }
    if (button.dataset.habit !== undefined) {
      const index = Number(button.dataset.habit);
      state.habits[index] = !state.habits[index];
      if (state.habits[index]) logActivity();
      save(); render(); return;
    }
    if (button.dataset.theme) { state.theme = button.dataset.theme; save(); render(); return; }
    if (button.dataset.toggle) { state[button.dataset.toggle] = !state[button.dataset.toggle]; save(); render(); return; }
    if (button.dataset.game !== undefined) {
      activeGame = button.dataset.game;
      if (activeGame === 'quiz') { quizIndex = 0; quizAnswers = []; }
      currentView = 'arcade'; render(); return;
    }
    if (button.dataset.answer !== undefined) {
      const answerIndex = Number(button.dataset.answer), question = questions[quizIndex], correct = answerIndex === question.correct;
      quizAnswers[quizIndex] = correct;
      $$('.quiz-choice').forEach((choice,index) => {
        choice.disabled = true;
        if (index === question.correct) choice.classList.add('correct');
        if (index === answerIndex && !correct) choice.classList.add('wrong');
      });
      $('#quiz-feedback').textContent = `${correct ? 'Correct. ' : 'Not quite. '}${question.why}`;
      $('#quiz-next').disabled = false;
      if (correct) { state.gamePoints += 2; save(); }
      return;
    }
    if (button.dataset.action === 'break-myth') {
      state.mythTaps += 1;
      if (state.mythTaps % 10 === 0) { state.gamePoints += 10; logActivity(); showToast('LEVEL UP — critical thinking unlocked. +10 points.'); }
      else showToast('Myth fragment removed.');
      save(); render(); return;
    }
    if (button.dataset.action === 'next-question') { quizIndex += 1; render(); return; }
    if (button.dataset.action === 'restart-quiz') { quizIndex = 0; quizAnswers = []; render(); return; }
    if (button.dataset.action === 'reset-habits') { state.habits = {}; save(); render(); showToast('Today’s checks were reset.'); return; }
    if (button.dataset.action === 'export') {
      const blob = new Blob([JSON.stringify(state,null,2)], {type:'application/json'});
      const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
      anchor.href = url; anchor.download = 'cleanmaxx-workspace-backup.json'; anchor.click(); URL.revokeObjectURL(url); showToast('Workspace backup exported.'); return;
    }
    if (button.dataset.action === 'replay-intro') { replayIntro(); return; }
    if (button.dataset.action === 'reset' && window.confirm('Reset all CLEANMAXX progress and settings in this browser?')) {
      localStorage.removeItem(STORAGE_KEY); state = {...defaults}; currentView = 'dashboard'; activeGame = ''; selectedCourse = 'foundation'; selectedLesson = 0; save(); render(); showToast('Workspace reset.');
    }
  });

  root.addEventListener('input', event => {
    if (event.target.id !== 'course-search') return;
    searchQuery = event.target.value;
    const results = courses.filter(course => `${course.title} ${course.summary} ${course.category}`.toLowerCase().includes(searchQuery.toLowerCase()));
    const grid = $('#academy-results');
    if (grid) grid.innerHTML = results.map(courseCard).join('') || '<div class="panel" style="padding:22px;grid-column:1/-1;color:var(--muted);font-size:9px">No matching courses. Try another search.</div>';
  });
  root.addEventListener('submit', event => {
    if (event.target.id !== 'profile-form') return;
    event.preventDefault();
    const form = new FormData(event.target);
    state.name = String(form.get('name') || '').trim() || 'Your name';
    state.focus = String(form.get('focus') || '').trim() || 'Build a consistent routine';
    state.about = String(form.get('about') || '').trim();
    save(); render(); showToast('Profile saved.');
  });

  // Intro canvas: drifting particles, linking lines, and a subtle mouse-reactive field.
  function startIntroCanvas() {
    const canvas = $('#intro-canvas');
    if (!canvas || !canvas.getContext || state.reducedMotion) return;
    const context = canvas.getContext('2d');
    if (!context) return;
    let width = 0, height = 0, particles = [], animation = 0, pointer = {x:-999,y:-999};
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(bounds.width * ratio));
      canvas.height = Math.max(1, Math.floor(bounds.height * ratio));
      context.setTransform(ratio,0,0,ratio,0,0);
      width = bounds.width; height = bounds.height;
      const amount = Math.min(90, Math.max(35, Math.floor(width * height / 14000)));
      particles = Array.from({length:amount},()=>({x:Math.random()*width,y:Math.random()*height,vx:(Math.random()-.5)*.22,vy:(Math.random()-.5)*.22,r:.7+Math.random()*1.1}));
    };
    const onMove = event => { const rect = canvas.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top; };
    resize(); canvas.addEventListener('pointermove',onMove,{passive:true}); window.addEventListener('resize',resize,{passive:true});
    function draw() {
      if (!canvas.isConnected || $('#intro-screen').hidden || $('#intro-screen').classList.contains('leaving') || state.reducedMotion) { cancelAnimationFrame(animation); canvas.removeEventListener('pointermove',onMove); window.removeEventListener('resize',resize); return; }
      context.clearRect(0,0,width,height);
      for (let i=0;i<particles.length;i++) {
        const p=particles[i]; p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>width)p.vx*=-1; if(p.y<0||p.y>height)p.vy*=-1;
        const dx=p.x-pointer.x,dy=p.y-pointer.y,distance=Math.hypot(dx,dy);
        if(distance<125){p.x+=dx/(distance||1)*.12;p.y+=dy/(distance||1)*.12;}
        context.beginPath();context.arc(p.x,p.y,p.r,0,Math.PI*2);context.fillStyle='rgba(200,242,143,.48)';context.fill();
        for(let j=i+1;j<particles.length;j++){
          const q=particles[j],d=Math.hypot(p.x-q.x,p.y-q.y);
          if(d<105){context.beginPath();context.moveTo(p.x,p.y);context.lineTo(q.x,q.y);context.strokeStyle=`rgba(190,235,150,${.12*(1-d/105)})`;context.lineWidth=.7;context.stroke();}
        }
      }
      const glow=context.createRadialGradient(pointer.x,pointer.y,0,pointer.x,pointer.y,170);glow.addColorStop(0,'rgba(200,242,143,.07)');glow.addColorStop(1,'rgba(200,242,143,0)');context.fillStyle=glow;context.fillRect(pointer.x-170,pointer.y-170,340,340);
      animation=requestAnimationFrame(draw);
    }
    draw();
  }

  // Cursor dot tracks immediately; the ring eases behind with a spring-like interpolation.
  const cursorDot = $('#cursor-dot');
  const cursorRing = $('#cursor-ring');
  function updateCursorMode() {
    const finePointer = window.matchMedia && window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    const enabled = finePointer && !state.reducedMotion;
    if (cursorDot && cursorRing) {
      cursorDot.style.display = enabled ? 'block' : 'none';
      cursorRing.style.display = enabled ? 'block' : 'none';
      if (!enabled) { cursorDot.style.opacity = '0'; cursorRing.style.opacity = '0'; }
    }
  }
  function animateCursorRing() {
    ringX += (mouseX - ringX) * .17;
    ringY += (mouseY - ringY) * .17;
    cursorRing.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
    if (Math.abs(mouseX-ringX)+Math.abs(mouseY-ringY) > .12) ringFrame = requestAnimationFrame(animateCursorRing);
    else ringFrame = 0;
  }
  root.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || state.reducedMotion || !cursorDot || !cursorRing) return;
    mouseX = event.clientX; mouseY = event.clientY;
    cursorDot.style.opacity = '1'; cursorRing.style.opacity = '1';
    cursorDot.style.transform = `translate3d(${mouseX}px,${mouseY}px,0)`;
    if (!ringFrame) ringFrame = requestAnimationFrame(animateCursorRing);
  }, {passive:true});
  root.addEventListener('pointerover', event => { if (event.target.closest('button,a,[role="button"],input,textarea')) cursorRing.classList.add('hover'); });
  root.addEventListener('pointerout', event => { if (event.target.closest('button,a,[role="button"],input,textarea') && !event.relatedTarget?.closest('button,a,[role="button"],input,textarea')) cursorRing.classList.remove('hover'); });
  root.addEventListener('pointerdown', () => cursorRing.classList.add('down'));
  root.addEventListener('pointerup', () => cursorRing.classList.remove('down'));
  root.addEventListener('pointerleave', () => { cursorDot.style.opacity='0'; cursorRing.style.opacity='0'; cursorRing.classList.remove('hover','down'); });
  if (window.matchMedia) {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    motionQuery.addEventListener?.('change', event => { if (event.matches) { state.reducedMotion = true; save(); } updateTheme(); });
  }

  // Start in the correct state. The intro exit explicitly reveals the app before fading away.
  if (state.introSeen) {
    $('#intro-screen').hidden = true;
    $('#app-shell').hidden = false;
  } else {
    $('#intro-screen').hidden = false;
    $('#app-shell').hidden = true;
  }
  render();
  startIntroCanvas();
  $('#enter-studio').addEventListener('click', () => openApp('dashboard'));
  $('#intro-courses').addEventListener('click', () => openApp('academy'));
})();
