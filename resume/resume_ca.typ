#import "@preview/basic-resume:0.2.9": *

// ---------- Personal details ----------
#let name = "Feby Putri Dwi Yulianti"
#let location = "Bekasi Regency, West Java, Indonesia"
// Shorter place name for the header only, so the contact line stays readable for an applicant tracking system.
#let header-location = "Bekasi, Indonesia"
#let email = "febyputridy@gmail.com"
// The phone number is NEVER written in this file, because the repository is public. It is passed at build time (npm run resume:private).
#let phone = sys.inputs.at("phone", default: "")
#let linkedin = "linkedin.com/in/febyputridy"
#let website = "febyputridy.github.io"

// Build inputs: --input role=<social|pr|admin|designer> --input public=true
#let public = sys.inputs.at("public", default: "false") == "true"

#show: resume.with(
  author: name,
  location: header-location,
  email: email,
  phone: if public { "" } else { phone },
  linkedin: linkedin,
  personal-site: website,
  accent-color: "#26428b",
  paper: "us-letter",
)

// No hyphenation: a word split at a line end can reach an applicant tracking system as two fragments.
#set text(hyphenate: false)

// ---------- Per-application settings ----------
// Pick one per application: "social" (recommended), "pr", "admin" or "designer"
#let role = sys.inputs.at("role", default: "social")

#let summaries = (
  pr: "Communication Management graduate (cum laude) with public relations and marketing communication experience. Ran public, media and government relations for the \#KenaliDiri campaign, wrote press releases and organised webinars that reached 199 and 160 attendees. Grew Instagram followers by 89% and Twitter followers by 52%. Open to remote work.",
  social: "Social Media Specialist with experience in social media, content and events across F&B, retail and education technology. Grew Instagram followers by 89% and Twitter followers by 52%, and raised Instagram profile visits by 85% with Instagram Ads. Plans content calendars, writes copy, designs in Canva and produces Reels and TikTok videos from planning to evaluation. Open to Social Media Manager and remote roles.",
  admin: "Administrative and customer relations professional with supervisory experience in retail, plus digital marketing and public relations work. Scheduled content calendars, prepared event budgets and management reports, coordinated with suppliers and internal teams, and answered customer inquiries. Service friendliness score of 3.22 out of 4. Works with Microsoft Office and Google Workspace. Open to remote work.",
  designer: "Content Designer and Video Editor who creates promotional visuals in Canva and short videos for Instagram Reels and TikTok, covering planning, copywriting, directing and editing. Produced e-money card designs, event leaflets and organic Instagram content. One TikTok video reached 39,000 plays. Open to remote work.",
)

== Professional Summary
#summaries.at(role)

#if not public [
Based in Indonesia. Open to relocation to Canada (employer sponsorship required) and to remote roles.
]

== Work Experience
#work(
  title: "Digital Marketing",
  company: "PT TTS Mitra Abadi",
  location: "Indonesia",
  dates: dates-helper(start-date: "Aug 2023", end-date: "Apr 2025"),
)
- *Social media strategy:* monitored trends, tools and best practices to develop and carry out the company's social media strategy
- *Content:* created and managed feed posts, Reels, articles, podcasts and YouTube videos to build brand awareness and audience engagement
- *Planning:* planned and scheduled daily and event content calendars for each platform to keep brand messaging consistent
- *Writing and design:* wrote website blog articles and designed leaflets and posters in Canva for marketing campaigns
- *Customer service:* answered customer inquiries received by direct message
- *Events:* supported the execution of offline marketing campaigns, with a focus on events

#work(
  title: "Supervisor Customer Relations",
  company: "Yogya Group, Depok Branch",
  location: "Depok, Indonesia",
  dates: dates-helper(start-date: "Dec 2022", end-date: "Jun 2023"),
)
- *Supervision:* supervised and evaluated team members against work targets
- *Customer care:* handled escalated customer issues; service friendliness score of 3.22 out of 4 on the Consumer Satisfaction Index (Mar to Apr 2023)
- *Events:* planned, ran and evaluated community events, reaching 100% of the participant target for a morning exercise event and, with suppliers, for a factory visit
- *Content and ads:* produced Instagram Reels and TikTok videos; optimized Instagram Ads for an 85% increase in profile visits
- *Audio:* wrote scripts and recorded in-store audio advertisements

#work(
  title: "Marketing Public Relations Intern",
  company: "PT Pilihanmu Indonesia Jaya",
  location: "Remote",
  dates: dates-helper(start-date: "Aug 2021", end-date: "Feb 2022"),
)
- *Growth:* increased Instagram followers by 89% and Twitter followers by 52% with the \#KenaliDiri campaign
- *Public relations:* wrote and distributed press releases and ran media and government relations
- *Events and reporting:* planned, ran and evaluated online events, prepared event budgets and reported to management

== Portfolio Highlights

- *Short video content:* 7 Reels and TikTok videos with more than 69,000 plays in total; the best reached 39,000 plays and 469 saves
- *Webinar for teachers:* 199 attendees (target 50) and 116 leads (target 100)
- *Webinar for students:* 160 attendees (target 100), 324 new followers (target 200) and 242 leads (target 300)

== Education

#edu(
  institution: "Institut STIAMI",
  location: "Indonesia",
  dates: dates-helper(start-date: "Jul 2018", end-date: "Aug 2022"),
  degree: "Bachelor of Communication Science, Communication Management, GPA 3.87 / 4.00 (cum laude)"
)

== Skills

- *Social Media and Marketing:* Social Media Management, Content Planning, Instagram Ads, Market Research, Keyword Research, Google Trends, Campaign Planning, Event Planning, SEO
- *Public Relations and Communication:* Public Relations, Marketing Communication, Media Relations, Press Release, Government Relations
- *Writing and Voice:* Copywriting, Creative Writing, Content Writing, Script Writing, Voice Acting, Public Speaking, WordPress
- *Design and Video:* Canva, Content Creation, Video Editing, Directing, Instagram Reels, TikTok
- *Administration and Service:* Microsoft Office, Google Workspace, Customer Service, Complaint Handling, Budgeting, Reporting, Team Supervision
- *Languages:* Indonesian (native)
- *Current interests:* child development and media, social media promotion

== Organisation

- *Vice Chair, Jembatan Mimpi, Bogor (Jan 2019 to Jan 2022):* ran work programs with the General Chair, led several programs and liaised with the Youth and Sports office of Bogor Regency

== Certifications

- Kickstart Digital Marketing, Rakamin Academy (Sep 2022)
- Fundamentals of Digital Marketing, Google Digital Garage (Aug 2022)
- Introduction to SEO, RevoU (Jul 2021)
- Mini Course Digital Marketing, RevoU (Jun 2021)
