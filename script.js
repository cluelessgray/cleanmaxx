/* CLEANMAXX — standalone front-end app. No server or packages required. */
(() => {
  'use strict';
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const app = $('#app');
  if (!app || app.dataset.initialized) return;
  app.dataset.initialized = 'true';

  const STORAGE_KEY = 'cleanmaxx-replit-studio-v1';
  const defaults = {
    name: 'Beanie',
    focus: 'Build a consistent routine',
    note: 'Focus on what I can control.',
    theme: 'graphite',
    compact: false,
    reducedMotion: false,
    introSeen: false,
    completed: [],
    habits: {},
    habitDate: new Date().toLocaleDateString(),
    activity: [],
    mythPoints: 0,
    mythTaps: 0
  };

  let state;
  try {
    state = { ...defaults, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') };
  } catch {
    state = { ...defaults };
  }
  if (state.habitDate !== new Date().toLocaleDateString()) {
    state.habits = {};
    state.habitDate = new Date().toLocaleDateString();
  }
  if (!Array.isArray(state.completed)) state.completed = [];
  if (!Array.isArray(state.activity)) state.activity = [];

  let currentView = 'dashboard';
  let currentCourseId = 'foundation';
  let currentLesson = 0;
  let courseSearch = '';
  let activeGame = 'none';
  let quizIndex = 0;
  let quizAnswers = [];
  let toastTimeout;

  const habits = [
    ['Gentle skincare', 'Cleanse and moisturize in a way your skin tolerates'],
    ['Sunscreen outdoors', 'Broad-spectrum SPF 30+ when exposed to daylight'],
    ['Move your body', 'Walk, play a sport, or do comfortable exercise'],
    ['Prepare tomorrow', 'Set out clothes or organize your essentials'],
    ['Wind down', 'Make time for sleep and recovery']
  ];

  /* Each lesson deliberately contains five substantial reading paragraphs. */
  const courses = [
    {
      id: 'foundation', title: 'The Foundation', icon: '✳', category: 'Mindset', time: '25 min',
      summary: 'Start with a realistic baseline and build a routine you can actually maintain.',
      lessons: [
        { title: 'Start with a realistic baseline', intro: 'A good plan begins with an honest look at the things you can influence.', paragraphs: [
          'Separate adjustable choices from things that are largely outside your control. Haircuts, grooming, clothing fit, basic skincare, posture habits, and how you present yourself are practical places to start. Your inherited facial structure is not something a daily routine can reliably redesign.',
          'Write specific observations instead of harsh judgments. “My hair loses its shape by the afternoon” gives you something to experiment with. A broad statement such as “I look terrible” does not identify a useful next step and can make self-improvement feel hopeless.',
          'Choose only two or three priorities for your first few weeks. A simple skincare routine, a haircut that works with your natural hair, and clothes that fit comfortably are enough to create a sensible foundation. You do not need to overhaul everything simultaneously.',
          'Be careful when comparing yourself with photos online. Lighting, camera distance, lens distortion, posing, filters, makeup, and editing all change what an image looks like. A carefully selected picture is not an objective standard for everyday appearance.',
          'Your baseline is information, not a score. The point of this process is to make daily life feel easier and help you feel more comfortable in your presentation. If tracking makes you preoccupied or anxious, take a break and focus on the rest of your life.'
        ]},
        { title: 'Build consistency, not obsession', intro: 'A routine should fit into an ordinary day without taking it over.', paragraphs: [
          'Start with a few minutes in the morning and evening. Basic hygiene, skincare that your skin tolerates, a little grooming, and preparing clothes for the next day are enough. A long routine is not automatically a better routine.',
          'Attach habits to things you already do. After brushing your teeth, for example, you might wash your face and moisturize. After changing in the evening, you might prepare tomorrow’s clothes. Existing habits make useful reminders.',
          'Keep your products and tools in convenient places. A comb near the mirror, clean towels in the bathroom, and an organized place for clothes reduce friction. The less effort a routine takes to begin, the easier it is to repeat.',
          'Track actions rather than rating your appearance each day. Results are affected by lighting, weather, stress, sleep, and natural variation. You can control whether you completed a habit; you cannot demand that your face or body look different every morning.',
          'Review your routine weekly. Keep the steps that are useful, remove unnecessary ones, and adjust around school, work, hobbies, and family life. A good routine supports your life instead of turning your life into a checklist.'
        ]}
      ]
    },
    {
      id: 'skin', title: 'Skin & Skincare', icon: '◌', category: 'Grooming', time: '30 min',
      summary: 'Understand gentle cleansing, moisturizing, sunscreen, and sensible acne care.',
      lessons: [
        { title: 'A simple morning routine', intro: 'A comfortable routine that you can repeat is better than a shelf full of products.', paragraphs: [
          'Start with a gentle cleanser or a lukewarm water rinse, depending on how your skin feels. A cleanser should leave your face comfortable rather than tight or burning. Scrubbing harder does not make skin healthier.',
          'Apply a moisturizer that suits your skin. Lightweight lotions may feel more comfortable on oily skin, while a cream may work better for dry skin. The goal is to support the skin barrier, not to make your face feel coated.',
          'Use a broad-spectrum sunscreen of SPF 30 or higher when exposed to daylight. Apply it to exposed skin and reapply as directed, especially during extended outdoor time. A texture you like makes regular use more realistic.',
          'Introduce new products one at a time. If you begin several products together and your skin becomes irritated, it is difficult to identify the cause. Stop using a product that causes persistent burning, rash, or swelling.',
          'An effective starting routine can be very inexpensive: cleanser, moisturizer, and sunscreen. Do not buy a creator’s entire product shelf without considering your skin, allergies, budget, and whether the products are suitable for you.'
        ]},
        { title: 'Evening care and breakouts', intro: 'Clean your skin without stripping it or attacking every blemish.', paragraphs: [
          'At the end of the day, gently wash away sweat, sunscreen, and everyday buildup. Use your fingertips, avoid rough brushes, and rinse with comfortable lukewarm water. Repeated harsh cleansing can make irritation worse.',
          'Moisturize after washing while the skin is slightly damp. If your face consistently feels tight, consider whether your cleanser is too harsh or you are washing too often. More cleansing does not automatically mean better results.',
          'Do not combine multiple strong exfoliants and acne treatments just because a video recommends the combination. Ingredients such as acids and retinoids can irritate skin if used incorrectly. Ask a qualified professional before trying a treatment you do not understand.',
          'Avoid picking, squeezing, or scraping blemishes. These actions can increase irritation and may contribute to marks or scars. Acne is not proof that you are dirty, and aggressively drying your face is not a reliable solution.',
          'If acne is painful, deep, persistent, leaving scars, or affecting your confidence, speak to a trusted adult and healthcare professional. They can help identify appropriate options. Prescription treatments should never be copied from an influencer’s routine.'
        ]}
      ]
    },
    {
      id: 'hair', title: 'Hair & Grooming', icon: '⌁', category: 'Grooming', time: '35 min',
      summary: 'Choose a haircut for your natural texture and refine the details of everyday grooming.',
      lessons: [
        { title: 'Find a haircut that suits your hair', intro: 'A great reference shows more than just the front of someone’s haircut.', paragraphs: [
          'Collect reference photos from the front, side, and back. A single front-facing picture does not tell a barber how the sides, neckline, or crown should look. Multiple views make the conversation much clearer.',
          'Consider your own hair texture, density, and growth direction. A style that looks effortless on thick straight hair may behave quite differently on fine, curly, or wavy hair. The haircut should work with your hair rather than fight it.',
          'Explain the detail you like in the reference. It might be the fringe, silhouette, taper, or amount of length on top. A barber can adapt that element to your hair instead of copying a different person’s haircut exactly.',
          'Think about the amount of styling you are willing to do each day. Some cuts need heat, product, and precise shaping; others look good with very little work. A haircut that fits your daily schedule is often the better choice.',
          'Take a photo of the result in ordinary lighting and note what you might change next time. Hair grows back, so each appointment is an opportunity to refine the shape. Learn how to style the cut before deciding it was a mistake.'
        ]},
        { title: 'Styling and grooming details', intro: 'A handful of simple techniques can make everyday grooming look intentional.', paragraphs: [
          'Learn how your hair behaves as it dries. Some textures benefit from a small amount of leave-in conditioner, while others need very little product. Begin with a small amount and add more only when necessary.',
          'Choose styling products by their finish and hold rather than their marketing. Creams can create a softer finish; clays and pastes can add texture. Product names are not standardized, so test a small amount in your own hair.',
          'Use heat cautiously. Keep a dryer moving, avoid high heat close to the scalp, and do not repeatedly pass a hot tool over the same area. Heat protection can help, but it does not make excessive heat harmless.',
          'Keep grooming tools clean and in good condition. Trim nails comfortably, clean glasses, and keep facial hair tidy if you choose to have it. Avoid aggressive eyebrow shaping or experimenting with products near your eyes.',
          'If your scalp becomes painful, unusually itchy, or persistently irritated, do not hide the problem under more styling products. A healthcare professional can help identify the cause. Grooming is about comfort and care, not constant correction.'
        ]}
      ]
    },
    {
      id: 'style', title: 'Personal Style', icon: '◇', category: 'Style', time: '30 min',
      summary: 'Learn fit, proportion, color, and how to create outfit combinations you enjoy wearing.',
      lessons: [
        { title: 'Make fit your foundation', intro: 'Clothing feels intentional when the proportions work and you are comfortable moving in it.', paragraphs: [
          'Look at shoulder seams on tops. They often provide a useful reference for where a shirt should sit, although an intentionally oversized design may place them lower. What matters is that the proportions feel deliberate.',
          'Check sleeve and body lengths. Your sleeves should not constantly get in the way, and a shirt should sit comfortably when you reach, sit, or move. Pants should not need constant adjustment throughout the day.',
          'Understand the difference between relaxed and oversized clothing. Relaxed items have more room without necessarily looking dramatically large. Oversized clothing uses volume intentionally, so balancing the top and bottom can help the whole outfit feel composed.',
          'Try clothing while standing and sitting. A garment that looks fine for a moment in a mirror may feel uncomfortable after an hour. Comfort is part of a good outfit, not something to sacrifice for a photo.',
          'You do not need expensive brands. A well-fitting basic shirt, clean jeans, and shoes in good condition can look more considered than a collection of costly pieces that do not work together.'
        ]},
        { title: 'Create a wardrobe that works together', intro: 'A small collection of versatile pieces can create many different outfits.', paragraphs: [
          'Start with neutral colors you already like: black, white, grey, navy, tan, or brown. These colors are easy to combine, and they provide a foundation for more distinctive items.',
          'Choose one or two accent colors that feel like your style. A green hoodie, blue jacket, or burgundy accessory can give an outfit personality without requiring every piece to compete for attention.',
          'Balance visual interest. When one item is bold, let the other pieces support it. A statement jacket may work best with a simple shirt and jeans. Several competing focal points can make an outfit feel busy.',
          'Build outfit rotations from what you own. Notice which jeans work with which shoes, which shirts layer well, and which pieces you avoid because the fit or feel is wrong. Take photos of combinations you like for future reference.',
          'Buy deliberately. Before purchasing an item, ask whether it works with several pieces you already own and whether you will genuinely wear it. Style is about expressing yourself, not constantly replacing your wardrobe.'
        ]}
      ]
    },
    {
      id: 'fitness', title: 'Fitness & Recovery', icon: '↗', category: 'Wellbeing', time: '35 min',
      summary: 'Build a balanced relationship with movement, strength, nutrition, and recovery.',
      lessons: [
        { title: 'Movement and strength basics', intro: 'Fitness should improve your health, ability, and energy—not punish your body.', paragraphs: [
          'Choose movement you genuinely enjoy: walking, cycling, swimming, a sport, dancing, or supervised strength training. Enjoyment helps exercise become a normal part of life instead of something you force yourself to do.',
          'Build up gradually. If you are new to a type of exercise, begin with manageable sessions and allow your body to adapt. Sudden jumps in intensity or volume can cause soreness and injury.',
          'Learn basic movement patterns such as squatting, hinging, pushing, pulling, carrying, and stabilizing. You do not need an elaborate workout to develop a useful foundation. Technique and control come first.',
          'Use appropriate supervision and resistance, especially when learning strength exercises. Do not attempt maximal lifts or intense challenges just because a clip makes them look easy. A qualified coach can help with technique and progression.',
          'Make recovery part of the plan. Rest days, comfortable pacing, and enough sleep support your ability to keep moving. Training at maximum intensity every day is not necessary and may make it harder to stay consistent.'
        ]},
        { title: 'Food, hydration, and recovery', intro: 'Your body needs regular nourishment and rest to support everyday life and activity.', paragraphs: [
          'Eat regular, satisfying meals and snacks. A varied pattern that includes carbohydrates, protein, fats, fruit, and vegetables supports energy and normal development. There is no need to create a list of forbidden foods.',
          'Drink water regularly, especially when active or in hot weather. You do not need extreme water targets or complicated products for ordinary daily activity. Hydration should support your comfort and needs.',
          'Avoid aggressive cutting, calorie restriction, dehydration, or chasing a particular body-fat percentage. These approaches can be harmful, especially while you are still growing. If you have nutrition concerns, ask a qualified professional.',
          'Sleep is a part of recovery, not optional time left over after everything else. Keep a steady bedtime when possible and create a wind-down routine that helps you put away late-night scrolling.',
          'If food, weight, or exercise starts dominating your thoughts, talk with a trusted adult or healthcare professional. A healthy routine should give you more energy and freedom, not make you feel trapped by numbers.'
        ]}
      ]
    },
    {
      id: 'presence', title: 'Posture & Presence', icon: '◎', category: 'Presentation', time: '30 min',
      summary: 'Build comfortable posture habits and understand photo presentation and facial trends.',
      lessons: [
        { title: 'Comfortable posture and presence', intro: 'Posture is about comfortable movement, not holding a rigid pose all day.', paragraphs: [
          'Notice how you sit, stand, and use your phone. Staying in one position for long periods can make anyone feel stiff. Change positions regularly and take short movement breaks rather than trying to hold one perfect pose.',
          'When standing, allow your weight to feel balanced and your shoulders to rest naturally. Avoid forcing your chest upward, locking your knees, or pulling your shoulders backward as hard as possible. Comfortable alignment should not feel strained.',
          'Set up your desk or gaming area so you can look forward without constantly bending your neck. Support your arms when useful, and take regular breaks to stand, stretch gently, and walk around.',
          'If an activity causes pain, change your setup and seek appropriate advice if discomfort persists. Pain is not proof that a posture technique is working. Exercises should be suitable for you and should not cause sharp discomfort.',
          'For everyday presence, a relaxed expression and comfortable movement are enough. You do not need to monitor every angle or force yourself into an unnatural pose in every conversation.'
        ]},
        { title: 'Photos, facial structure, and online trends', intro: 'Be skeptical of claims that promise major structural changes through simple tricks.', paragraphs: [
          'Lighting and camera distance influence photos substantially. A phone lens held very close can distort proportions, making features nearer the lens look larger. Soft light and a comfortable camera distance often create a more representative photo.',
          'Take a few natural photos rather than forcing one exact expression. A still image captures a fraction of a second and cannot represent how people experience you in person. Real-life presence includes movement, personality, and conversation.',
          'Internet trends often promote mewing, hard chewing, jaw trainers, and exaggerated tongue positioning as ways to transform facial structure. Strong claims that these routines can reliably reshape someone’s face are not well established.',
          'Do not hit, compress, or intentionally injure facial bones. Bonesmashing is not a safe or evidence-based way to change facial structure. Repeated impacts can cause fractures, dental injury, nerve damage, scarring, and lasting problems.',
          'If you have concerns about your bite, jaw pain, breathing, or dental development, speak with a qualified dentist or healthcare professional. For appearance presentation, focus on safe grooming, a haircut you like, and comfortable posture.'
        ]}
      ]
    },
    {
      id: 'confidence', title: 'Confidence & Social Skills', icon: '✦', category: 'Mindset', time: '30 min',
      summary: 'Practice conversation, self-respect, and the social habits that matter beyond appearance.',
      lessons: [
        { title: 'Become comfortable in your own presence', intro: 'Confidence grows through small experiences, not a perfect appearance or a scripted persona.', paragraphs: [
          'Confidence does not mean never feeling nervous. It means being willing to take part even when something feels awkward. Most people are focused on their own day, so a minor conversational stumble usually matters less than it feels.',
          'Use approachable basics: offer a natural greeting, make comfortable eye contact, and listen to what the other person says. You do not have to perform a character or copy a creator’s mannerisms to be interesting.',
          'Build confidence in areas unrelated to appearance. Learn a skill, participate in a hobby, spend time with friends, and follow through on responsibilities. These experiences make your identity broader than how you look.',
          'Be reliable. Show up when you say you will, communicate clearly, and treat people respectfully. These actions affect how others experience you much more meaningfully than online ratings or arbitrary measurements.',
          'Appearance goals should be one small part of personal growth. Feeling comfortable in your clothes, taking care of yourself, enjoying your interests, and connecting with people are all valuable outcomes.'
        ]},
        { title: 'Have more natural conversations', intro: 'Good conversations come from shared experiences, curiosity, and mutual effort.', paragraphs: [
          'Start with something you share: a class, hobby, event, game, or funny moment. A simple observation can be enough to open a conversation. You do not need an elaborate line.',
          'Balance questions with your own thoughts. Instead of asking question after question, share a short related experience. That gives the other person something to respond to and helps the conversation feel mutual.',
          'Listen for details that interest you. If someone mentions a show, sport, or band, follow that topic or share what you know. You do not need to treat a conversation like a checklist of questions.',
          'Pay attention to signals without analyzing every message. If someone seems busy, gives short replies, or does not continue the conversation, give them space. Interest should be mutual; pressure cannot create a genuine connection.',
          'Practice in low-pressure settings. Say hello to classmates, teammates, and people you already know. Repetition makes interaction feel more natural, and not every conversation needs to become a friendship or relationship.'
        ]}
      ]
    },
    {
      id: 'myths', title: 'Myth Check: Hardmaxxing', icon: '⚑', category: 'Evidence', time: '35 min',
      summary: 'Separate useful self-care from unsupported claims, risky interventions, and dangerous shortcuts.',
      lessons: [
        { title: 'How to evaluate an appearance claim', intro: 'A dramatic transformation video is not the same as reliable evidence.', paragraphs: [
          'Ask exactly what a person is claiming. “This moisturizer makes my skin feel less dry” is different from “this routine permanently changes facial bones.” Specific claims need evidence that actually measures the promised result.',
          'Look for qualified sources and relevant professional guidance. A creator’s personal experience may be interesting, but it cannot establish that a technique is safe or effective for everyone. Verify medical claims independently.',
          'Be cautious with before-and-after images. Lighting, angle, lens distortion, facial expression, grooming, editing, and timing can all change the result. A pair of photographs does not prove that a product or technique caused the difference.',
          'Look for omitted risks. Does the person explain side effects, who should avoid the method, what happens if something goes wrong, and what evidence supports it? A video showing only benefits is not a balanced explanation.',
          'Consider incentives. Creators may earn money from products, coaching, memberships, or a particular ideal. That does not automatically make everything they say false, but it is a reason to verify their claims rather than accept them.'
        ]},
        { title: 'Why dangerous shortcuts are not worth it', intro: 'A quick transformation claim does not make injury or unprescribed treatment a good idea.', paragraphs: [
          'Bonesmashing is an online trend that suggests repeated blunt force can create a more attractive facial structure. It is not a safe, evidence-based method of reshaping facial bones. Intentionally striking your face can cause serious harm.',
          'Facial impacts can cause fractures, dental damage, nerve injury, swelling, scarring, and long-term functional problems. Injury does not guarantee a controlled cosmetic result, and complications can leave someone with lasting pain or worse appearance.',
          'Do not use hormones, testosterone, peptides, anabolic drugs, or prescription medication for appearance goals without legitimate medical care. These substances can affect health and development. A streamer’s routine is not a medical assessment.',
          'Be careful with extreme dieting, dehydration, unregulated supplements, cosmetic injections, and aggressive at-home procedures. Natural marketing does not guarantee safety, and a cosmetic trend is not a substitute for qualified professional guidance.',
          'If you have injured yourself, stop and seek medical care. Severe pain, vision changes, numbness, unusual swelling, trouble breathing, or dental injury deserve prompt professional attention. The mini-game here rewards spotting misinformation—not physical impacts.'
        ]}
      ]
    }
  ];

  const quiz = [
    { q: 'What is a sensible basic morning skincare routine?', a: ['A harsh scrub and several strong acids', 'Gentle cleansing, moisturizer, and sunscreen', 'A different new product every day'], correct: 1, why: 'A simple, repeatable routine is easier on your skin and easier to maintain.' },
    { q: 'A skincare product repeatedly burns your face. What should you do?', a: ['Use extra to force your skin to adapt', 'Scrub the area harder', 'Stop using it and seek advice if irritation persists'], correct: 2, why: 'Persistent irritation is a signal to stop and reassess—not push through.' },
    { q: 'What should influence your haircut choice?', a: ['Your natural hair texture and growth pattern', 'Only the model’s face shape', 'The most expensive styling product'], correct: 0, why: 'A cut should work with your hair and maintenance preferences.' },
    { q: 'What is bonesmashing?', a: ['A proven facial exercise', 'A dangerous internet myth involving facial impacts', 'A recommended jaw-strength routine'], correct: 1, why: 'Intentionally striking facial bones can cause serious injury. It is not a safe reshaping method.' },
    { q: 'What is a balanced approach to fitness?', a: ['Extreme cutting and daily maximum effort', 'Skipping meals to improve definition', 'Enjoyable movement, balanced training, food, and rest'], correct: 2, why: 'A sustainable routine supports health and is easier to maintain.' }
  ];

  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (error) { console.warn('Could not save CLEANMAXX settings:', error); }
  }
  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
  }
  function percent(n, total) { return total ? Math.round((n / total) * 100) : 0; }
  function totalLessons() { return courses.reduce((sum, c) => sum + c.lessons.length, 0); }
  function completedTotal() { return state.completed.length; }
  function courseCompleted(c) { return c.lessons.filter((lesson, index) => state.completed.includes(`${c.id}-${index}`)).length; }
  function currentCourse() { return courses.find(c => c.id === currentCourseId) || courses[0]; }
  function recordActivity() {
    const today = new Date().toLocaleDateString();
    if (!state.activity.includes(today)) state.activity.push(today);
    state.activity = state.activity.slice(-60);
  }
  function activityStreak() {
    let count = 0;
    const now = new Date();
    for (let i = 0; i < 60; i++) {
      const date = new Date(now);
      date.setDate(now.getDate() - i);
      if (state.activity.includes(date.toLocaleDateString())) count++;
      else if (i > 0) break;
    }
    return count;
  }
  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  function applySettings() {
    app.dataset.theme = state.theme;
    app.classList.toggle('compact', !!state.compact);
    app.classList.toggle('reduce-motion', !!state.reducedMotion);
    updateCursorAvailability();
  }
  function habitRow(habit, index) {
    const done = !!state.habits[index];
    return `<div class="habit-row"><button class="habit-check ${done ? 'done' : ''}" data-habit="${index}" aria-label="Toggle ${escapeHTML(habit[0])}" aria-pressed="${done}">${done ? '✓' : ''}</button><div><b>${escapeHTML(habit[0])}</b><small>${escapeHTML(habit[1])}</small></div></div>`;
  }
  function courseCard(c) {
    const done = courseCompleted(c);
    const p = percent(done, c.lessons.length);
    return `<article class="panel course-card" data-course="${c.id}" tabindex="0" role="button" aria-label="Open ${escapeHTML(c.title)}"><div class="course-top"><div class="course-symbol">${c.icon}</div><span class="pill">${escapeHTML(c.category)}</span></div><h3>${escapeHTML(c.title)}</h3><p>${escapeHTML(c.summary)}</p><div class="track"><div class="track-fill" style="width:${p}%"></div></div><div class="course-meta"><span>${c.lessons.length} lessons · ${c.time}</span><b>${p}% complete ↗</b></div></article>`;
  }
  function dashboardView() {
    const habitsDone = habits.filter((habit, i) => state.habits[i]).length;
    const overall = percent(completedTotal(), totalLessons());
    const next = courses.find(c => courseCompleted(c) < c.lessons.length) || courses[0];
    const nextLesson = next.lessons[courseCompleted(next)] || next.lessons[0];
    return `<div class="page-head"><div><div class="eyebrow">YOUR STUDIO / OVERVIEW</div><h1>Welcome back, ${escapeHTML(state.name)}.</h1><p>Keep the basics consistent. You do not need an extreme routine to make meaningful progress.</p></div><button class="button-secondary" data-view="routine">Today’s routine ↗</button></div>
      <div class="grid stats-grid">
        <div class="panel stat-card"><div class="stat-head"><span class="eyebrow">LEARNING PROGRESS</span><span class="stat-icon">↗</span></div><div class="stat-number">${overall}%</div><div class="stat-label">${completedTotal()} of ${totalLessons()} lessons completed</div></div>
        <div class="panel stat-card"><div class="stat-head"><span class="eyebrow">DAILY ESSENTIALS</span><span class="stat-icon">✓</span></div><div class="stat-number">${habitsDone}<span style="font-size:13px;color:var(--muted)"> / 5</span></div><div class="stat-label">Habits checked today</div></div>
        <div class="panel stat-card"><div class="stat-head"><span class="eyebrow">ACTIVE DAYS</span><span class="stat-icon">◷</span></div><div class="stat-number">${activityStreak()}</div><div class="stat-label">Consecutive active days</div></div>
        <div class="panel stat-card"><div class="stat-head"><span class="eyebrow">MYTH POINTS</span><span class="stat-icon">✳</span></div><div class="stat-number">${state.mythPoints}</div><div class="stat-label">Earned by spotting bad advice</div></div>
      </div>
      <div class="grid dash-top">
        <section class="panel focus-card"><span class="pill accent">YOUR CURRENT FOCUS</span><h2>${escapeHTML(state.focus || 'Build a consistent routine')}</h2><p>Work on the things you can control: grooming, style, wellbeing, confidence, and healthy everyday habits.</p><button class="button-main" data-view="routine">Open daily routine ↗</button></section>
        <section class="panel continue-card"><div><div class="eyebrow">CONTINUE LEARNING</div><div class="continue-icon">${next.icon}</div><h3>${escapeHTML(next.title)}</h3><p>${escapeHTML(nextLesson.title)}</p></div><div><div class="track"><div class="track-fill" style="width:${percent(courseCompleted(next), next.lessons.length)}%"></div></div><div class="track-foot"><span>${courseCompleted(next)} / ${next.lessons.length} lessons</span><button class="button-secondary" data-course="${next.id}">Continue ↗</button></div></div></section>
      </div>
      <div class="section-head"><div><div class="eyebrow">YOUR LEARNING PATH</div><h2>Explore the academy</h2></div><button class="button-secondary ghost" data-view="academy">All courses ↗</button></div>
      <div class="grid course-grid">${courses.slice(0, 3).map(courseCard).join('')}</div>
      <div class="section-head"><div><div class="eyebrow">START WITH THE BASICS</div><h2>Today’s essentials</h2></div><button class="button-secondary ghost" data-view="routine">Full routine ↗</button></div>
      <div class="grid two-col"><section class="panel habit-panel"><div class="eyebrow">DAILY CHECK-IN</div>${habits.slice(0, 3).map(habitRow).join('')}</section><section class="panel quote-panel"><div class="eyebrow">A SMALL REMINDER</div><blockquote>“You do not need to become someone else to take better care of yourself.”</blockquote><p>Use this studio to support your life—not to turn your appearance into a full-time job.</p></section></div>
      <div class="footer-note">CLEANMAXX offers general educational material, not medical diagnosis or treatment. Personal health concerns belong with a qualified professional.</div>`;
  }
  function academyView() {
    const filtered = courses.filter(c => `${c.title} ${c.summary} ${c.category}`.toLowerCase().includes(courseSearch.toLowerCase()));
    return `<div class="page-head"><div><div class="eyebrow">THE CLEANMAXX CURRICULUM</div><h1>Academy.</h1><p>Detailed lessons covering grooming, style, wellbeing, social confidence, and how to recognize unreliable appearance advice.</p></div><span class="pill accent">${courses.length} LEARNING PATHS</span></div>
      <div class="panel" style="padding:11px;margin-bottom:14px"><input class="search-input" data-course-search placeholder="Search courses and topics…" value="${escapeHTML(courseSearch)}" aria-label="Search courses" /></div>
      <div class="grid course-grid" id="courseResults">${filtered.map(courseCard).join('') || '<div class="panel" style="padding:22px;grid-column:1/-1;color:var(--muted);font-size:10px">No matching courses. Try another search.</div>'}</div>
      <div class="callout"><b>Course sources and scope.</b> The curriculum is informed by publicly available topic areas from Zeta Looksmaxxing and Clavicular. All lesson text is newly written. Dangerous practices and unsupported medical claims are treated critically, not taught as instructions.</div>
      <div class="footer-note">These lessons are general education, not medical, nutritional, dermatological, or mental-health advice.</div>`;
  }
  function lessonView() {
    const c = currentCourse();
    const lesson = c.lessons[currentLesson] || c.lessons[0];
    const id = `${c.id}-${currentLesson}`;
    const done = state.completed.includes(id);
    return `<div class="page-head"><div><div class="eyebrow">ACADEMY / ${escapeHTML(c.category.toUpperCase())}</div><h1>${escapeHTML(c.title)}.</h1><p>${escapeHTML(c.summary)}</p></div><button class="button-secondary ghost" data-view="academy">← All courses</button></div>
      <div class="grid course-layout"><aside class="panel course-sidebar"><div class="eyebrow">COURSE CONTENT</div>${c.lessons.map((item, i) => `<button class="lesson-link ${i === currentLesson ? 'active' : ''}" data-lesson="${i}"><span class="lesson-number">${state.completed.includes(`${c.id}-${i}`) ? '✓' : String(i + 1).padStart(2, '0')}</span><span><b>${escapeHTML(item.title)}</b><small>${state.completed.includes(`${c.id}-${i}`) ? 'Completed' : `Lesson ${i + 1} · 5 reading notes`}</small></span></button>`).join('')}</aside>
      <section class="panel lesson-panel"><div class="lesson-top"><span class="pill accent">LESSON ${currentLesson + 1} OF ${c.lessons.length}</span><span class="eyebrow">${done ? 'COMPLETED' : 'IN PROGRESS'}</span></div><div class="lesson-panel-inner"><div class="eyebrow">${escapeHTML(c.category)} / CLEANMAXX ACADEMY</div><h2>${escapeHTML(lesson.title)}</h2><p class="lesson-intro">${escapeHTML(lesson.intro)}</p><div class="lesson-paragraphs">${lesson.paragraphs.map((paragraph, i) => `<div class="lesson-paragraph"><strong>NOTE ${String(i + 1).padStart(2, '0')}</strong>${escapeHTML(paragraph)}</div>`).join('')}</div>
        <div class="callout"><b>Apply it thoughtfully.</b> Take what is useful, ignore what is not relevant, and never put your health at risk for an appearance trend.</div>
        <div class="lesson-actions"><button class="button-secondary" data-previous ${currentLesson === 0 ? 'disabled' : ''}>← Previous</button><div style="display:flex;gap:8px"><button class="${done ? 'button-secondary' : 'button-main'}" data-complete-lesson>${done ? '✓ Completed' : 'Mark complete'}</button><button class="button-secondary" data-next ${currentLesson === c.lessons.length - 1 ? 'disabled' : ''}>Next →</button></div></div>
      </div></section></div><div class="footer-note">Original educational summaries informed by publicly listed Zeta Looksmaxxing and Clavicular topic areas. Private or paid transcripts are not reproduced.</div>`;
  }
  function routineView() {
    const count = habits.filter((h, i) => state.habits[i]).length;
    const p = percent(count, habits.length);
    return `<div class="page-head"><div><div class="eyebrow">SMALL ACTIONS / EVERYDAY CONSISTENCY</div><h1>Daily routine.</h1><p>A flexible checklist to support self-care. It is not a test, and you do not need to complete every item every day.</p></div><span class="pill">${new Date().toLocaleDateString(undefined, { weekday: 'short', month: 'short', day: 'numeric' })}</span></div>
      <div class="grid routine-layout"><section class="panel routine-panel"><div class="eyebrow">TODAY’S CHECKLIST</div><h2 style="margin:8px 0">The essentials</h2><p class="muted-copy">Check off a habit when you have done it. Keep the routine comfortable and realistic.</p>${habits.map(habitRow).join('')}<button class="button-secondary" style="margin-top:13px" data-action="reset-habits">Reset today’s checks</button></section>
      <section class="panel routine-score"><div class="eyebrow">DAILY COMPLETION</div><div class="big">${p}<span style="font-size:17px;color:var(--muted)">%</span></div><div class="track"><div class="track-fill" style="width:${p}%"></div></div><p>${count} of ${habits.length} essentials checked. A missed habit is just an opportunity to try again tomorrow.</p><div class="callout"><b>Keep it flexible.</b> Never skip meals, lose sleep, or overexercise just to finish a checklist.</div></section></div>`;
  }
  function progressView() {
    const overall = percent(completedTotal(), totalLessons());
    return `<div class="page-head"><div><div class="eyebrow">YOUR ACTIVITY / OVER TIME</div><h1>Progress.</h1><p>These numbers measure actions inside this workspace—not attractiveness or personal worth.</p></div><button class="button-secondary" data-view="academy">Continue learning ↗</button></div>
      <div class="grid progress-overview"><section class="panel progress-card"><div class="eyebrow">TOTAL COURSE PROGRESS</div><div class="progress-number">${overall}%</div><div class="track"><div class="track-fill" style="width:${overall}%"></div></div><p class="muted-copy">${completedTotal()} out of ${totalLessons()} lessons completed</p></section><section class="panel progress-card"><div class="eyebrow">ACTIVE DAYS</div><div class="progress-number">${activityStreak()}</div><p class="muted-copy">Consecutive days with at least one recorded action.</p></section></div>
      <div class="section-head"><div><div class="eyebrow">COURSE BREAKDOWN</div><h2>Learning activity</h2></div></div>
      <div class="panel" style="padding:20px">${courses.map(c => `<div class="bar-row"><span>${escapeHTML(c.title)}</span><div class="track"><div class="track-fill" style="width:${percent(courseCompleted(c), c.lessons.length)}%"></div></div><span class="mono">${courseCompleted(c)}/${c.lessons.length}</span></div>`).join('')}</div>
      <div class="section-head"><div><div class="eyebrow">YOUR RECORD</div><h2>Myth points</h2></div></div><div class="panel" style="padding:19px;display:flex;justify-content:space-between;align-items:center;gap:14px"><div><h3>Earned in the arcade</h3><p class="muted-copy">Points come from games that reward critical thinking. They have no real-world value.</p></div><div class="progress-number" style="margin:0">${state.mythPoints}</div></div>`;
  }
  function profileView() {
    return `<div class="page-head"><div><div class="eyebrow">YOUR SPACE / YOUR PREFERENCES</div><h1>Profile.</h1><p>Set a name and focus that feel useful. Change them whenever your priorities change.</p></div></div>
      <div class="grid profile-layout"><section class="panel profile-card"><div class="profile-avatar">${escapeHTML((state.name || 'C').charAt(0).toUpperCase())}</div><h3>${escapeHTML(state.name)}</h3><p>Personal improvement workspace</p><span class="pill accent">MEMBER PROFILE</span><div style="margin-top:17px;border-top:1px solid var(--line);padding-top:15px;text-align:left"><div class="eyebrow">COURSE COMPLETION</div><h2 style="margin-top:7px">${percent(completedTotal(), totalLessons())}%</h2></div></section>
      <form class="panel profile-form" id="profileForm"><div class="eyebrow">PERSONAL DETAILS</div><h2 style="margin:7px 0 20px">Your profile</h2><div class="field"><label for="profileName">Display name</label><input id="profileName" name="name" maxlength="24" value="${escapeHTML(state.name)}" /></div><div class="field"><label for="profileFocus">Current focus</label><input id="profileFocus" name="focus" maxlength="70" value="${escapeHTML(state.focus)}" /></div><div class="field"><label for="profileNote">Personal note</label><textarea id="profileNote" name="note" maxlength="260">${escapeHTML(state.note)}</textarea></div><button class="button-main" type="submit">Save profile →</button></form></div>`;
  }
  function settingsView() {
    const themes = [['graphite', 'Graphite', '#080b09', '#c8f58d'], ['paper', 'Paper', '#f1f4ee', '#648e3d'], ['violet', 'Violet', '#0d0a13', '#c9a6ff'], ['ocean', 'Ocean', '#081116', '#8dd9e7'], ['moss', 'Moss', '#0b100c', '#b9e69b']];
    return `<div class="page-head"><div><div class="eyebrow">MAKE THE STUDIO YOURS</div><h1>Settings.</h1><p>Choose a theme, adjust motion, and manage your workspace data.</p></div></div>
      <div class="grid settings-grid"><section class="panel settings-card"><div class="eyebrow">APPEARANCE</div><h3 style="margin-top:8px">Color theme</h3><p>Choose the palette that feels best to use.</p><div class="theme-options">${themes.map(t => `<button class="theme-choice ${state.theme === t[0] ? 'selected' : ''}" data-theme="${t[0]}"><div class="theme-swatch" style="background:linear-gradient(135deg,${t[2]} 55%,${t[3]} 55%)"></div><b>${t[1]}</b></button>`).join('')}</div></section>
      <section class="panel settings-card"><div class="eyebrow">INTERFACE</div><h3 style="margin-top:8px">Display preferences</h3><p>Adjust spacing and movement to your comfort.</p><div class="setting-row"><div><b>Compact layout</b><small>Reduce spacing in the main workspace</small></div><button class="switch ${state.compact ? 'on' : ''}" data-toggle="compact" aria-label="Compact layout" aria-pressed="${state.compact}"></button></div><div class="setting-row"><div><b>Reduce motion</b><small>Minimize decorative animation and cursor effects</small></div><button class="switch ${state.reducedMotion ? 'on' : ''}" data-toggle="reducedMotion" aria-label="Reduce motion" aria-pressed="${state.reducedMotion}"></button></div></section>
      <section class="panel settings-card"><div class="eyebrow">YOUR DATA</div><h3 style="margin-top:8px">Browser storage</h3><p>Your profile, preferences, and progress are saved locally in this browser. Nothing is uploaded to a CLEANMAXX server.</p><button class="button-secondary" data-action="export">Export workspace JSON ↓</button><button class="button-secondary ghost" style="margin-left:6px" data-action="replay-intro">Replay intro ↗</button></section>
      <section class="panel settings-card"><div class="eyebrow">RESET</div><h3 style="margin-top:8px">Start fresh</h3><p>This resets course progress, profile details, settings, and local data. Export a backup first if you want to keep a copy.</p><button class="button-secondary" data-action="reset-all">Reset workspace</button></section></div>
      <div class="footer-note">Local-first workspace. Clearing this browser’s site data may remove saved progress. Use the JSON export to keep a backup.</div>`;
  }
  function arcadeView() {
    return `<div class="page-head"><div><div class="eyebrow">PLAY / LEARN / REPEAT</div><h1>Arcade.</h1><p>Small games that reward useful knowledge and spotting ridiculous internet claims.</p></div><span class="pill accent">${state.mythPoints} MYTH POINTS</span></div>
      <div class="grid arcade-grid"><section class="panel game-card"><div class="eyebrow">GAME 01 / SATIRE</div><div class="game-art">🦴</div><h3>Bonesmash Myth Lab</h3><p>Tap the fake bone to break the misinformation meter. The only thing getting smashed is the myth.</p><button class="button-main" data-game="bones">Play Myth Lab →</button></section><section class="panel game-card"><div class="eyebrow">GAME 02 / KNOWLEDGE</div><div class="game-art">✳</div><h3>Routine Rush</h3><p>Test your knowledge of skincare, grooming, fitness, and sensible self-care.</p><button class="button-main" data-game="quiz">Start the quiz →</button></section></div>
      <div class="callout"><b>Reality check.</b> Bonesmashing is a parody game. Never hit or intentionally injure your face. Facial impacts can cause fractures, nerve damage, and serious lasting harm.</div>`;
  }
  function bonesGameView() {
    const step = state.mythTaps % 10;
    return `<div class="game-view"><button class="button-secondary ghost" data-game="none">← Arcade</button><div class="eyebrow" style="margin-top:22px">GAME 01 / MYTH LAB</div><h1 style="font-size:32px;margin:9px 0">Break the myth.</h1><p class="muted-copy">This is a parody clicker. You are not hitting anything real. Each tap removes a layer of misinformation.</p><div class="game-stage"><div class="eyebrow">MISINFORMATION LEVEL</div><span class="fake-bone" id="fakeBone">🦴</span><h2>${step === 0 && state.mythTaps > 0 ? 'The myth has respawned.' : 'The bonesmashing myth'}</h2><p class="muted-copy">${step} / 10 myth fragments removed</p><div class="meter"><div style="width:${step * 10}%"></div></div><button class="button-main" data-action="break-myth">Break one myth ✳</button><p class="muted-copy" style="margin:14px 0 0">MYTH POINTS: ${state.mythPoints}</p></div><div class="callout"><b>The actual lesson:</b> Bonesmashing is not a safe way to alter facial structure. Intentional facial impacts can cause fractures, dental injuries, nerve damage, swelling, and lasting harm.</div></div>`;
  }
  function quizView() {
    if (quizIndex >= quiz.length) {
      return `<div class="game-view"><button class="button-secondary ghost" data-game="none">← Arcade</button><div class="game-stage"><div class="eyebrow">QUIZ COMPLETE</div><div style="font-size:42px;margin:16px">✳</div><h2>Nice work.</h2><p class="muted-copy">You finished the quiz. Correct answers: ${quizAnswers.filter(Boolean).length} / ${quiz.length}.</p><button class="button-main" data-action="restart-quiz">Play again ↗</button></div></div>`;
    }
    const q = quiz[quizIndex];
    return `<div class="game-view"><button class="button-secondary ghost" data-game="none">← Arcade</button><div class="eyebrow" style="margin-top:22px">GAME 02 / ROUTINE RUSH</div><h1 style="font-size:32px;margin:9px 0">Quick knowledge check.</h1><div class="panel" style="padding:21px;margin-top:19px"><div class="eyebrow">QUESTION ${quizIndex + 1} OF ${quiz.length}</div><div class="track" style="margin:13px 0 20px"><div class="track-fill" style="width:${percent(quizIndex, quiz.length)}%"></div></div><h2 style="font-size:18px;margin-bottom:16px">${q.q}</h2>${q.a.map((answer, i) => `<button class="choice" data-answer="${i}">${String.fromCharCode(65 + i)}. &nbsp;${answer}</button>`).join('')}<div id="quizFeedback" class="muted-copy" style="min-height:38px;margin-top:12px"></div><div style="display:flex;justify-content:flex-end;margin-top:12px"><button class="button-main" id="quizNext" data-action="quiz-next" disabled>Next question →</button></div></div></div>`;
  }
  function render() {
    applySettings();
    const labels = { dashboard: 'Overview', academy: 'Academy', lesson: 'Academy / Lesson', routine: 'Daily routine', progress: 'Progress', arcade: 'Arcade', profile: 'Profile', settings: 'Settings' };
    $('#breadcrumbCurrent').textContent = labels[currentView] || 'Overview';
    $$('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === currentView || (currentView === 'lesson' && button.dataset.view === 'academy')));
    let html = '';
    switch (currentView) {
      case 'dashboard': html = dashboardView(); break;
      case 'academy': html = academyView(); break;
      case 'lesson': html = lessonView(); break;
      case 'routine': html = routineView(); break;
      case 'progress': html = progressView(); break;
      case 'arcade': html = activeGame === 'bones' ? bonesGameView() : activeGame === 'quiz' ? quizView() : arcadeView(); break;
      case 'profile': html = profileView(); break;
      case 'settings': html = settingsView(); break;
      default: html = dashboardView();
    }
    $('#viewContainer').innerHTML = html;
    $('#sidebarName').textContent = state.name || 'Your profile';
    $('#sidebarAvatar').textContent = (state.name || 'C').trim().charAt(0).toUpperCase();
  }
  function enterStudio(destination = 'dashboard') {
    state.introSeen = true;
    recordActivity();
    save();
    currentView = destination;
    $('#intro').classList.add('intro-exit');
    setTimeout(() => {
      $('#intro').hidden = true;
      $('#appShell').hidden = false;
      render();
      window.scrollTo({ top: 0, behavior: state.reducedMotion ? 'auto' : 'smooth' });
    }, state.reducedMotion ? 0 : 560);
  }
  function replayIntro() {
    $('#appShell').hidden = true;
    $('#intro').hidden = false;
    $('#intro').classList.remove('intro-exit');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    resizeIntroCanvas();
  }

  /* Canvas network: subtle background particles with a mouse repulsion/connection effect. */
  const canvas = $('#introCanvas');
  const ctx = canvas?.getContext('2d');
  let particles = [];
  let canvasWidth = 0;
  let canvasHeight = 0;
  let animationFrame = 0;
  const pointer = { x: -1000, y: -1000 };
  function resizeIntroCanvas() {
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvasWidth = rect.width;
    canvasHeight = rect.height;
    canvas.width = Math.max(1, Math.floor(rect.width * ratio));
    canvas.height = Math.max(1, Math.floor(rect.height * ratio));
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(85, Math.max(28, Math.floor((canvasWidth * canvasHeight) / 14500)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * canvasWidth,
      y: Math.random() * canvasHeight,
      vx: (Math.random() - 0.5) * 0.22,
      vy: (Math.random() - 0.5) * 0.22,
      radius: 0.7 + Math.random() * 1.1
    }));
  }
  function drawIntroCanvas() {
    if (!ctx || $('#intro').hidden || state.reducedMotion) { animationFrame = 0; return; }
    ctx.clearRect(0, 0, canvasWidth, canvasHeight);
    particles.forEach((p, index) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > canvasWidth) p.vx *= -1;
      if (p.y < 0 || p.y > canvasHeight) p.vy *= -1;
      const dx = p.x - pointer.x; const dy = p.y - pointer.y; const distance = Math.hypot(dx, dy);
      if (distance < 135) { p.x += (dx / (distance || 1)) * 0.16; p.y += (dy / (distance || 1)) * 0.16; }
      ctx.fillStyle = 'rgba(200,245,141,.63)';
      ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.fill();
      for (let j = index + 1; j < particles.length; j++) {
        const q = particles[j]; const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 112) {
          ctx.strokeStyle = `rgba(200,245,141,${0.12 * (1 - d / 112)})`;
          ctx.lineWidth = 0.7; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke();
        }
      }
    });
    animationFrame = requestAnimationFrame(drawIntroCanvas);
  }
  function startCanvas() {
    if (!ctx || state.reducedMotion) return;
    if (!particles.length) resizeIntroCanvas();
    if (!animationFrame && !$('#intro').hidden) animationFrame = requestAnimationFrame(drawIntroCanvas);
  }
  window.addEventListener('resize', () => { resizeIntroCanvas(); if (animationFrame) cancelAnimationFrame(animationFrame); animationFrame = 0; startCanvas(); });
  $('#intro').addEventListener('pointermove', event => {
    const rect = canvas.getBoundingClientRect(); pointer.x = event.clientX - rect.left; pointer.y = event.clientY - rect.top;
  });

  /* Main interface actions are delegated so rendered views remain interactive. */
  document.addEventListener('click', event => {
    const button = event.target.closest('#app button, #app [data-course]');
    if (!button || !app.contains(button)) return;

    if (button.dataset.action === 'enter') { enterStudio('dashboard'); return; }
    if (button.dataset.action === 'explore') { enterStudio('academy'); return; }
    if (button.dataset.view) { currentView = button.dataset.view; activeGame = 'none'; render(); return; }
    if (button.dataset.course) { currentCourseId = button.dataset.course; currentLesson = 0; currentView = 'lesson'; activeGame = 'none'; render(); return; }
    if (button.dataset.lesson !== undefined) { currentLesson = Number(button.dataset.lesson); render(); return; }
    if (button.hasAttribute('data-previous')) { currentLesson = Math.max(0, currentLesson - 1); render(); return; }
    if (button.hasAttribute('data-next')) { currentLesson = Math.min(currentCourse().lessons.length - 1, currentLesson + 1); render(); return; }
    if (button.hasAttribute('data-complete-lesson')) {
      const id = `${currentCourseId}-${currentLesson}`;
      if (state.completed.includes(id)) state.completed = state.completed.filter(item => item !== id);
      else { state.completed.push(id); recordActivity(); }
      save(); render(); showToast(state.completed.includes(id) ? 'Lesson completed.' : 'Completion removed.'); return;
    }
    if (button.dataset.habit !== undefined) {
      const index = Number(button.dataset.habit); state.habits[index] = !state.habits[index];
      if (state.habits[index]) recordActivity(); save(); render(); return;
    }
    if (button.dataset.theme) { state.theme = button.dataset.theme; save(); render(); return; }
    if (button.dataset.toggle) { state[button.dataset.toggle] = !state[button.dataset.toggle]; save(); render(); return; }
    if (button.dataset.game !== undefined) { activeGame = button.dataset.game; if (activeGame === 'quiz') { quizIndex = 0; quizAnswers = []; } render(); return; }
    if (button.dataset.answer !== undefined) {
      const answer = Number(button.dataset.answer); const question = quiz[quizIndex]; const correct = answer === question.correct;
      quizAnswers[quizIndex] = correct;
      $$('.choice').forEach((choice, index) => { choice.disabled = true; if (index === question.correct) choice.classList.add('correct'); if (index === answer && !correct) choice.classList.add('wrong'); });
      $('#quizFeedback').textContent = `${correct ? 'Correct. ' : 'Not quite. '}${question.why}`;
      $('#quizNext').disabled = false;
      if (correct) { state.mythPoints += 2; save(); }
      return;
    }
    switch (button.dataset.action) {
      case 'reset-habits': state.habits = {}; save(); render(); showToast('Today’s checks have been reset.'); break;
      case 'export': {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob); const anchor = document.createElement('a');
        anchor.href = url; anchor.download = 'cleanmaxx-workspace-backup.json'; anchor.click(); URL.revokeObjectURL(url);
        showToast('Workspace backup exported.'); break;
      }
      case 'replay-intro': replayIntro(); break;
      case 'reset-all':
        if (confirm('Reset all CLEANMAXX progress and settings in this browser?')) {
          localStorage.removeItem(STORAGE_KEY); state = { ...defaults }; currentView = 'dashboard'; activeGame = 'none'; currentCourseId = 'foundation'; currentLesson = 0; save(); render(); showToast('Workspace reset.');
        }
        break;
      case 'break-myth':
        state.mythTaps += 1;
        if (state.mythTaps % 10 === 0) { state.mythPoints += 10; recordActivity(); showToast('LEVEL UP: Critical thinking unlocked. +10 points.'); }
        else showToast('Myth fragment removed.');
        save(); render(); break;
      case 'restart-quiz': quizIndex = 0; quizAnswers = []; render(); break;
      case 'quiz-next': quizIndex += 1; render(); break;
    }
  });

  document.addEventListener('input', event => {
    if (event.target.matches('#app [data-course-search]')) {
      courseSearch = event.target.value;
      const results = courses.filter(c => `${c.title} ${c.summary} ${c.category}`.toLowerCase().includes(courseSearch.toLowerCase()));
      const grid = $('#courseResults');
      if (grid) grid.innerHTML = results.map(courseCard).join('') || '<div class="panel" style="padding:22px;grid-column:1/-1;color:var(--muted);font-size:10px">No matching courses. Try another search.</div>';
    }
  });

  document.addEventListener('submit', event => {
    if (event.target.id !== 'profileForm') return;
    event.preventDefault();
    const data = new FormData(event.target);
    state.name = String(data.get('name') || '').trim() || 'Your name';
    state.focus = String(data.get('focus') || '').trim() || 'Build a consistent routine';
    state.note = String(data.get('note') || '').trim();
    save(); render(); showToast('Profile saved.');
  });

  /* Custom cursor: the dot snaps to the mouse; the ring eases behind it. */
  const cursorDot = $('#cursorDot');
  const cursorRing = $('#cursorRing');
  let mouseX = -100, mouseY = -100, ringX = -100, ringY = -100, cursorFrame = 0;
  function updateCursorAvailability() {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const enabled = finePointer && !state.reducedMotion;
    cursorDot.style.display = enabled ? 'block' : 'none';
    cursorRing.style.display = enabled ? 'block' : 'none';
    if (!enabled) { cursorDot.style.opacity = '0'; cursorRing.style.opacity = '0'; }
  }
  function animateCursor() {
    ringX += (mouseX - ringX) * 0.17;
    ringY += (mouseY - ringY) * 0.17;
    cursorRing.style.transform = `translate3d(${ringX}px,${ringY}px,0)`;
    if (Math.abs(mouseX - ringX) + Math.abs(mouseY - ringY) > 0.15) cursorFrame = requestAnimationFrame(animateCursor);
    else cursorFrame = 0;
  }
  document.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || state.reducedMotion) return;
    mouseX = event.clientX; mouseY = event.clientY;
    cursorDot.style.opacity = '1'; cursorRing.style.opacity = '1';
    cursorDot.style.transform = `translate3d(${mouseX}px,${mouseY}px,0)`;
    if (!cursorFrame) cursorFrame = requestAnimationFrame(animateCursor);
  });
  document.addEventListener('pointerover', event => {
    if (event.target.closest('button,a,[role="button"],input,textarea')) cursorRing.classList.add('hover');
  });
  document.addEventListener('pointerout', event => {
    if (event.target.closest('button,a,[role="button"],input,textarea') && !event.relatedTarget?.closest('button,a,[role="button"],input,textarea')) cursorRing.classList.remove('hover');
  });
  document.addEventListener('pointerdown', () => cursorRing.classList.add('down'));
  document.addEventListener('pointerup', () => cursorRing.classList.remove('down'));
  document.addEventListener('pointerleave', () => { cursorDot.style.opacity = '0'; cursorRing.style.opacity = '0'; });
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', updateCursorAvailability);

  applySettings();
  if (state.introSeen) {
    $('#intro').hidden = true;
    $('#appShell').hidden = false;
  }
  render();
  resizeIntroCanvas();
  startCanvas();
})();
