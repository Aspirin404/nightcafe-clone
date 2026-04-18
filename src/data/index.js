// ── Artwork data ──────────────────────────────────────────────
const MODELS = ['Nano Banana 2','Flux 2 Dev','DALL·E 3','Ideogram 3','HiDream','GPT Image 1.5','SDXL']
const PROMPTS = [
  'A mystical fox spirit in a moonlit Japanese garden, ethereal glow, fantasy digital art',
  'Cyberpunk cityscape at night with neon reflections on rain-soaked streets',
  'Portrait of a woman with flowers in her hair, soft bokeh, golden hour lighting',
  'Ancient forest with glowing bioluminescent mushrooms and fairy lights',
  'Surreal dreamscape with floating islands and waterfalls, vivid colors',
  'Horror scene: a dark abandoned mansion in a stormy night, Gothic architecture',
  'Beautiful landscape with snow-capped mountains reflected in a crystal lake',
  'Colorful abstract art with geometric patterns, vibrant neon colors',
  'A cute cat wearing astronaut suit floating in space among stars',
  'Portrait of a man with dramatic chiaroscuro lighting, oil painting style',
  'Nature scene: cherry blossoms falling over a serene Japanese temple',
  'Fantasy warrior woman with glowing armor in an epic battle scene',
]
const TAGS_LIST = [
  'woman','open-prompt-gang','fantasy','portrait','beautiful',
  'landscape','daily-challenge','girl','surreal','horror',
  'flowers','cute','cat','female','colorful',
  'beauty','man','nature','open-prompt','forest',
]
const BADGES = [
  { text: '🥇Daily Winner',    cls: 'badge-winner' },
  { text: '🥈Daily Runner-up', cls: 'badge-runner'  },
  { text: '🥉Daily Bronze',    cls: 'badge-bronze'  },
  { text: '🤖Daily 5%',        cls: 'badge-ai'      },
  null, null, null, null,
]

export const HEIGHTS = [200,240,280,320,360,180,260,300]

export const generateArtworks = (count = 40) =>
  Array.from({ length: count }, (_, i) => ({
    id: i + 1,
    seed: `explore${i + 1}`,
    h: HEIGHTS[i % HEIGHTS.length],
    badge: BADGES[i % BADGES.length],
    likes: Math.floor(Math.random() * 300) + 10,
    comments: Math.floor(Math.random() * 30),
    model: MODELS[i % MODELS.length],
    prompt: PROMPTS[i % PROMPTS.length],
    tags: [TAGS_LIST[i % TAGS_LIST.length], TAGS_LIST[(i+3) % TAGS_LIST.length], TAGS_LIST[(i+7) % TAGS_LIST.length]],
    author: `creator${i + 1}`,
  }))

export const ARTWORKS = generateArtworks(40)

// ── Static data ───────────────────────────────────────────────
export const TAGS = TAGS_LIST

export const AI_MODELS = [
  { key:'nano-banana-2', type:'image', name:'Nano Banana 2',    desc:"AKA Gemini Flash 3.1 — Google's latest model with first-class start image support." },
  { key:'seedance',      type:'video', name:'Seedance 1.5 Pro', desc:'Next-gen AI video generation with native synchronized audio capabilities.' },
  { key:'gpt-image',     type:'image', name:'GPT Image 1.5',    desc:'Latest OpenAI model. Supports prompt-to-edit and multi-image fusion.' },
  { key:'veo',           type:'video', name:'Google Veo 3.1',   desc:'Lifelike motion with context-aware, synchronized audio and frame reference support.' },
  { key:'flux',          type:'image', name:'Flux 2 Dev',       desc:'High-quality image generation with exceptional detail and prompt adherence.' },
  { key:'ideogram',      type:'image', name:'Ideogram 3',       desc:'Excellent for typography, logos and text-in-image generation tasks.' },
  { key:'hidream',       type:'image', name:'HiDream',          desc:'Ultra high-resolution outputs with incredible photorealistic quality.' },
  { key:'dalle3',        type:'image', name:'DALL·E 3',         desc:"OpenAI's flagship image generation model known for accuracy and creativity." },
]

export const USE_CASES = [
  { icon:'🖼️', title:'Create Image',     desc:'Create stunning images from a text prompt.',                      mode:'image'     },
  { icon:'🎬', title:'Create Video',     desc:'Create videos from a prompt or an image with synchronized audio.', mode:'video'     },
  { icon:'🧙', title:'Create Character', desc:'Design consistent characters then place them in your creations.',  mode:'character' },
  { icon:'✏️', title:'Edit Image',       desc:'Use prompts to intelligently edit your existing images.',          mode:'edit'      },
]

export const FEATURES = [
  { icon:'👥', title:'Vibrant AI Art community',        desc:'Millions of people use NightCafe every month to create, share and discuss AI art.' },
  { icon:'🤝', title:'Create with friends',             desc:'Start or join a chat room with friends, collaborate on AI Art, or simply hang out.' },
  { icon:'🎯', title:'Official daily AI Art challenges',desc:'Put your creativity and prompting skills to the test. Thousands of people enter daily.' },
  { icon:'💸', title:'Free to use',                    desc:'Free credits drop every day, plus earn rewards for participating in the community.' },
  { icon:'🧠', title:'More AI models than anywhere',   desc:'Choose from Flux, DALL-E 3, Ideogram, Seedream, Nano Banana, SDXL, and many more.' },
  { icon:'📱', title:'Web and mobile AI generators',   desc:'Create high quality AI art from your laptop, tablet or mobile and sync across devices.' },
]

export const TESTIMONIALS = [
  { stars:'★★★★★', text:'"This is the most fun I\'ve had on the internet in a long long time. It\'s an absolute blast, I am blasting through credits and loving every new surprise."', author:'u/DocJawbone', source:'Reddit' },
  { stars:'★★★★★', text:'"Thank you for this, the experience I\'ve had today with NightCafe has given me a huge dopamine rush a lot like I received from the early days of the internet!"', author:'@Itsmetrenton', source:'Twitter / X' },
  { stars:'★★★★★', text:'"This is fascinating and incredible stuff. I have so much fun with generative art tools, and this is next level!"', author:'@makeanything', source:'Twitter / X' },
  { stars:'★★★★★', text:'"Cheers to you, this awesome platform, and this incredible community. A heck ton of good days ahead."', author:'@shootwhatsmyname', source:'NightCafe Community' },
]

export const FAQS_HOME = [
  { q:'🎨 How do I create AI Generated Art?', a:'On NightCafe, creating AI generated art is as simple as typing your prompt and clicking "Create". Start by trying a few prompts, then try using a few different models to get a feel for what you like. AI art is all about experimentation and creativity!' },
  { q:'❄️ What makes NightCafe unique?', a:'NightCafe is an AI art generator, but what makes it unique is the community. Join millions of other AI art enthusiasts and publish your creations, like and comment on other creations, hang out in AI art chat rooms and even participate in the official daily AI Art Challenge — all without leaving NightCafe.' },
  { q:'💸 Does it cost money to use NightCafe?', a:'No! Millions of people use NightCafe without ever paying a cent. Everyone gets free credits every day, and non-paying users have access to a wide range of models. Users who go "PRO" get more credits, and access to more powerful models, but many users find the free plan is plenty for them.' },
  { q:'🧠 What AI models are on NightCafe?', a:'NightCafe offers more models than any other AI art platform — including Flux, Stable Diffusion, DALL·E 3, Google Imagen, Gemini, Ideogram, HiDream, Seedream, plus video models like Runway, Kling, Seedance, and more. New models get added all the time!' },
  { q:'☄️ What is a streak?', a:'A streak is the number of consecutive days that a user has created art on NightCafe. Some NightCafe users have created something every day for over 3 years!' },
  { q:'💼 Can I use my AI creations for commercial purposes?', a:"Yes! Even on the free plan! As long as you own (or have permission to use) any original assets used to create the artwork, we transfer any Copyright assignment to you. You own the creations and can use them for commercial purposes." },
]

export const FAQS_PRICING = [
  { q:'What are Fast Credits?', a:'Fast Credits are the credits included with your PRO subscription each month. They can be used on any model at full speed — no waiting. Unused Fast Credits roll over month to month and do not expire.' },
  { q:'What are Relax Credits?', a:'Relax Credits are earned for free through daily activity — logging in, entering the daily challenge, earning badges, and your 5-day streak reward. They work just like Fast Credits but at lower priority — usually a wait of a few seconds to a minute.' },
  { q:'How do Unlimited Models work?', a:'Certain PRO plans include unlimited base generations on a curated set of AI models — no credits deducted per creation. Your first X credits-worth run in fast mode. After that, unlimited generations continue in relax mode.' },
  { q:'Can I cancel my subscription?', a:"Yes! You can cancel at any time and you'll still keep your PRO benefits for 1 month after the latest payment. You can also delay your next payment or pause your subscription — all from your Account Settings page." },
  { q:'Do fast credits expire?', a:'Fast credits do not expire. Any unused fast credits will roll over into the next month. Even if you cancel your PRO membership, your fast credits remain accessible on non-PRO models.' },
  { q:'Can I get more credits without paying?', a:"Yes! Every day you can claim the 5 credit streak reward. You can also get credits by earning badges. The daily challenge also awards bonus credits." },
  { q:'Can I use creations for commercial purposes?', a:'Yes! Even on the free plan. As long as you own the original assets, we transfer Copyright assignment to you. You own the creations and can use them commercially.' },
  { q:'Is there a one-off payment option?', a:'If you prefer no subscription, you can buy a credit pack. However, credit packs only give you PRO status for a limited time. Subscriptions can be paused, delayed or cancelled any time, so in most cases we suggest choosing a subscription.' },
]

export const PRICING_PLANS = [
  {
    id: 'hobby',
    tier: 'AI Hobbyist', name: 'Hobbyist', tagline: 'For casual creators and explorers',
    badge: null,
    prices: { monthly: '$12.50', quarterly: '$10.63', annual: '$7.49' },
    originals: { monthly: null, quarterly: '$12.50', annual: '$12.50' },
    billings: { monthly: '$12.50 USD /month', quarterly: '$31.88 billed every 3 months', annual: '$89.91 billed every 12 months' },
    credits: '200 Fast Credits /month',
    features: ['Access all AI Image models','Access basic AI Video models','Unlimited Z-Image Turbo & Flux 2 Klein','Earn 600+ relax credits /month','First creation each day is free','Community fine-tuned models','Animate your creations','No ads','Credits don\'t expire','PRO badge on your profile','Pause, delay or cancel any time'],
    cpp: '$0.037 /fast credit · Extra: $0.05/credit',
    btnClass: 'btn-outline',
    cardClass: '',
    badgeCls: '',
  },
  {
    id: 'enth',
    tier: 'AI Enthusiast', name: 'Enthusiast', tagline: 'For daily creators and enthusiasts',
    badge: '⭐ Popular',
    prices: { monthly: '$25.00', quarterly: '$21.25', annual: '$14.99' },
    originals: { monthly: null, quarterly: '$25.00', annual: '$25.00' },
    billings: { monthly: '$25.00 USD /month', quarterly: '$63.75 billed every 3 months', annual: '$179.91 billed every 12 months' },
    credits: '500 Fast Credits /month',
    features: ['Access all AI Image models','Access all AI Video models','Unlimited Fine-tuned Flux + HiDream + 5 more','Earn 600+ relax credits /month','First creation each day is free','Community fine-tuned models','Animate your creations','No ads','Credits don\'t expire','Advanced public & private search','PRO badge on your profile','Tip other creators','Pause, delay or cancel any time'],
    cpp: '$0.03 /fast credit · Extra: $0.04/credit',
    btnClass: 'btn-primary',
    cardClass: 'popular',
    badgeCls: 'popular-badge',
  },
  {
    id: 'creator',
    tier: 'AI Creator', name: 'Creator', tagline: 'For content creators and prolific artists',
    badge: '🏆 Best Value',
    prices: { monthly: '$40.00', quarterly: '$34.00', annual: '$23.99' },
    originals: { monthly: null, quarterly: '$40.00', annual: '$40.00' },
    billings: { monthly: '$40.00 USD /month', quarterly: '$102.00 billed every 3 months', annual: '$287.93 billed every 12 months' },
    credits: '850 Fast Credits /month',
    features: ['Access all AI Image models','Access all AI Video models','Unlimited Fine-tuned Flux + HiDream + 5 more','Earn 600+ relax credits /month','First creation each day is free','Community fine-tuned models','Animate your creations','No ads · Credits don\'t expire','Advanced public & private search','PRO badge · Tip other creators','Pause, delay or cancel any time'],
    cpp: '$0.028 /fast credit · Extra: $0.038/credit',
    btnClass: 'btn-purple',
    cardClass: 'best-value',
    badgeCls: 'value-badge',
  },
  {
    id: 'artist',
    tier: 'AI Artist', name: 'Artist', tagline: 'For serious content creators',
    badge: '⚡ Power User',
    prices: { monthly: '$62.50', quarterly: '$53.13', annual: '$37.49' },
    originals: { monthly: null, quarterly: '$62.50', annual: '$62.50' },
    billings: { monthly: '$62.50 USD /month', quarterly: '$159.38 billed every 3 months', annual: '$449.91 billed every 12 months' },
    credits: '1,400 Fast Credits /month',
    features: ['Access all AI Image models','Access all AI Video models','Unlimited Nano Banana + Seedream 4 + Flux 2 + 9 more','Earn 600+ relax credits /month','First creation each day is free','Community fine-tuned models','Animate your creations','No ads · Credits don\'t expire','Advanced public & private search','PRO badge · Tip other creators','Pause, delay or cancel any time'],
    cpp: '$0.027 /fast credit · Extra: $0.036/credit',
    btnClass: 'btn-outline',
    cardClass: '',
    badgeCls: 'power-badge',
  },
]

export const CREDIT_PACKS = [
  { amount:'💰 100 Credits',   bonus:'+ 3 days PRO status',   price:'$7.99',   cpp:'$0.08/credit' },
  { amount:'💰 200 Credits',   bonus:'+ 1 week PRO status',   price:'$9.99',   cpp:'$0.05/credit' },
  { amount:'💰 500 Credits',   bonus:'+ 2 weeks PRO status',  price:'$19.99',  cpp:'$0.04/credit', featured: true },
  { amount:'💰 1,000 Credits', bonus:'+ 1 month PRO status',  price:'$37.99',  cpp:'$0.038/credit' },
  { amount:'💰 2,500 Credits', bonus:'+ 2 months PRO status', price:'$79.99',  cpp:'$0.032/credit' },
  { amount:'💰 10,000 Credits',bonus:'+ 3 months PRO status', price:'$299.99', cpp:'$0.03/credit'  },
]

export const AI_TOOLS = [
  { icon:'🏳️', title:'Flag Generator',        desc:'Design your perfect flag. For nations, teams, or fictional worlds.' },
  { icon:'🧙', title:'Character Generator',    desc:'Create unique characters with our AI Character Generator.' },
  { icon:'🎨', title:'Banner Generator',       desc:'Design eye-catching banners with curved text and creative flair.' },
  { icon:'💉', title:'AI Tattoo Generator',    desc:'Unleash your creativity with unique tattoo designs powered by AI.' },
  { icon:'📸', title:'AI Headshot Generator',  desc:'Create professional headshots and portraits in seconds.' },
  { icon:'🖌️', title:'AI Portrait Generator',  desc:'Turn photos into stunning artistic portraits in dozens of styles.' },
  { icon:'🌅', title:'AI Landscape Generator', desc:'Create breathtaking fantasy and real-world landscapes.' },
  { icon:'🎭', title:'AI Avatar Generator',    desc:'Generate unique avatars for gaming, social media and profiles.' },
]

export const EXAMPLE_PROMPTS = [
  '🦊 A mystical fox spirit in a moonlit Japanese garden, ethereal glow, fantasy digital art',
  '🌆 Cyberpunk cityscape at night with neon reflections on rain-soaked streets',
  '🌸 Portrait of a woman with flowers in her hair, golden hour lighting, soft bokeh',
  '🍄 Ancient forest with glowing bioluminescent mushrooms and fairy lights',
]

export const IMAGE_MODELS = [
  { name:'Seedream 4.5',    modelId:'doubao/seedream-4.5',                      pro: false },
  { name:'Nano Banana 2',   modelId:'google/gemini-3.1-flash-image-preview',    pro: false },
  { name:'Nano Banana Pro',  modelId:'google/gemini-3-pro-image-preview',        pro: true  },
]

export const VIDEO_MODELS = [
  { name:'Seedance 1.0 Pro', modelId:'doubao/seedance-1.0-pro', pro: false },
  { name:'Sora2',            modelId:'openai/sora-2',           pro: true  },
  { name:'Veo 3.1',          modelId:'google/veo-3.1',          pro: true  },
]

export const STYLE_PRESETS = ['None','Photo','Anime','Oil Paint','Watercolor','Cyberpunk']

export const CREATE_MODES = [
  { id:'image',     label:'🖼️ Text to Image'   },
  { id:'video',     label:'🎬 Text to Video'   },
  { id:'character', label:'🧙 Create Character' },
  { id:'edit',      label:'✏️ Edit Image'       },
  { id:'img2img',   label:'🔄 Image to Image'  },
  { id:'upscale',   label:'⬆️ Upscale'         },
]

// Keep backward compat
export const CREATE_MODELS = IMAGE_MODELS
