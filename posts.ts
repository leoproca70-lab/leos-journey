import nutritionImg from '@/assets/posts/nutrition.jpg';
import scanxietyImg from '@/assets/posts/scanxiety.jpg';
import caregiversImg from '@/assets/posts/caregivers.jpg';

export type Category = 'All' | 'Mindset' | 'Nutrition' | 'Treatment' | 'Community' | 'Practical Tips';

export interface Post {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: Exclude<Category, 'All'>;
  image: string;
  content: string;
}

export const POSTS: Post[] = [
  {
    id: 1,
    title: "When the Doctor Gets the Diagnosis",
    excerpt: "Sitting on the other side of the desk changes everything. A reflection on the moment I became the patient.",
    date: "October 12, 2023",
    category: "Mindset",
    image: "https://cdn.wegic.ai/assets/onepage/agent/images/1778515470309_0.jpg?imageMogr2/format/webp",
    content: `For over three decades, I was the one who walked into the room with the results. I had delivered difficult news hundreds of times. I knew how to hold a steady voice, how to make eye contact, how to let silence do its work after the words were spoken.

Nothing prepared me for the moment I was on the other side of that desk.

When my oncologist said the words, I heard them the way you might hear a distant thunderclap — present, real, but somehow happening to someone else. My clinical brain immediately began parsing the terminology, staging, and treatment implications. But underneath all of that trained rationality, something entirely human was happening. Fear. The kind that sits in your chest and does not move.

I share this because I think it is important for patients to know: even a physician with decades of experience felt exactly what you may be feeling right now. The knowledge does not inoculate you against the fear. If anything, knowing too much can make the fear more precise.

What I have learned since that day is that the goal is not to eliminate the fear. It is to learn to carry it with you while still moving forward. It is to find, on the hardest days, one small thing that feels manageable. One question to ask at your next appointment. One meal to prepare. One person to call.

You are not broken for being afraid. You are human. And that is precisely where healing begins.`,
  },
  {
    id: 2,
    title: "Eating for Energy: Navigating Treatment-Related Fatigue",
    excerpt: "Practical, gentle approaches to nourishing your body when nothing sounds appealing and fatigue runs high.",
    date: "November 5, 2023",
    category: "Nutrition",
    image: nutritionImg,
    content: `One of the most underestimated side effects of cancer treatment is the way it dismantles your relationship with food. Taste changes. Smells that were once comforting become nauseating. The act of preparing a meal — something most of us do on autopilot — becomes an exhausting task.

As both a physician and a patient, I want to offer a few principles that have guided me through treatment.

**Eat small, eat often.** Large meals can feel like an impossible mountain. Instead, aim for five or six small, nutrient-dense snacks throughout the day. A handful of almonds, a small bowl of oatmeal, a smoothie with protein powder — anything that delivers energy without overwhelming your system.

**Prioritize protein.** Your body is working extraordinarily hard to repair itself. Protein is the building block of that repair. Eggs, Greek yogurt, legumes, and fish are gentle, accessible sources.

**Cold foods are your friend.** Many patients find that chemotherapy heightens sensitivity to food aromas. Cold or room-temperature foods produce less smell and are often better tolerated. Think cold pasta salads, chilled fruit, or overnight oats.

**Hydration is non-negotiable.** Fatigue is almost always made worse by dehydration. Sip water, herbal teas, and diluted juices consistently throughout the day, even when you do not feel thirsty.

Above all, be kind to yourself. There will be days when the best you can manage is a few crackers and some broth. That is enough. Tomorrow is another opportunity.`,
  },
  {
    id: 3,
    title: "Decoding the Scan Anxiety (Scanxiety)",
    excerpt: "Why the waiting room feels heavier now, and how I manage the days leading up to follow-up imaging.",
    date: "December 18, 2023",
    category: "Mindset",
    image: scanxietyImg,
    content: `The oncology community has given a name to something every cancer patient knows intimately: scanxiety. It is the particular dread that descends in the days — sometimes weeks — before a follow-up scan. The hypervigilance. The way you notice every ache in your body and immediately assign it a catastrophic meaning.

I have experienced it. As a physician, I know intellectually that most of those aches are entirely unrelated to my cancer. As a patient, that knowledge is sometimes powerless against the anxiety.

Here is what I have found genuinely helpful.

**Name it.** Acknowledge the anxiety rather than fighting it. Saying to yourself, "This is scanxiety. This is normal. This is what almost every cancer patient experiences before imaging," can take away some of its power.

**Create a window.** Give yourself a specific, limited time each day to sit with the worry — perhaps thirty minutes in the morning. Outside of that window, when anxious thoughts arise, gently remind yourself that you have already given them their time today.

**Stay in the body.** Anxiety lives in the future. Grounding practices — slow breathing, a short walk, the warmth of a cup of tea in your hands — return you to the present moment, which is almost always safe.

**Plan something for results day.** Having a small, comforting plan for the day you receive results (a favourite meal, a trusted person to call) gives you something concrete to look toward.

The scan will reveal what it reveals. In the meantime, the present moment is where you actually live.`,
  },
  {
    id: 4,
    title: "Navigating Cancer Treatment: What to Expect",
    excerpt: "A general guide to understanding your treatment journey — from your first oncology appointment to the questions that will help you feel prepared and in control.",
    date: "January 22, 2024",
    category: "Treatment",
    image: "https://cdn.wegic.ai/assets/onepage/agent/images/1778548089952_0.jpg?imageMogr2/format/webp",
    content: `Receiving a cancer diagnosis is one thing. Beginning treatment is another. For many patients, the weeks between diagnosis and the first treatment session are filled with a flood of information, unfamiliar terminology, and a quiet, persistent fear of the unknown. Having walked this path myself — first as the physician explaining it, and now as the patient living it — I want to offer you a honest, human map of what lies ahead.

**Your treatment team is your most important resource.**

Before anything else, understand who is on your team. Your oncologist leads the plan, but you will also work closely with nurses, a pharmacist, possibly a radiation oncologist, a social worker, and a patient navigator. Do not hesitate to ask each of them questions. There are no foolish questions in an oncology clinic. The only mistake is leaving the room without understanding what happens next.

**What to expect at your first oncology appointment.**

This visit will likely be longer than you expect. Your oncologist will review your pathology, discuss your diagnosis in detail, and outline a proposed treatment plan. Bring someone with you — a second set of ears is invaluable when a great deal of information is delivered quickly. Bring a notepad, or ask permission to record the conversation on your phone.

**Questions worth asking your oncologist.**

A few that I consider essential: What is the goal of this treatment — curative or to manage the disease? What are the most common side effects, and how will we manage them? How will we know if the treatment is working? Are there clinical trials I should consider? What happens if I miss a treatment session?

**Preparing your body and your home.**

In the days before treatment begins, rest as much as you can. Stock your home with easy-to-digest foods, comfortable clothing, and any medications your team has prescribed for side effects. Arrange transportation — driving yourself home after certain treatments is not safe or advisable.

**Side effects are manageable, but they are real.**

Modern oncology has made extraordinary advances in managing treatment side effects. Fatigue, nausea, and changes in appetite are common, but your team has tools to help with all of them. The most important thing is to communicate openly — do not wait until a side effect is unbearable before mentioning it. Early intervention almost always works better.

**You are allowed to ask for a second opinion.**

This is something I tell every patient and that I practiced myself. A second opinion is not a sign of distrust toward your oncologist. It is a responsible, widely accepted part of navigating a serious diagnosis. Most oncologists will not only support this — they will welcome it.

Treatment is a marathon, not a sprint. There will be hard days. But there will also be days when you feel stronger than you imagined possible. Prepare, ask questions, and let your team carry some of the weight with you.`,
  },
  {
    id: 5,
    title: "How Caregivers Can Support Without Smothering",
    excerpt: "A guide for family members on offering help that actually feels helpful, respecting the patient's autonomy.",
    date: "February 14, 2024",
    category: "Community",
    image: caregiversImg,
    content: `To every person reading this who is not the patient — the spouse, the parent, the sibling, the friend who has rearranged their life to show up — this article is for you. First: thank you. Your presence matters more than you know.

But I want to speak honestly about something that is rarely discussed: the fine, difficult line between supportive and smothering. I have been on both sides of it, and I can tell you that navigating it with love and intention makes an enormous difference.

**Ask, rather than assume.** The most powerful question you can ask a person with cancer is: "What would actually be helpful today?" Not what you think they need — what they tell you they need. Sometimes it is a home-cooked meal. Sometimes it is a Netflix companion who won't mention the cancer once. Sometimes it is to be left completely alone.

**Protect their autonomy.** Cancer takes away a terrifying amount of control from a person. Every decision you can leave in their hands — what to eat, when to rest, which appointment to attend alone — is a gift of dignity.

**Watch for the "toxic positivity" trap.** Phrases like "you have to stay positive" or "everything happens for a reason" are almost always heard as an invalidation of the patient's very real and justified grief. It is far more supportive to say: "I'm here. What you're feeling makes complete sense."

**Care for yourself, too.** Caregiver burnout is real and well-documented. You cannot sustain your presence if you are running on empty. Rest, seek your own support, and give yourself permission to not be strong every moment.

You are not failing your loved one by having limits. You are modeling something important: that it is okay to be human.`,
  },
  {
    id: 6,
    title: "Organizing the Medical Binder",
    excerpt: "The one practical tip I give every newly diagnosed patient to regain a sense of control over their care.",
    date: "March 3, 2024",
    category: "Practical Tips",
    image: "https://cdn.wegic.ai/assets/onepage/agent/images/1778515470509_0.jpg?imageMogr2/format/webp",
    content: `In the days after a cancer diagnosis, the paperwork begins. Lab reports, imaging results, pathology findings, insurance explanations of benefits, referral letters, appointment summaries. It arrives from multiple directions — by mail, through patient portals, handed to you in waiting rooms — and it accumulates faster than most people can process.

The single most practical piece of advice I give to every newly diagnosed patient is this: start a medical binder on day one.

**What you need.** A three-ring binder, a set of tabbed dividers, and a small hole punch. That is it.

**How to organize it.** I recommend the following sections:

- **Diagnosis Summary** — your pathology report, staging documentation, and any genetic testing results.
- **Treatment Plan** — your chemotherapy protocol, radiation schedule, or surgical plan.
- **Labs & Imaging** — chronological copies of every blood test and scan, with the most recent at the front.
- **Medications** — a running list of every drug you are taking, including dosages and the prescribing physician.
- **Insurance & Financial** — explanations of benefits, prior authorization letters, and any financial assistance paperwork.
- **Questions for My Doctor** — a running list you add to between appointments.

**Why this matters.** Beyond the obvious organizational benefit, the binder serves a psychological function. It transforms an overwhelming, chaotic situation into something you can hold in your hands and manage. When a new specialist asks for your history, you have it. When you cannot remember what your oncologist said three weeks ago, you can look it up.

Control, in the context of cancer, is largely an illusion. But the feeling of being an organized, informed participant in your own care is not. It matters. Start the binder today.`,
  },
];
