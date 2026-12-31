// Homepage script (index.html).
(()=>{
const $=i=>document.getElementById(i);
// box: x,y,w,h,text,delay,extra style
const box=a=>a.map(([x,y,w,h,t,d,s])=>`<div class="box${d==='hot'?' hot':d==null?'':' lit'}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${typeof d==='number'?`animation-delay:${d}s;`:''}${s||''}">${t}</div>`).join('');
const lab=a=>a.map(([x,y,t,s])=>`<div class="lab" style="left:${x}px;top:${y}px;${s||''}">${t}</div>`).join('');
const wire=(w,h,d)=>`<svg class="wire" aria-hidden="true" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><path d="${d}"/></svg>`;
const pulse=a=>a.map(([d,t,w])=>`<i class="p${w?' w':''}" style="offset-path:path('${d}');animation-delay:${t}s"></i>`).join('');
const page=(w,h,s)=>`<svg role="img" aria-label="Website mock-up" width="${w}" height="${h}" viewBox="0 0 48 40" fill="none" stroke="currentColor" stroke-width="${s}" stroke-linejoin="round" stroke-linecap="round"><rect x="2" y="2" width="44" height="36" rx="5"/><path d="M2 12h44M10 21h14M10 28h9M31 20h8v10h-8z"/></svg>`;
const O='color:#ff7a1a',P='padding:0 14px';

$('big').innerHTML=wire(1040,580,'M200 60H468M520 112V200M520 156H202Q190 156 190 168V200M520 156H838Q850 156 850 168V200M190 256V290M82 290H298M82 290Q70 290 70 302V372M150 290V372M230 290V372M298 290Q310 290 310 302V372M520 256V290M412 290H628M412 290Q400 290 400 302V372M480 290V372M560 290V372M628 290Q640 290 640 302V372M850 256V290M742 290H958M742 290Q730 290 730 302V372M810 290V372M890 290V372M958 290Q970 290 970 302V372M520 456V500M770 536H840')
+pulse([['M200 60H468',0],['M200 60H468',.5],['M520 112V156H202Q190 156 190 168V200',1.1],['M520 112V200',1.3],['M520 112V156H838Q850 156 850 168V200',1.1],['M190 256V290H82Q70 290 70 302V372',2.2,1],['M190 256V290H150V372',2.7],['M190 256V290H230V372',2.4],['M190 256V290H298Q310 290 310 302V372',3,1],['M520 256V290H412Q400 290 400 302V372',2.6],['M520 256V290H480V372',2.3,1],['M520 256V290H560V372',3.1],['M520 256V290H628Q640 290 640 302V372',2.5],['M850 256V290H742Q730 290 730 302V372',2.9],['M850 256V290H810V372',2.2],['M850 256V290H890V372',2.8,1],['M850 256V290H958Q970 290 970 302V372',2.4],['M520 456V500',3.6],['M770 536H840',4.4,1],['M770 536H840',4.9,1]])
+lab([[0,0,'<b>1</b> see it'],[594,36,'free mock-up',O+';font-size:18px'],[594,62,'no payment until you say yes'],[0,146,'<b>2</b> we build it'],[0,526,'<b>3</b> it grows']])
+box([[0,32,200,56,'your business'],[468,8,104,104,page(48,40,2.5),'hot','border-radius:16px'],[60,200,260,56,'pages + words',2],[390,200,260,56,'enquiries + payments',2.2],[720,200,260,56,'google + maps',2],[0,372,1040,84,'yourbusiness.co.uk',null,'justify-content:flex-start;padding-left:28px;background:#1b1a18;color:#f2f1ed;font-size:17px'],[560,396,96,36,'home',3],[668,396,110,36,'services',3.2],[790,396,104,36,'reviews',3.4],[906,396,104,36,'contact',3.6],[270,500,500,72,'live, and looked after','hot','font-size:18px'],[840,508,200,56,'new enquiries',5]]);

$('sm').innerHTML=wire(340,424,'M104 44H138M170 76V122M170 100H64Q56 100 56 108V122M170 100H276Q284 100 284 108V122M56 170V240M28 192H84M28 192Q20 192 20 200V240M84 192Q92 192 92 200V240M170 170V240M142 192H198M142 192Q134 192 134 200V240M198 192Q206 192 206 200V240M284 170V240M256 192H312M256 192Q248 192 248 200V240M312 192Q320 192 320 200V240M105 324V356M210 386H236')
+pulse([['M104 44H138',0],['M170 76V100H64Q56 100 56 108V122',1],['M170 76V122',1.2],['M170 76V100H276Q284 100 284 108V122',1],['M56 170V192H28Q20 192 20 200V240',2.1,1],['M56 170V240',2.6],['M56 170V192H84Q92 192 92 200V240',2.3],['M170 170V192H142Q134 192 134 200V240',2.5],['M170 170V240',2.2,1],['M170 170V192H198Q206 192 206 200V240',2.8],['M284 170V192H256Q248 192 248 200V240',2.2],['M284 170V240',2.9],['M284 170V192H312Q320 192 320 200V240',2.4,1],['M105 324V356',3.5],['M210 386H236',4.3,1]])
+box([[0,22,104,44,'your business',null,P],[138,12,64,64,page(32,27,3),'hot','border-radius:12px'],[4,122,104,48,'pages + words',1.9,P],[118,122,104,48,'enquiries + payments',2.1],[232,122,104,48,'google + maps',1.9,P],[0,240,340,84,'',null,'background:#1b1a18'],[14,280,60,30,'home',2.9],[82,280,80,30,'services',3.1],[170,280,74,30,'reviews',3.3],[252,280,74,30,'contact',3.5],[0,356,210,60,'live, and looked after','hot'],[236,362,104,48,'new enquiries',4.8,P]])
+lab([[0,0,'<b>1</b> see it'],[214,26,'free mock-up',O],[214,45,'pay nothing yet'],[0,78,'<b>2</b> we build it'],[14,252,'yourbusiness.co.uk','color:#f2f1ed'],[0,333,'<b>3</b> it grows']]);

const ag=n=>`<span>${n} agent</span>`;
$('ag').innerHTML=wire(340,226,'M144 24H160Q168 24 168 32V194Q168 202 160 202H144M144 83H168M144 143H168M168 113H192M256 113H280')
+pulse([['M144 24H160Q168 24 168 32V113H192',0],['M144 83H168V113H192',1.1],['M144 143H168V113H192',2.2],['M144 202H160Q168 202 168 194V113H192',3.3],['M256 113H280',1.5,1],['M256 113H280',2.6,1],['M256 113H280',3.7,1],['M256 113H280',4.8,1]])
+box([[0,0,144,48,ag('social'),0],[0,59,144,48,ag('email'),1.1],[0,119,144,48,ag('engagement'),2.2],[0,178,144,48,ag('report'),3.3],[192,81,64,64,'<svg role="img" aria-label="Approved" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 15l6 6L23 8"/></svg>','hot','border-radius:12px'],[280,91,60,44,'sent']])
+lab([[192,152,'your OK',O+';width:64px;text-align:center']]);

$('dr').innerHTML=[['ledgerline','Ledgerline','invoicing and tax app, concept'],['opuless','Opuless','skincare shop, own brand'],['books','In The Books','habits and money app, concept']].map(([f,n,w])=>`<figure><div class="win"><div aria-hidden="true"><i></i><i></i><i></i></div><img src="/work/_thumbs/${f}-0.jpg" alt="${n} homepage"></div><figcaption><b>${n}</b> ${w}</figcaption></figure>`).join('').repeat(4);

const mb=$('mb'),pm=$('pm'),set=o=>{pm.hidden=!o;mb.setAttribute('aria-expanded',o)};
mb.onclick=()=>set(pm.hidden);
pm.onclick=e=>{if(e.target.closest('a'))set(false)};

window.hhQuotes=[
    {q:"The only way to do great work is to love what you do.",a:"Steve Jobs"},
    {q:"Reality is merely an illusion, albeit a very persistent one.",a:"Albert Einstein"},
    {q:"The mind is everything. What you think you become.",a:"Buddha"},
    {q:"In the middle of difficulty lies opportunity.",a:"Albert Einstein"},
    {q:"What you seek is seeking you.",a:"Rumi"},
    {q:"The universe is not outside of you. Look inside yourself; everything that you want, you already are.",a:"Rumi"},
    {q:"Be the change you wish to see in the world.",a:"Gandhi"},
    {q:"Yesterday I was clever, so I wanted to change the world. Today I am wise, so I am changing myself.",a:"Rumi"},
    {q:"Knowing yourself is the beginning of all wisdom.",a:"Aristotle"},
    {q:"The wound is the place where the Light enters you.",a:"Rumi"},
    {q:"Do not go where the path may lead, go instead where there is no path and leave a trail.",a:"Ralph Waldo Emerson"},
    {q:"Your task is not to seek for love, but merely to seek and find all the barriers within yourself that you have built against it.",a:"Rumi"},
    {q:"The only true wisdom is in knowing you know nothing.",a:"Socrates"},
    {q:"Everything you can imagine is real.",a:"Pablo Picasso"},
    {q:"He who has a why to live can bear almost any how.",a:"Friedrich Nietzsche"},
    {q:"Silence is the language of god, all else is poor translation.",a:"Rumi"},
    {q:"The obstacle is the way.",a:"Marcus Aurelius"},
    {q:"We suffer more in imagination than in reality.",a:"Seneca"},
    {q:"The best time to plant a tree was 20 years ago. The second best time is now.",a:"Chinese Proverb"},
    {q:"I am not what happened to me, I am what I choose to become.",a:"Carl Jung"},
    {q:"The cosmos is within us. We are made of star-stuff.",a:"Carl Sagan"},
    {q:"Waste no more time arguing about what a good man should be. Be one.",a:"Marcus Aurelius"},
    {q:"Out beyond ideas of wrongdoing and rightdoing there is a field. I'll meet you there.",a:"Rumi"},
    {q:"Don't let the noise of others' opinions drown out your own inner voice.",a:"Steve Jobs"},
    {q:"The unexamined life is not worth living.",a:"Socrates"},
    {q:"You must be the change you wish to see in the world.",a:"Mahatma Gandhi"},
    {q:"Wherever you go, go with all your heart.",a:"Confucius"},
    {q:"It is not the strongest of the species that survives, nor the most intelligent. It is the one most adaptable to change.",a:"Charles Darwin"},
    {q:"When I let go of what I am, I become what I might be.",a:"Lao Tzu"},
    {q:"The meaning of life is to find your gift. The purpose of life is to give it away.",a:"Pablo Picasso"},
    {q:"Energy and persistence conquer all things.",a:"Benjamin Franklin"},
    {q:"The soul always knows what to do to heal itself. The challenge is to silence the mind.",a:"Caroline Myss"},
    {q:"You are not a drop in the ocean. You are the entire ocean in a drop.",a:"Rumi"},
    {q:"The privilege of a lifetime is to become who you truly are.",a:"Carl Jung"},
    {q:"Respond; don't react. Listen; don't talk. Think; don't assume.",a:"Raji Lukkoor"},
    {q:"The only impossible journey is the one you never begin.",a:"Tony Robbins"},
    {q:"What lies behind us and what lies before us are tiny matters compared to what lies within us.",a:"Ralph Waldo Emerson"},
    {q:"The desire to reach for the stars is ambitious. The desire to reach hearts is wise.",a:"Maya Angelou"},
    {q:"The mind, once stretched by a new idea, never returns to its original dimensions.",a:"Oliver Wendell Holmes"},
    {q:"If the doors of perception were cleansed everything would appear as it is: infinite.",a:"William Blake"},
    {q:"No man is free who is not master of himself.",a:"Epictetus"},
    {q:"The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate.",a:"Ralph Waldo Emerson"},
    {q:"Absorb what is useful, discard what is useless and add what is specifically your own.",a:"Bruce Lee"},
    {q:"We are what we repeatedly do. Excellence, then, is not an act, but a habit.",a:"Aristotle"},
    {q:"The quieter you become, the more you can hear.",a:"Ram Dass"},
    {q:"Man cannot discover new oceans unless he has the courage to lose sight of the shore.",a:"André Gide"},
    {q:"In the depth of winter, I finally learned that within me there lay an invincible summer.",a:"Albert Camus"},
    {q:"The secret of getting ahead is getting started.",a:"Mark Twain"},
    {q:"Life shrinks or expands in proportion to one's courage.",a:"Anaïs Nin"},
    {q:"If you are irritated by every rub, how will your mirror be polished?",a:"Rumi"},
    {q:"Consciousness is the greatest movie-making machine ever invented.",a:"Deepak Chopra"},
    {q:"The measure of intelligence is the ability to change.",a:"Albert Einstein"},
    {q:"It is during our darkest moments that we must focus to see the light.",a:"Aristotle"},
    {q:"The only person you are destined to become is the person you decide to be.",a:"Ralph Waldo Emerson"},
    {q:"An unexamined life is not worth living.",a:"Socrates"},
    {q:"Fortune favours the bold.",a:"Virgil"},
    {q:"To think is easy. To act is hard. But the hardest thing in the world is to act in accordance with your thinking.",a:"Goethe"},
    {q:"The present moment is filled with joy and happiness. If you are attentive, you will see it.",a:"Thich Nhat Hanh"},
    {q:"We cannot solve our problems with the same thinking we used when we created them.",a:"Albert Einstein"},
    {q:"Mastering others is strength. Mastering yourself is true power.",a:"Lao Tzu"},
    {q:"The best revenge is massive success.",a:"Frank Sinatra"},
    {q:"Your vision will become clear only when you can look into your own heart.",a:"Carl Jung"},
    {q:"Nothing ever goes away until it teaches us what we need to know.",a:"Pema Chödrön"},
    {q:"The two most important days in your life are the day you are born and the day you find out why.",a:"Mark Twain"},
    {q:"What we achieve inwardly will change outer reality.",a:"Plutarch"},
    {q:"Not all those who wander are lost.",a:"J.R.R. Tolkien"},
    {q:"The world as we have created it is a process of our thinking. It cannot be changed without changing our thinking.",a:"Albert Einstein"},
    {q:"Stop acting so small. You are the universe in ecstatic motion.",a:"Rumi"},
    {q:"Hardships often prepare ordinary people for an extraordinary destiny.",a:"C.S. Lewis"},
    {q:"Tension is who you think you should be. Relaxation is who you are.",a:"Chinese Proverb"},
    {q:"A ship in harbor is safe, but that is not what ships are built for.",a:"John A. Shedd"},
    {q:"Let yourself be silently drawn by the strange pull of what you really love.",a:"Rumi"},
    {q:"He who fears he shall suffer, already suffers what he fears.",a:"Montaigne"},
    {q:"The only limit to our realization of tomorrow will be our doubts of today.",a:"Franklin D. Roosevelt"},
    {q:"What you think, you become. What you feel, you attract. What you imagine, you create.",a:"Buddha"},
    {q:"Act as if what you do makes a difference. It does.",a:"William James"},
    {q:"The successful warrior is the average man, with laser-like focus.",a:"Bruce Lee"},
    {q:"You cannot swim for new horizons until you have courage to lose sight of the shore.",a:"William Faulkner"},
    {q:"Don't judge each day by the harvest you reap but by the seeds that you plant.",a:"Robert Louis Stevenson"},
    {q:"The impediment to action advances action. What stands in the way becomes the way.",a:"Marcus Aurelius"},
    {q:"Before you speak, let your words pass through three gates: Is it true? Is it necessary? Is it kind?",a:"Rumi"},
    {q:"We are shaped by our thoughts; we become what we think.",a:"Buddha"},
    {q:"Turn your wounds into wisdom.",a:"Oprah Winfrey"},
    {q:"The truth is, everyone is going to hurt you. You just got to find the ones worth suffering for.",a:"Bob Marley"},
    {q:"Simplicity is the ultimate sophistication.",a:"Leonardo da Vinci"},
    {q:"You have power over your mind — not outside events. Realize this, and you will find strength.",a:"Marcus Aurelius"},
    {q:"Everything has beauty, but not everyone sees it.",a:"Confucius"},
    {q:"Be where you are, not where you think you should be.",a:"Unknown"},
    {q:"The way out is through.",a:"Robert Frost"},
    {q:"Don't explain your philosophy. Embody it.",a:"Epictetus"},
    {q:"It always seems impossible until it's done.",a:"Nelson Mandela"},
    {q:"Who looks outside, dreams; who looks inside, awakes.",a:"Carl Jung"},
    {q:"The cave you fear to enter holds the treasure you seek.",a:"Joseph Campbell"},
    {q:"Knowledge speaks, but wisdom listens.",a:"Jimi Hendrix"},
    {q:"The greatest glory in living lies not in never falling, but in rising every time we fall.",a:"Nelson Mandela"},
    {q:"Do what you can, with what you have, where you are.",a:"Theodore Roosevelt"},
    {q:"Life is what happens when you're busy making other plans.",a:"John Lennon"},
    {q:"Raise your words, not voice. It is rain that grows flowers, not thunder.",a:"Rumi"},
    {q:"In a gentle way, you can shake the world.",a:"Mahatma Gandhi"},
    {q:"The universe is under no obligation to make sense to you.",a:"Neil deGrasse Tyson"},
    {q:"There is nothing either good or bad, but thinking makes it so.",a:"Shakespeare"},
    {q:"Stay hungry, stay foolish.",a:"Steve Jobs"},
    {q:"We do not see things as they are, we see them as we are.",a:"Anaïs Nin"},
    {q:"With the new day comes new strength and new thoughts.",a:"Eleanor Roosevelt"},
    {q:"Imagination is more important than knowledge.",a:"Albert Einstein"},
    {q:"The only way to deal with an unfree world is to become so absolutely free that your very existence is an act of rebellion.",a:"Albert Camus"},
    {q:"I think therefore I am.",a:"René Descartes"},
    {q:"The noblest pleasure is the joy of understanding.",a:"Leonardo da Vinci"},
    {q:"As above, so below. As within, so without.",a:"Hermes Trismegistus"},
    {q:"Argue for your limitations, and sure enough they're yours.",a:"Richard Bach"},
    {q:"Believe you can and you're halfway there.",a:"Theodore Roosevelt"},
    {q:"The art of being wise is the art of knowing what to overlook.",a:"William James"},
    {q:"No one can make you feel inferior without your consent.",a:"Eleanor Roosevelt"},
    {q:"The greatest weapon against stress is our ability to choose one thought over another.",a:"William James"},
    {q:"If you want to find the secrets of the universe, think in terms of energy, frequency and vibration.",a:"Nikola Tesla"},
    {q:"Where there is ruin, there is hope for a treasure.",a:"Rumi"},
    {q:"Be patient. Everything comes to you in the right moment.",a:"Buddha"},
    {q:"The only thing we have to fear is fear itself.",a:"Franklin D. Roosevelt"},
    {q:"Our lives begin to end the day we become silent about things that matter.",a:"Martin Luther King Jr."},
    {q:"I have not failed. I've just found 10,000 ways that won't work.",a:"Thomas Edison"},
    {q:"The journey of a thousand miles begins with one step.",a:"Lao Tzu"},
    {q:"Be yourself; everyone else is already taken.",a:"Oscar Wilde"},
    {q:"Happiness is not something ready made. It comes from your own actions.",a:"Dalai Lama"},
    {q:"The only real prison is fear, and the only real freedom is freedom from fear.",a:"Aung San Suu Kyi"},
    {q:"You miss 100% of the shots you don't take.",a:"Wayne Gretzky"},
    {q:"I cannot teach anybody anything. I can only make them think.",a:"Socrates"},
    {q:"What we know is a drop, what we don't know is an ocean.",a:"Isaac Newton"},
    {q:"The more that you read, the more things you will know. The more that you learn, the more places you'll go.",a:"Dr. Seuss"},
    {q:"If you don't stand for something you will fall for anything.",a:"Gordon A. Eadie"},
    {q:"The future belongs to those who believe in the beauty of their dreams.",a:"Eleanor Roosevelt"},
    {q:"Strive not to be a success, but rather to be of value.",a:"Albert Einstein"},
    {q:"Whether you think you can or you think you can't, you're right.",a:"Henry Ford"},
    {q:"The true sign of intelligence is not knowledge but imagination.",a:"Albert Einstein"},
    {q:"Darkness cannot drive out darkness: only light can do that.",a:"Martin Luther King Jr."},
    {q:"The mind is its own place, and in itself can make a heaven of hell, a hell of heaven.",a:"John Milton"},
    {q:"Your time is limited, don't waste it living someone else's life.",a:"Steve Jobs"},
    {q:"Appear weak when you are strong, and strong when you are weak.",a:"Sun Tzu"},
    {q:"Every saint has a past, and every sinner has a future.",a:"Oscar Wilde"},
    {q:"The things you think about determine the quality of your mind.",a:"Marcus Aurelius"},
    {q:"One day or day one. You decide.",a:"Paulo Coelho"},
    {q:"Life is really simple, but we insist on making it complicated.",a:"Confucius"},
    {q:"The only person you should try to be better than is the person you were yesterday.",a:"Unknown"},
    {q:"What is necessary to change a person is to change his awareness of himself.",a:"Abraham Maslow"},
    {q:"Man is not worried by real problems so much as by his imagined anxieties about real problems.",a:"Epictetus"},
    {q:"All that we are is the result of what we have thought.",a:"Buddha"},
    {q:"In three words I can sum up everything I've learned about life: it goes on.",a:"Robert Frost"},
    {q:"Let go of who you think you're supposed to be; embrace who you are.",a:"Brené Brown"},
    {q:"The ego is not master in its own house.",a:"Sigmund Freud"},
    {q:"Nothing is permanent in this wicked world, not even our troubles.",a:"Charlie Chaplin"},
    {q:"Don't let yesterday take up too much of today.",a:"Will Rogers"},
    {q:"The lion doesn't concern himself with the opinion of sheep.",a:"George R.R. Martin"},
    {q:"Everything you've ever wanted is on the other side of fear.",a:"George Addair"},
    {q:"Genius is one percent inspiration and ninety-nine percent perspiration.",a:"Thomas Edison"},
    {q:"You were born with wings, why prefer to crawl through life?",a:"Rumi"},
    {q:"The mind is not a vessel to be filled, but a fire to be kindled.",a:"Plutarch"},
    {q:"Don't count the days, make the days count.",a:"Muhammad Ali"},
    {q:"The world breaks everyone, and afterward, some are strong at the broken places.",a:"Ernest Hemingway"},
    {q:"Success is not final, failure is not fatal: it is the courage to continue that counts.",a:"Winston Churchill"},
    {q:"Fall seven times, stand up eight.",a:"Japanese Proverb"},
    {q:"Peace comes from within. Do not seek it without.",a:"Buddha"},
    {q:"May you live all the days of your life.",a:"Jonathan Swift"},
    {q:"Discipline equals freedom.",a:"Jocko Willink"},
    {q:"The only way to make sense out of change is to plunge into it, move with it, and join the dance.",a:"Alan Watts"},
    {q:"The greatest discovery of all time is that a person can change their future by merely changing their attitude.",a:"Oprah Winfrey"},
    {q:"Stars can't shine without darkness.",a:"D.H. Sidebottom"},
    {q:"In the end, it's not the years in your life that count. It's the life in your years.",a:"Abraham Lincoln"},
    {q:"Try not to become a man of success. Rather become a man of value.",a:"Albert Einstein"},
    {q:"Courage is not the absence of fear but the triumph over it.",a:"Nelson Mandela"},
    {q:"Work hard in silence. Let your success be the noise.",a:"Frank Ocean"},
    {q:"The way to get started is to quit talking and begin doing.",a:"Walt Disney"},
    {q:"Well done is better than well said.",a:"Benjamin Franklin"},
    {q:"If you want to go fast, go alone. If you want to go far, go together.",a:"African Proverb"},
    {q:"Study the past if you would define the future.",a:"Confucius"},
    {q:"I am the master of my fate, I am the captain of my soul.",a:"William Ernest Henley"},
    {q:"The best way to predict the future is to create it.",a:"Peter Drucker"},
    {q:"To live is the rarest thing in the world. Most people exist, that is all.",a:"Oscar Wilde"},
    {q:"Logic will get you from A to Z; imagination will get you everywhere.",a:"Albert Einstein"},
    {q:"What you do speaks so loudly that I cannot hear what you say.",a:"Ralph Waldo Emerson"},
    {q:"Keep your face always toward the sunshine, and shadows will fall behind you.",a:"Walt Whitman"},
    {q:"Those who dare to fail miserably can achieve greatly.",a:"John F. Kennedy"},
    {q:"A man who dares to waste one hour of time has not discovered the value of life.",a:"Charles Darwin"},
    {q:"Don't be satisfied with stories, how things have gone with others. Unfold your own myth.",a:"Rumi"},
    {q:"The only thing standing between you and your goal is the story you keep telling yourself.",a:"Jordan Belfort"},
    {q:"All truths are easy to understand once they are discovered; the point is to discover them.",a:"Galileo"},
    {q:"Change your thoughts and you change your world.",a:"Norman Vincent Peale"},
    {q:"It does not matter how slowly you go as long as you do not stop.",a:"Confucius"},
    {q:"A reader lives a thousand lives before he dies. The man who never reads lives only one.",a:"George R.R. Martin"},
    {q:"The most common way people give up their power is by thinking they don't have any.",a:"Alice Walker"},
    {q:"Begin at once to live, and count each separate day as a separate life.",a:"Seneca"},
    {q:"There is no greater agony than bearing an untold story inside you.",a:"Maya Angelou"},
    {q:"He who conquers himself is the mightiest warrior.",a:"Confucius"},
    {q:"The only thing I know is that I know nothing.",a:"Socrates"},
    {q:"Impossible is just a big word thrown around by small men.",a:"Muhammad Ali"},
    {q:"Shallow men believe in luck. Strong men believe in cause and effect.",a:"Ralph Waldo Emerson"},
    {q:"The best preparation for tomorrow is doing your best today.",a:"H. Jackson Brown Jr."},
    {q:"Awareness is the greatest agent for change.",a:"Eckhart Tolle"},
    {q:"What worries you, masters you.",a:"John Locke"},
    {q:"When you realize nothing is lacking, the whole world belongs to you.",a:"Lao Tzu"},
    {q:"A thousand-mile journey starts beneath one's feet.",a:"Lao Tzu"},
    {q:"Think lightly of yourself and deeply of the world.",a:"Miyamoto Musashi"},
    {q:"Doubt is the origin of wisdom.",a:"René Descartes"},
    {q:"The price of anything is the amount of life you exchange for it.",a:"Henry David Thoreau"},
    {q:"Nature does not hurry, yet everything is accomplished.",a:"Lao Tzu"},
    {q:"With our thoughts, we make the world.",a:"Buddha"},
    {q:"The doors will be opened to those who are bold enough to knock.",a:"Tony Gaskins"},
    {q:"Destiny is not a matter of chance; it is a matter of choice.",a:"William Jennings Bryan"},
    {q:"Every moment is a fresh beginning.",a:"T.S. Eliot"},
    {q:"Knowing is not enough, we must apply. Willing is not enough, we must do.",a:"Goethe"},
    {q:"If you hear a voice within you say 'you cannot paint,' then by all means paint and that voice will be silenced.",a:"Vincent Van Gogh"},
    {q:"To be great is to be misunderstood.",a:"Ralph Waldo Emerson"},
    {q:"I destroy my enemies when I make them my friends.",a:"Abraham Lincoln"},
    {q:"He who is not courageous enough to take risks will accomplish nothing in life.",a:"Muhammad Ali"},
    {q:"The key to immortality is first living a life worth remembering.",a:"Bruce Lee"},
    {q:"Every exit is an entry somewhere else.",a:"Tom Stoppard"},
    {q:"There are no limitations to the mind except those we acknowledge.",a:"Napoleon Hill"},
    {q:"Men's natures are alike; it is their habits that carry them far apart.",a:"Confucius"},
    {q:"We generate fears while we sit. We overcome them by action.",a:"Dr. Henry Link"},
    {q:"It is never too late to be what you might have been.",a:"George Eliot"},
    {q:"The only journey is the journey within.",a:"Rainer Maria Rilke"},
    {q:"Make your life a masterpiece; imagine no limitations on what you can be, have, or do.",a:"Brian Tracy"},
    {q:"Love the life you live. Live the life you love.",a:"Bob Marley"},
    {q:"The whole secret of existence is to have no fear.",a:"Buddha"},
    {q:"What comes easy won't last. What lasts won't come easy.",a:"Unknown"},
    {q:"First they ignore you, then they ridicule you, then they fight you, and then you win.",a:"Mahatma Gandhi"},
    {q:"Wise men speak because they have something to say; fools because they have to say something.",a:"Plato"},
    {q:"A smooth sea never made a skilled sailor.",a:"Franklin D. Roosevelt"},
    {q:"The successful man will profit from his mistakes and try again in a different way.",a:"Dale Carnegie"},
    {q:"Dream big and dare to fail.",a:"Norman Vaughan"},
    {q:"Real knowledge is to know the extent of one's ignorance.",a:"Confucius"},
    {q:"The greatest teacher, failure is.",a:"Yoda"},
    {q:"Limitations live only in our minds. But if we use our imaginations, our possibilities become limitless.",a:"Jamie Paolinetti"},
    {q:"The energy of the mind is the essence of life.",a:"Aristotle"},
    {q:"What we think, we become.",a:"Buddha"},
    {q:"When one door of happiness closes, another opens.",a:"Helen Keller"},
    {q:"If you look at what you have in life, you'll always have more.",a:"Oprah Winfrey"},
    {q:"The only thing we never get enough of is love; and the only thing we never give enough of is love.",a:"Henry Miller"},
    {q:"Security is mostly a superstition. Life is either a daring adventure, or nothing.",a:"Helen Keller"},
    {q:"Strong minds discuss ideas, average minds discuss events, weak minds discuss people.",a:"Socrates"},
    {q:"Not how long, but how well you have lived is the main thing.",a:"Seneca"},
    {q:"The greatest accomplishment is not in never falling, but in rising again after you fall.",a:"Vince Lombardi"},
    {q:"We become what we think about most of the time.",a:"Earl Nightingale"},
    {q:"Opportunity is missed by most people because it is dressed in overalls and looks like work.",a:"Thomas Edison"},
    {q:"Never let the fear of striking out keep you from playing the game.",a:"Babe Ruth"},
    {q:"Create the highest, grandest vision possible for your life, because you become what you believe.",a:"Oprah Winfrey"},
    {q:"Whatever the mind can conceive and believe, it can achieve.",a:"Napoleon Hill"},
    {q:"People who are crazy enough to think they can change the world, are the ones who do.",a:"Rob Siltanen"},
    {q:"Be so good they can't ignore you.",a:"Steve Martin"},
    {q:"Either write something worth reading or do something worth writing.",a:"Benjamin Franklin"},
    {q:"What the caterpillar calls the end of the world, the master calls a butterfly.",a:"Richard Bach"},
    {q:"The more you know, the more you realize you don't know.",a:"Aristotle"},
    {q:"Until you make the unconscious conscious, it will direct your life and you will call it fate.",a:"Carl Jung"},
    {q:"Defeat is a state of mind; no one is ever defeated until defeat has been accepted as a reality.",a:"Bruce Lee"},
    {q:"You can't use up creativity. The more you use, the more you have.",a:"Maya Angelou"},
    {q:"When you change the way you look at things, the things you look at change.",a:"Wayne Dyer"},
    {q:"Be water, my friend.",a:"Bruce Lee"},
    {q:"Life isn't about finding yourself. Life is about creating yourself.",a:"George Bernard Shaw"},
    {q:"The man who moves a mountain begins by carrying away small stones.",a:"Confucius"},
    {q:"Don't wait for the perfect moment. Take the moment and make it perfect.",a:"Zoey Sayward"},
    {q:"Every artist was first an amateur.",a:"Ralph Waldo Emerson"},
    {q:"What is real cannot be threatened. What is unreal does not exist.",a:"A Course in Miracles"},
    {q:"The struggle you're in today is developing the strength you need for tomorrow.",a:"Robert Tew"},
    {q:"If not now, when?",a:"Hillel the Elder"},
    {q:"The beginning is always today.",a:"Mary Shelley"},
    {q:"Small daily improvements are the key to staggering long-term results.",a:"Unknown"},
    {q:"He who would learn to fly one day must first learn to walk and run and climb and dance.",a:"Friedrich Nietzsche"},
    {q:"To know the road ahead, ask those coming back.",a:"Chinese Proverb"},
    {q:"The bamboo that bends is stronger than the oak that resists.",a:"Japanese Proverb"},
    {q:"What we fear doing most is usually what we most need to do.",a:"Tim Ferriss"},
    {q:"The world is full of magic things, patiently waiting for our senses to grow sharper.",a:"W.B. Yeats"},
    {q:"Comparison is the thief of joy.",a:"Theodore Roosevelt"},
    {q:"If your actions inspire others to dream more, learn more, do more, you are a leader.",a:"John Quincy Adams"},
    {q:"Leap and the net will appear.",a:"John Burroughs"},
    {q:"Those who know do not speak. Those who speak do not know.",a:"Lao Tzu"},
    {q:"To see a world in a grain of sand and a heaven in a wild flower, hold infinity in the palm of your hand and eternity in an hour.",a:"William Blake"},
    {q:"The master has failed more times than the beginner has even tried.",a:"Stephen McCranie"},
    {q:"Your beliefs become your thoughts, your thoughts become your words, your words become your actions.",a:"Mahatma Gandhi"},
    {q:"The day you decide to do it is your lucky day.",a:"Japanese Proverb"},
    {q:"Nothing great was ever achieved without enthusiasm.",a:"Ralph Waldo Emerson"},
    {q:"To be yourself in a world that is constantly trying to make you something else is the greatest accomplishment.",a:"Ralph Waldo Emerson"},
    {q:"If you correct your mind, the rest of your life will fall into place.",a:"Lao Tzu"},
    {q:"What counts can't always be counted; what can be counted doesn't always count.",a:"William Bruce Cameron"},
    {q:"Watch your thoughts, they become your destiny.",a:"Lao Tzu"},
    {q:"The fool doth think he is wise, but the wise man knows himself to be a fool.",a:"Shakespeare"},
    {q:"Difficulties strengthen the mind, as labor does the body.",a:"Seneca"},
    {q:"The secret of change is to focus all of your energy not on fighting the old, but on building the new.",a:"Socrates"},
    {q:"Attention is the rarest and purest form of generosity.",a:"Simone Weil"},
    {q:"There is nothing impossible to him who will try.",a:"Alexander the Great"},
    {q:"To understand everything is to forgive everything.",a:"Buddha"},
    {q:"The soul becomes dyed with the color of its thoughts.",a:"Marcus Aurelius"},
    {q:"Don't wish it were easier. Wish you were better.",a:"Jim Rohn"},
    {q:"The secret of happiness is not in doing what one likes, but in liking what one does.",a:"James M. Barrie"},
    {q:"Your life is your message to the world. Make sure it's inspiring.",a:"Lorrin L. Lee"},
    {q:"Permanence, perseverance and persistence in spite of all obstacles: it is this that distinguishes the strong soul from the weak.",a:"Thomas Carlyle"},
    {q:"We are not human beings having a spiritual experience. We are spiritual beings having a human experience.",a:"Pierre Teilhard de Chardin"},
    {q:"The best fighter is never angry.",a:"Lao Tzu"},
    {q:"At the center of your being you have the answer; you know who you are and you know what you want.",a:"Lao Tzu"},
    {q:"Silence is a source of great strength.",a:"Lao Tzu"},
    {q:"The only thing that makes life possible is permanent, intolerable uncertainty.",a:"Ursula K. Le Guin"},
    {q:"Vision without execution is hallucination.",a:"Thomas Edison"},
    {q:"You will never be entirely comfortable. This is the truth behind the champion.",a:"Julien Smith"},
    {q:"Wisdom is not a product of schooling but of the lifelong attempt to acquire it.",a:"Albert Einstein"},
    {q:"Be kind, for everyone you meet is fighting a hard battle.",a:"Plato"},
    {q:"Only the educated are free.",a:"Epictetus"},
    {q:"The path to success is to take massive determined action.",a:"Tony Robbins"},
    {q:"Emancipate yourselves from mental slavery, none but ourselves can free our minds.",a:"Bob Marley"},
    {q:"Stop looking outside for help. You're sourced and fuelled and funded by a renewable resource, which is within you.",a:"Michael Beckwith"},
    {q:"They did not know it was impossible so they did it.",a:"Mark Twain"},
    {q:"Those who cannot change their minds cannot change anything.",a:"George Bernard Shaw"},
    {q:"Rule your mind or it will rule you.",a:"Horace"},
    {q:"Everything in the universe is within you. Ask all from yourself.",a:"Rumi"},
    {q:"Great things are done by a series of small things brought together.",a:"Vincent Van Gogh"},
    {q:"A mind that is stretched by a new experience can never go back to its old dimensions.",a:"Oliver Wendell Holmes"},
    {q:"The measure of who we are is what we do with what we have.",a:"Vince Lombardi"},
    {q:"No pressure, no diamonds.",a:"Thomas Carlyle"},
    {q:"What you are is what you have been. What you'll be is what you do now.",a:"Buddha"},
    {q:"If you want something you've never had, you must be willing to do something you've never done.",a:"Thomas Jefferson"},
    {q:"It is not enough to have a good mind; the main thing is to use it well.",a:"René Descartes"},
    {q:"Man is what he believes.",a:"Anton Chekhov"},
    {q:"The greatest mistake you can make in life is to continually fear you will make one.",a:"Elbert Hubbard"},
    {q:"Nothing can dim the light that shines from within.",a:"Maya Angelou"},
    {q:"First say to yourself what you would be; and then do what you have to do.",a:"Epictetus"},
    {q:"The breeze at dawn has secrets to tell you. Don't go back to sleep.",a:"Rumi"},
    {q:"Forget safety. Live where you fear to live. Destroy your reputation. Be notorious.",a:"Rumi"},
  ];
window.hhApps=[
    { name: 'Vercel', svg: '<svg viewBox="0 0 76 65" fill="#f0efe9"><path d="M37.5274 0L75.0548 65H0L37.5274 0Z"/></svg>' },
    { name: 'Supabase', svg: '<svg viewBox="0 0 109 113" fill="#3ecf8e"><path d="M63.7076 110.284C60.8481 113.885 55.0502 111.912 54.9813 107.314L53.9738 40.0627L99.1935 40.0627C107.384 40.0627 111.952 49.5228 106.859 55.9374L63.7076 110.284Z" fill-opacity="0.6"/><path d="M45.317 2.07103C48.1765 -1.53037 53.9745 0.442937 54.0434 5.04075L54.4849 72.2922H9.83113C1.64038 72.2922 -2.92775 62.8321 2.1655 56.4175L45.317 2.07103Z"/></svg>' },
    { name: 'GitHub', svg: '<svg viewBox="0 0 98 96" fill="#f0efe9"><path fill-rule="evenodd" clip-rule="evenodd" d="M48.854 0C21.839 0 0 22 0 49.217c0 21.756 13.993 40.172 33.405 46.69 2.427.49 3.316-1.059 3.316-2.362 0-1.141-.08-5.052-.08-9.127-13.59 2.934-16.42-5.867-16.42-5.867-2.184-5.704-5.42-7.17-5.42-7.17-4.448-3.015.324-3.015.324-3.015 4.934.326 7.523 5.052 7.523 5.052 4.367 7.496 11.404 5.378 14.235 4.074.404-3.178 1.699-5.378 3.074-6.6-10.839-1.141-22.243-5.378-22.243-24.283 0-5.378 1.94-9.778 5.014-13.2-.485-1.222-2.184-6.275.486-13.038 0 0 4.125-1.304 13.426 5.052a46.97 46.97 0 0 1 12.214-1.63c4.125 0 8.33.571 12.213 1.63 9.302-6.356 13.427-5.052 13.427-5.052 2.67 6.763.97 11.816.485 13.038 3.155 3.422 5.015 7.822 5.015 13.2 0 18.905-11.404 23.06-22.324 24.283 1.78 1.548 3.316 4.481 3.316 9.126 0 6.6-.08 11.897-.08 13.526 0 1.304.89 2.853 3.316 2.364 19.412-6.52 33.405-24.935 33.405-46.691C97.707 22 75.788 0 48.854 0z"/></svg>' },
    { name: 'Google', svg: '<svg viewBox="0 0 24 24"><path d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.2-2.1 3.5-5.1 3.5-8.8z" fill="#4285F4"/><path d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z" fill="#34A853"/><path d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.3a12 12 0 0 0 0 10.8l4-3.1z" fill="#FBBC05"/><path d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.8 3.6-4.9 6.7-4.9z" fill="#EA4335"/></svg>' },
    { name: 'WhatsApp', svg: '<svg viewBox="0 0 24 24" fill="#25D366"><path d="M12 0a12 12 0 0 0-10.3 18.1L0 24l6.1-1.6A12 12 0 1 0 12 0zm0 21.8c-1.8 0-3.6-.5-5.1-1.4l-.4-.2-3.6.9 1-3.5-.2-.4A9.8 9.8 0 1 1 12 21.8zm5.4-7.3c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1l-.9 1.2c-.2.2-.3.2-.6.1a8 8 0 0 1-4-3.5c-.3-.5.3-.5.9-1.6.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5 1.9.8 2.6.9 3.6.7.6-.1 1.8-.7 2-1.5.3-.7.3-1.3.2-1.5-.1-.1-.3-.2-.6-.3z"/></svg>' },
    { name: 'Gmail', svg: '<svg viewBox="0 0 24 24"><path d="M1.6 21h3.8v-9.3L0 7.6v11.8C0 20.3.7 21 1.6 21z" fill="#4285F4"/><path d="M18.5 21h3.9c.9 0 1.6-.7 1.6-1.6V7.6l-5.5 4.1z" fill="#34A853"/><path d="M18.5 4.6v7.1L24 7.6V5.4c0-2-2.3-3.1-3.9-1.9z" fill="#FBBC05"/><path d="M5.4 11.7V4.6L12 9.5l6.5-4.9v7.1L12 16.6z" fill="#EA4335"/><path d="M0 5.4v2.2l5.4 4.1V4.6L3.9 3.5C2.3 2.3 0 3.4 0 5.4z" fill="#C5221F"/></svg>' },
    { name: 'Square', svg: '<svg viewBox="0 0 24 24" fill="none"><rect x="2" y="2" width="20" height="20" rx="4" stroke="#f0efe9" stroke-width="1.5" fill="none"/><path d="M12 7l-1.2 3.6H7.2l2.9 2.1-1.1 3.4L12 14l3 2.1-1.1-3.4 2.9-2.1h-3.6L12 7z" fill="#f0efe9"/></svg>' },
    { name: 'Obsidian', svg: '<svg viewBox="0 0 24 24"><path d="M15.6 1.3 7.4 5.9c-.5.3-.8.8-.8 1.3l-.9 7.3c-.1.5.1 1 .5 1.3l5.6 6.5c.4.5 1.1.6 1.7.3l4.2-2.1c.5-.3.8-.8.8-1.4 0-3.5 1-6.2 1.9-8 .3-.6.2-1.2-.2-1.7l-3.2-7.6c-.3-.8-1-1-1.4-.5z" fill="#7C3AED"/><path d="M15.6 1.3c-.9 2.6-1.6 6.6.8 10.6 1.4 2.2 1.2 5.9.8 8.6l-4.4 2.2c-.6.3-1.3.2-1.7-.3l-.2-.2c3.3-.6 4.6-4.5 3-8.5-1.4-3.5-1.6-8.3 1.7-12.4z" fill="#A78BFA"/></svg>' },
    { name: 'Hermes', svg: '<svg viewBox="0 0 24 24" fill="none" stroke="#e8600a" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18"/><path d="M12 6c-2.5 0-4 1.5-4 3.5S9.5 13 12 13s4 1.5 4 3.5S14.5 20 12 20"/><path d="M12 6c2.5 0 4 1.5 4 3.5"/><path d="M8 4 3 2.5 5 6.5 2.5 7.5 8 8.5"/><path d="M16 4l5-1.5-2 4 2.5 1-5.5 1"/></svg>' },
  ];
(function(){
    const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const BW=256,BH=112,CY=56;
    const ROOMS=[
      {n:'LAB',x:4,y:4,wall:'#4a3a9a',f1:'#1d1742',f2:'#221b4d',a:'#ffd35c',prop:'plant',post:'notes'},
      {n:'STUDIO',x:89,y:4,wall:'#2a5f96',f1:'#10233d',f2:'#132a48',a:'#5cc8ff',prop:'plant',post:'board'},
      {n:'CHECK',x:174,y:4,wall:'#8a3a62',f1:'#2a1426',f2:'#31182d',a:'#ff6b8b',prop:'plant',post:'ticks'},
      {n:'COPY',x:4,y:64,wall:'#2f7a58',f1:'#102a20',f2:'#133225',a:'#5cff9d',prop:'shelf',post:'lines'},
      {n:'RENDER',x:89,y:64,wall:'#8a7230',f1:'#2a2412',f2:'#312a15',a:'#ffa45c',prop:'printer',post:'frame'},
      {n:'DISPATCH',x:174,y:64,wall:'#3a4f8a',f1:'#141b35',f2:'#18203e',a:'#8bf0ff',prop:'boxes',post:'clock'}];
    const RW=78,RH=44;
    const AG=[['COMPASS','#ffd35c','#3a2a1a'],['STENCIL','#5cc8ff','#e8c070'],['THORN','#ff6b8b','#1a1a1a'],['INKWELL','#b98cff','#7a3a2a'],['TAG','#5cff9d','#2a1a10'],['LOUPE','#ffa45c','#c0c0c8'],['SCOUT','#8bf0ff','#5a3a1a']];
    const LINES=[['Scout','scanned 40 rising searches, 6 passed the gate'],['Compass','planned a 12-print botanical wall set'],['Stencil','built all 8 sections'],['Thorn','fact-checked 120 answers, passed 96/100'],['Inkwell','drew 12 artworks in one style'],['Thorn','sent 2 designs back to redraw'],['Tag','wrote title, tags and description'],['Loupe','laid out a 24-page print-ready PDF'],['Shelf','shop draft ready for review'],['Abacus','spend well under today’s cap'],['Finder','checked 60 local businesses, 4 strong fits'],['Kage','retried a timed-out job, fixed']];
    const STAGES=['IDEAS','BUILDING','FACT CHECK','ARTWORK','WRITING','DESIGNING','YOUR OK','LIVE'];
    const desk=(r,k)=>({x:ROOMS[r].x+10+k*38,y:ROOMS[r].y+17});
    const seat=(r,k)=>{const d=desk(r,k);return {x:d.x+10,y:d.y+15}};
    const door=r=>{const R=ROOMS[r],top=R.y<CY;return {x:R.x+39,y:top?R.y+RH:R.y,iy:top?R.y+RH-6:R.y+12}};
    let CREW=null;
    function station(cv,share){
      const ctx=cv.getContext('2d'),buf=document.createElement('canvas');buf.width=BW;buf.height=BH;const b=buf.getContext('2d');
      let W=0,H=0,dp=1;
      const fit=()=>{const r=cv.getBoundingClientRect();dp=Math.min(2,window.devicePixelRatio||1);W=Math.max(256,r.width);H=Math.max(112,r.height);cv.width=Math.round(W*dp);cv.height=Math.round(H*dp)};
      fit();if(window.ResizeObserver)new ResizeObserver(()=>{fit();if(RM)requestAnimationFrame(frame)}).observe(cv);else addEventListener('resize',fit);
      const px=(x,y,w,h,c)=>{b.fillStyle=c;b.fillRect(Math.round(x),Math.round(y),w,h)};
      const occ=new Set();
      const ag=AG.map((a,i)=>{const r=i%6,k=i<6?0:1;occ.add(r+':'+k);const s=seat(r,k);return {n:a[0],c:a[1],hair:a[2],r,k,x:s.x,y:s.y,st:'work',t:1+Math.random()*4,pts:null,seg:0,bub:0,ph:Math.random()*9}});
      if(share)CREW=ag;
      function route(a,r2,k2){const d1=door(a.r),d2=door(r2),s2=seat(r2,k2);return [{x:d1.x,y:d1.iy},{x:d1.x,y:d1.y},{x:d1.x,y:CY},{x:d2.x,y:CY},{x:d2.x,y:d2.y},{x:d2.x,y:d2.iy},s2]}
      function room(R,i,T){
        const {x,y}=R;
        for(let yy=0;yy<RH;yy+=4)for(let xx=0;xx<RW;xx+=4)px(x+xx,y+yy,4,4,((xx+yy)/4)%2?R.f1:R.f2);
        px(x,y,RW,9,R.wall);px(x,y+9,RW,1,'#00000055');
        for(let w=0;w<1;w++){const wx=x+RW-16;px(wx,y+2,12,5,'#0a0d24');px(wx+1,y+3,10,3,'#16205a');if(Math.sin(T*.7+w+i)>.6)px(wx+3+((i*3)%6),y+4,1,1,'#ffffff')}
        // poster
        const p=x+38;px(p,y+2,18,6,'#0e1230');
        if(R.post==='notes'){['#ffd35c','#ff6b8b','#5cff9d','#5cc8ff'].forEach((c,j)=>px(p+2+j*4,y+3+(j%2),3,3,c))}
        if(R.post==='board'){for(let j=0;j<3;j++)px(p+2,y+3+j*2-(j?0:0),6+j*3,1,'#5cc8ff')}
        if(R.post==='ticks'){for(let j=0;j<3;j++){px(p+2+j*5,y+5,1,1,'#5cff9d');px(p+3+j*5,y+6,1,1,'#5cff9d');px(p+4+j*5,y+4,1,1,'#5cff9d');px(p+5+j*5,y+3,1,1,'#5cff9d')}}
        if(R.post==='lines'){for(let j=0;j<3;j++)px(p+2,y+3+j*2,[13,9,11][j],1,'#5cff9d')}
        if(R.post==='frame'){px(p+3,y+3,12,4,'#ffa45c');px(p+5,y+4,3,2,'#6a5a2f');px(p+10,y+4,3,2,'#ff6b8b')}
        if(R.post==='clock'){px(p+6,y+2,6,6,'#e8e4da');px(p+8,y+3,1,3,'#141b35');px(p+9,y+5,2,1,'#141b35')}
        // outline + doorway
        b.strokeStyle='#05061299';b.lineWidth=1;b.strokeRect(x+.5,y+.5,RW-1,RH-1);
        const d=door(i);if(R.y<CY){px(d.x-6,y+RH-1,12,1,R.f2)}else{px(d.x-6,y,12,9,'#0b0f2a');px(d.x-6,y,1,9,'#00000088');px(d.x+5,y,1,9,'#00000088');px(d.x-5,y+8,10,1,R.f2)}
        px(x+14,y+31,50,9,R.wall+'55');px(x+15,y+32,48,7,R.wall+'33');for(let xx=x+16;xx<x+62;xx+=4)px(xx,y+35,2,1,R.a+'40');
        // desks
        for(let k=0;k<2;k++){const D=desk(i,k);px(D.x,D.y+6,20,1,'#2a1d12');px(D.x,D.y,20,6,'#6a4e34');px(D.x,D.y,20,1,'#8a6a48');
          px(D.x+6,D.y-7,9,7,'#1a1a2e');const busy=ag.some(a=>a.st==='work'&&a.r===i&&a.k===k);const fl=busy&&Math.sin(T*9+k*2+i)>-.6;px(D.x+7,D.y-6,7,5,fl?R.a:'#24305a');
          if(busy){for(let l=0;l<3;l++)px(D.x+8,D.y-5+l*2,((T*6+l*3+k)|0)%5+1,1,'#0a0d24')}
          px(D.x+9,D.y-1,3,1,'#1a1a2e');px(D.x+2,D.y+1,4,1,'#e8e4da');px(D.x+7,D.y+8,6,3,'#2a2c44');px(D.x+8,D.y+11,1,2,'#1a1a2a');px(D.x+11,D.y+11,1,2,'#1a1a2a')}
        // corner prop
        const cx=x+RW-10,cy=y+RH-12;
        if(R.prop==='plant'){px(cx+1,cy+6,5,4,'#8a4b2a');px(cx+1,cy+6,5,1,'#a8603a');px(cx+3,cy,1,6,'#2f7a3a');px(cx,cy+1,3,2,'#3fa04a');px(cx+4,cy+2,3,2,'#3fa04a');px(cx+1,cy-1,2,2,'#5cc860')}
        if(R.prop==='shelf'){px(cx-2,cy-2,10,12,'#4a3424');['#ff6b8b','#5cc8ff','#ffd35c','#b98cff','#5cff9d'].forEach((c,j)=>{px(cx-1+j*2,cy-1,1,4,c);px(cx-1+((j+2)%5)*2,cy+4,1,4,c)})}
        if(R.prop==='printer'){px(cx-3,cy+2,12,8,'#c8c8d0');px(cx-3,cy+2,12,2,'#e8e8f0');px(cx-1,cy+5,8,1,'#2a2a3a');px(cx+7,cy+7,1,1,Math.sin(T*5)>0?'#5cff9d':'#1d6b44');const sl=((T*4)|0)%6;px(cx,cy-sl+2,6,sl,'#f3efe6')}
        if(R.prop==='boxes'){px(cx-3,cy+3,7,7,'#a87a4a');px(cx+4,cy+5,6,5,'#b8885a');px(cx-1,cy-2,6,5,'#c89868');px(cx-3,cy+6,7,1,'#7a5a3a');px(cx+4,cy+7,6,1,'#7a5a3a');px(cx+1,cy-2,1,5,'#e8d8a8')}
      }
      function sprite(a,T){
        const fx=Math.round(a.x),fy=Math.round(a.y),walk=a.st==='walk',f=walk?((T*8+a.ph)|0)%2:0,back=a.st==='work';
        px(fx-3,fy,7,1,'rgba(0,0,0,.45)');
        px(fx-2,fy-3,1,3-(f?1:0),'#2a2c44');px(fx+1,fy-3,1,3-(f?0:1),'#2a2c44');
        px(fx-2,fy-7,4,4,a.c);px(fx-2,fy-4,4,1,'#00000033');
        const arm=back?(((T*10+a.ph)|0)%2):0;px(fx-3,fy-7+arm,1,3,a.c);px(fx+2,fy-7+(back?1-arm:0),1,3,a.c);
        px(fx-2,fy-11,4,4,'#f3d2b0');px(fx-2,fy-12,4,2,a.hair);
        if(back)px(fx-2,fy-11,4,3,a.hair);else{px(fx-1,fy-10,1,1,'#1a1a2a');px(fx+1,fy-10,1,1,'#1a1a2a');px(fx-2,fy-11,1,2,a.hair)}
        
      }
      let last=performance.now(),T=0;
      function frame(now){
        if(!cv.isConnected)return;
if(cv.hhOff){last=now;setTimeout(()=>requestAnimationFrame(frame),250);return}
        const dt=RM?0:Math.min(.05,(now-last)/1000);last=now;T+=dt;
        px(0,0,BW,BH,'#070a1c');
        for(let x=0;x<BW;x+=4)px(x,CY-6,2,12,'#0b0f2a');
        px(0,CY-6,BW,1,'#141a44');px(0,CY+5,BW,1,'#141a44');
        for(let x=((T*14)|0)%16;x<BW;x+=16)px(x,CY,3,1,'#2b3478');
        ROOMS.forEach((R,i)=>room(R,i,T));
        ag.forEach(a=>{
          a.t-=dt;if(a.bub>0)a.bub-=dt;
          if(a.st==='work'&&a.t<=0){let r2,k2,tries=0;do{r2=Math.random()<.55?(a.r+1)%6:Math.floor(Math.random()*6);k2=Math.random()<.5?0:1;tries++}while((occ.has(r2+':'+k2)||r2===a.r)&&tries<20);
            if(tries<20){occ.delete(a.r+':'+a.k);occ.add(r2+':'+k2);a.pts=route(a,r2,k2);a.seg=0;a.st='walk';a.to=r2;a.tk=k2}else a.t=1}
          if(a.st==='walk'){let sp=34*dt;while(sp>0&&a.seg<a.pts.length){const p=a.pts[a.seg],dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy);if(d<=sp){a.x=p.x;a.y=p.y;a.seg++;sp-=d}else{a.x+=dx/d*sp;a.y+=dy/d*sp;sp=0}}
            if(a.seg>=a.pts.length){a.st='work';a.r=a.to;a.k=a.tk;a.t=2.5+Math.random()*4;a.bub=1.6}}
        });
        [...ag].sort((p,q)=>p.y-q.y).forEach(a=>sprite(a,T));
        ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle='#070a1c';ctx.fillRect(0,0,cv.width,cv.height);
        const sc=Math.min(cv.width/BW,cv.height/BH),ox=(cv.width-BW*sc)/2,oy=(cv.height-BH*sc)/2;
        ctx.imageSmoothingEnabled=false;ctx.drawImage(buf,ox,oy,BW*sc,BH*sc);
        const fs=Math.max(8,Math.round(sc*4.2));ctx.font=`400 ${fs}px Silkscreen,"DM Mono",monospace`;ctx.textBaseline='middle';
        ROOMS.forEach(R=>{ctx.fillStyle='rgba(0,0,0,.35)';ctx.fillText(R.n,ox+(R.x+4)*sc+1,oy+(R.y+5)*sc+1);ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillText(R.n,ox+(R.x+4)*sc,oy+(R.y+5)*sc)});
        ag.forEach(a=>{if(a.bub<=0)return;const tw=ctx.measureText(a.n).width,bx=ox+a.x*sc-tw/2-fs*.5,by=oy+(a.y-20)*sc-fs;
          ctx.fillStyle='#f3efe6';ctx.fillRect(bx,by,tw+fs,fs*1.5);ctx.fillRect(ox+a.x*sc-sc,by+fs*1.5,sc*2,sc*2);ctx.fillStyle=a.c;ctx.fillRect(bx,by+fs*1.5-sc,tw+fs,sc);ctx.fillStyle='#0a0d24';ctx.fillText(a.n,bx+fs*.5,by+fs*.78)});
        if(!RM)requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }
    function roster(el){
      const rows=AG.map(a=>{const d=document.createElement('div');d.className='m';const c=document.createElement('canvas');c.width=6;c.height=13;const x=c.getContext('2d'),p=(X,Y,w,h,col)=>{x.fillStyle=col;x.fillRect(X,Y,w,h)};
        p(1,0,4,2,a[2]);p(1,1,4,4,'#f3d2b0');p(1,0,4,1,a[2]);p(1,1,1,2,a[2]);p(2,2,1,1,'#1a1a2a');p(4,2,1,1,'#1a1a2a');p(1,5,4,4,a[1]);p(0,5,1,3,a[1]);p(5,5,1,3,a[1]);p(1,9,1,3,'#2a2c44');p(4,9,1,3,'#2a2c44');
        const n=document.createElement('span');n.textContent=a[0];const s=document.createElement('span');s.className='s';d.append(c,n,s);el.appendChild(d);return s});
      const tick=()=>{if(!el.isConnected||!CREW)return;CREW.forEach((a,i)=>{const s=rows[AG.findIndex(q=>q[0]===a.n)];if(!s)return;const w=a.st==='walk';s.className='s'+(w?' w':'');s.innerHTML=w?'<b>walking</b> to '+ROOMS[a.to].n.toLowerCase():'<b>working</b> in '+ROOMS[a.r].n.toLowerCase()})};
      tick();setInterval(tick,RM?4000:500);
    }
    function pipe(el){const n=[3,2,1,2,1,1,4,21];
      const draw=k=>{el.innerHTML='<div class="t"><span>PIPELINE</span><i>SAMPLE</i></div>'+STAGES.map((s,i)=>'<div class="r'+(i===k?' up':'')+'"><span>'+s+'</span><span class="bar">'+'<s></s>'.repeat(Math.min(n[i],14))+'</span><b>'+n[i]+'</b></div>').join('')};draw(-1);
      if(!RM)setInterval(()=>{if(!el.isConnected)return;const i=Math.floor(Math.random()*7);if(n[i]>0){n[i]--;n[i+1]++;}if(Math.random()<.4)n[0]++;if(n[7]>40)n[7]=21;draw(i+1)},1400);}
    function feed(el,max){el.innerHTML='<div class="t"><span>STATION LOG</span><i>● LIVE</i></div>';let k=0;const add=()=>{const L=LINES[k++%LINES.length],t=new Date();const d=document.createElement('div');d.className='l';d.innerHTML='<i>'+t.toTimeString().slice(0,5)+' '+L[0]+'</i> '+L[1];el.appendChild(d);while(el.querySelectorAll('.l').length>max)el.removeChild(el.querySelector('.l'))};for(let i=0;i<max-2;i++)add();if(!RM)setInterval(()=>{if(el.isConnected)add()},1700)}
    document.querySelectorAll('.lk-card .lk-station').forEach((c,i)=>station(c,i===0));document.querySelectorAll('.lk-card .lk-roster').forEach(roster);document.querySelectorAll('.lk-card .lk-pipe').forEach(pipe);document.querySelectorAll('.lk-card .lk-feed').forEach(e=>feed(e,8));
    const m=document.createElement('div');m.id='lkModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-label','Larkfold Station demo');
    m.innerHTML='<div class="lk-box"><div class="lk-top"><h3>LARKFOLD STATION</h3><button class="lk-x" type="button" onclick="lkClose()">CLOSE ✕</button></div>'+
      '<div class="lk-stage"><canvas class="lk-station" aria-label="Animated pixel demo of the AI crew at work"></canvas><div class="lk-wm">DEMO · HULMEHEIGHTS</div></div>'+
      '<div class="lk-grid"><div><div class="lk-pipe"></div></div><div><div class="lk-feed"></div></div></div>'+
      '<p class="lk-copy">A crew of AI agents that runs an online print shop end to end: it researches what is selling, plans products, writes and fact-checks them, draws the artwork, lays out print-ready files, writes the listings and prepares them for sale, with a human approving every product before it goes live. Spend is capped daily and every step is logged.</p>'+
      '<p class="lk-copy" style="font-size:13px">This is a demonstration with sample activity. The live system and its data are private.</p>'+
      '<div class="lk-chips"><span>Multi-agent pipeline</span><span>Live trend research</span><span>Automated QA</span><span>Image generation</span><span>Print-ready files</span><span>Human approval</span><span>Cost controls</span></div></div>';
    document.body.appendChild(m);let built=false;
    window.lkOpen=()=>{m.classList.add('on');document.body.style.overflow='hidden';if(!built){built=true;station(m.querySelector('canvas'));pipe(m.querySelector('.lk-pipe'));feed(m.querySelector('.lk-feed'),10);}m.querySelector('.lk-x').focus();};
    window.lkClose=()=>{m.classList.remove('on');document.body.style.overflow='';};
    m.addEventListener('click',e=>{if(e.target===m)lkClose();});addEventListener('keydown',e=>{if(e.key==='Escape')lkClose();});
    ['contextmenu','dragstart','copy'].forEach(ev=>document.addEventListener(ev,e=>{if(e.target.closest&&e.target.closest('.lk-card,#lkModal'))e.preventDefault();}));
  })();
(function(){var SB='https://idytdivcsiezvigaihyo.supabase.co',PUB='sb_publishable_uiLkemalDmxqHgDptM_afA_eb9x9buB';
fetch(SB+'/rest/v1/oddhours_posts?select=slug,title,dek&order=pub_at.desc&limit=1',{headers:{apikey:PUB}}).then(function(r){return r.ok?r.json():[]}).then(function(rows){var p=rows&&rows[0];if(!p)return;
document.getElementById('ohTitle').textContent=p.title;document.getElementById('ohDek').textContent=p.dek||'';document.getElementById('ohCard').href='https://oddhours.hulmeheights.com/#'+encodeURIComponent(p.slug)}).catch(function(){});})();

{
const q=i=>document.getElementById(i),root=document.documentElement,tb=q('tb');
const name=()=>tb.setAttribute('aria-label',root.dataset.theme==='light'?'Switch to dark mode':'Switch to light mode');
name();
tb.onclick=()=>{const light=root.dataset.theme!=='light';if(light)root.dataset.theme='light';else delete root.dataset.theme;try{localStorage.setItem('hh_theme',light?'light':'dark')}catch(e){}name()};

q('tools').innerHTML=hhApps.map(a=>`<div class="chip">${a.svg}<span>${a.name}</span></div>`).join('').repeat(4);
q('trades').innerHTML=['PLUMBERS','ELECTRICIANS','SALONS','CAFES','BUILDERS','CLINICS','GARDENERS','BARBERS','DOG GROOMERS','PERSONAL TRAINERS','FLORISTS','ESTATE AGENTS'].map(t=>`<span>${t}</span>`).join('').repeat(4);

const n=new Date(),day=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(n.getFullYear(),0,0))/864e5),t=hhQuotes[day%hhQuotes.length];
q('day').textContent='Day '+day+', '+n.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});
q('quote').textContent='\u201c'+t.q+'\u201d';q('who').textContent=t.a;

const clock=()=>{q('clock').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Europe/London'})+' in Cheshire'};clock();setInterval(clock,1000);

for(let i=0;i<25;i++){const e=document.createElement('i'),s=1+Math.random()*2;e.style.cssText=`left:${Math.random()*100}%;width:${s}px;height:${s}px;animation-duration:${15+Math.random()*25}s;animation-delay:-${Math.random()*30}s`;q('embers').append(e)}
}

{
const q=i=>document.getElementById(i),pm=q('pm'),mb=q('mb'),own=q('own');
q('mx').onclick=()=>{mb.click();mb.focus()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&!pm.hidden)q('mx').click()});
new MutationObserver(()=>{document.body.style.overflow=pm.hidden?'':'hidden';if(!pm.hidden)q('mx').focus()}).observe(pm,{attributes:true,attributeFilter:['hidden']});
document.querySelectorAll('[data-own]').forEach(b=>b.onclick=()=>own.showModal());
q('ox').onclick=()=>own.close();
own.onclick=e=>{if(e.target===own)own.close()};
}

{
const q=i=>document.getElementById(i);
// half as many copies of the trades: a lighter layer for phones to move
const t=q('trades');while(t.children.length>24)t.lastChild.remove();
// diagrams only run while they are on screen
const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('off',!e.isIntersecting)));
document.querySelectorAll('.panel,.ai').forEach(e=>io.observe(e));
// business name goes into the diagram and the contact form
const boxes=[],sites=[];
document.querySelectorAll('#big div,#sm div').forEach(e=>{
 if(e.textContent==='your business'){const s=document.createElement('span');s.className='name';s.textContent=e.textContent;e.replaceChildren(s);boxes.push(s)}
 else if(e.textContent==='yourbusiness.co.uk')sites.push(e);
});
const msg=q('f-msg');let auto='';
q('biz').oninput=e=>{
 const n=e.target.value.trim(),slug=n.toLowerCase().replace(/&/g,'and').replace(/[^a-z0-9]/g,'');
 boxes.forEach(b=>b.textContent=n||'your business');
 sites.forEach(s=>s.textContent=(slug||'yourbusiness')+'.co.uk');
 if(msg.value===auto){auto=n?'My business is '+n+'. We ':'';msg.value=auto}
};
}

{
const q=i=>document.getElementById(i),still=matchMedia('(prefers-reduced-motion: reduce)');
const seen=(el,fn,m='150px')=>new IntersectionObserver(([e])=>fn(e.isIntersecting),{rootMargin:m}).observe(el);

// Moving strips: one set of items is measured, copied only as often as the screen needs, then slid by exactly one set in whole pixels.
// Each strip is a single transform the phone's graphics chip can run, and it rests when off screen.
function strip(el,count,speed,right){
 const set=[...el.children].slice(0,count);let anim,on=true;
 const go=()=>{if(!anim)return;on?anim.play():anim.pause()};
 const build=()=>{
  const at=anim?anim.effect.getComputedTiming().progress||0:0;
  anim?.cancel();anim=null;el.replaceChildren(...set);el.style.width='max-content';
  const w=Math.ceil(el.getBoundingClientRect().width);if(!w)return;
  set.at(-1).style.marginRight='';
  const real=el.getBoundingClientRect().width;set.at(-1).style.marginRight=(w-real)+'px';
  for(let i=0,n=Math.ceil(innerWidth/w);i<n;i++)set.forEach(c=>{const k=c.cloneNode(true);k.setAttribute('aria-hidden','true');el.append(k)});
  if(still.matches)return;
  const a={transform:'translate3d(0px,0,0)'},b={transform:`translate3d(${-w}px,0,0)`},duration=w/speed*1000;
  anim=el.animate(right?[b,a]:[a,b],{duration,iterations:Infinity,easing:'linear'});
  anim.currentTime=at*duration;go();
 };
 build();document.fonts?.ready.then(build);
 let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;build()}});
 still.addEventListener('change',build);
 seen(el.parentElement,v=>{on=v;go()});
}
strip(q('tools'),9,42,true);
strip(q('dr'),3,42,false);
strip(q('trades'),12,50,true);

// fewer embers on phones, and the Larkfold crew rests off screen
if(innerWidth<800){const e=q('embers');while(e.children.length>10)e.lastChild.remove()}
const cv=document.querySelector('.lk-card .lk-station');seen(cv,v=>cv.hhOff=!v);

// enquiry panel: runs only while on screen, and the chart grows once
const fl=q('flow');seen(fl,v=>{fl.classList.toggle('on',v);if(v)fl.classList.add('seen')},'-80px');

// WhatsApp: put the number here, digits only with the country code, e.g. 447... The button stays hidden while this is empty.
const NUMBER='';
const wa=q('wa');if(NUMBER){wa.href='https://wa.me/'+NUMBER;wa.hidden=false}
seen(q('contact'),v=>wa.classList.toggle('hide',v),'0px');
}

{
const q=i=>document.getElementById(i),T0=Date.now(),SB='https://idytdivcsiezvigaihyo.supabase.co',PUB='sb_publishable_uiLkemalDmxqHgDptM_afA_eb9x9buB';

// Prices: index.html holds the last known figures, this brings them up to date from the one price list (settings.pricing, through site_prices)
fetch(SB+'/rest/v1/rpc/site_prices',{headers:{apikey:PUB}}).then(r=>r.ok?r.json():{}).then(p=>document.querySelectorAll('[data-price]').forEach(e=>{
 const v=p[e.dataset.price];if(!(Number(v)>0))return;
 e.textContent=e.hasAttribute('data-k')?String(v/1000):Number(v).toLocaleString('en-GB');
})).catch(()=>{});

// Contact form and newsletter: both go to /api/contact
function form(id,out,type,done){
 const f=q(id),m=q(out),b=f.querySelector('button'),label=b.textContent;
 f.onsubmit=async e=>{
  e.preventDefault();if(b.disabled)return;
  const d=Object.fromEntries(new FormData(f));m.textContent='';b.disabled=true;b.textContent='Sending\u2026';
  let say='That didn\u2019t send. Please try again, or email hello@hulmeheights.com.';
  try{
   const r=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...d,type,t:Date.now()-T0})});
   if(r.ok){say=done;f.reset();f.dispatchEvent(new Event('sent'))}
   else if(r.status===429)say='That\u2019s a few messages in a row. Please try again in 10 minutes, or email hello@hulmeheights.com.';
   else if(r.status===400)say=(await r.json()).error||say;
  }catch(x){}
  m.textContent=say;b.disabled=false;b.textContent=label;
 };
}
form('cf','cm','contact','Thanks, that\u2019s sent. I\u2019ll come back to you within 24 hours.');
form('nf','nm','subscribe','You\u2019re on the list. Welcome aboard.');

// Owner shortcut: only shows on a device that has opened the Clients or Texts app. Visitors never see it.
let k='';try{k=localStorage.getItem('texts_key')||''}catch(e){}
if(k){const a=document.createElement('a');a.href='/clients/';a.textContent='MY CLIENTS';a.setAttribute('aria-label','Open your Clients app');q('pm').insertBefore(a,q('pm').querySelector('div'))}
}
})();
