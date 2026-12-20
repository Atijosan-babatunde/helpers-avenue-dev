import { howWeWorkFaqs } from "@/content/faqs";
import { Icon } from "@/components/Icon";
import { Reveal } from "@/components/client";
import { ContactSection, FaqSection, JourneySteps, PageHero, SplitImage } from "@/components/sections";
import { CheckItem, Note, SectionHeader } from "@/components/ui";
import { Rich } from "@/components/Rich";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "How We Work",
  description:
    "Your journey with Helpers Avenue: Connect, Understand, Personalise, Prepare and Flourish. Personalised from the first conversation, thoughtfully supported at every stage.",
  path: "/how-we-work/",
  image: img("our-approach"),
});

const guides = [
  ["user", "Person-Centred Support", "We see the individual before the support need. We listen, understand personal preferences and tailor our support to reflect what matters most to each person."],
  ["compass", "Choice and Control", "People should have a voice in decisions about their own lives. We encourage individuals to express their preferences, make informed choices and remain involved in decisions that affect them."],
  ["sprout", "Independence and Confidence", "We believe in supporting people to do as much as they can for themselves, at their own pace, building confidence and everyday skills."],
  ["shield", "Dignity and Respect", "Every individual deserves to feel valued, respected and understood. We protect personal dignity, respect privacy and treat everyone with compassion."],
  ["heart", "Meaningful Relationships", "Good support is built on trust. We value positive relationships, clear communication and consistency."],
  ["users", "Collaboration and Partnership", "We work together with families, advocates, healthcare professionals and others involved in an individual’s support, where appropriate."],
];

export default function HowWeWork() {
  return (
    <>
      <PageHero
        image="our-approach"
        alt="A young man choosing between activities on a picture board with his support worker"
        h1="How We Work"
        tagline="Your Journey with *Helpers Avenue.*"
        lead="Personalised from the first conversation. Thoughtfully supported at every stage."
        cta="Begin your enquiry"
        crumb="How we work"
      />

      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2">
          <p className="text-3xl font-extrabold leading-tight tracking-tight">
            Our client journey is clear and structured, and you do not need to have <em className="accent text-brand-600">every detail resolved</em> before making an initial enquiry.
          </p>
          <div className="prose-body grid gap-4">
            <p>We recognise that specialist support can involve complex decisions for individuals and their families. Our aim is to make the process clearer, more personal and more reassuring.</p>
            <p>Our approach begins by understanding the person’s circumstances and considering what would be required to provide appropriate, safe and personalised support.</p>
          </div>
        </div>
        <div className="container-x mt-20">
          <SectionHeader eyebrow="Our philosophy" title="Choice. Independence. *Quality of life.*" lead="These three principles are central to our identity." align="center" />
          <ul className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              ["compass", "Choice", "Every person should have a voice in decisions affecting their life."],
              ["sprout", "Independence", "Support should enable people to exercise choice, build confidence and develop or maintain skills wherever possible."],
              ["heart", "Quality of life", "Meaningful support is about more than meeting essential needs. It is about relationships, personal aspirations, community connections, wellbeing and enjoying everyday life."],
            ].map(([i, t, d], n) => (
              <Reveal as="li" key={t} delay={n * 90} className="card p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={i} className="size-6" />
                </span>
                <h3 className="mt-6 text-2xl font-bold">{t}</h3>
                <p className="mt-3 text-ink-600">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <JourneySteps id="journey" />

      <section className="py-20 md:py-28">
        <div className="container-x">
          <SectionHeader eyebrow="What guides our approach" title="Support that starts *with the individual.*" />
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {guides.map(([i, t, d], n) => (
              <Reveal as="li" key={t} delay={(n % 3) * 80} className="card p-7">
                <span className="grid size-12 place-items-center rounded-2xl bg-brand-600 text-white">
                  <Icon name={i} />
                </span>
                <h3 className="mt-5 text-xl font-bold">{t}</h3>
                <p className="mt-2 text-ink-600">{d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <SplitImage image="kitchen-tray" alt="A man bringing tea on a tray to a woman on her sofa, her wheelchair beside her" reverse>
        <h2 className="h-section">
          <Rich text="What we look at *before we propose support.*" />
        </h2>
        <p className="prose-body mt-4">Every situation is different, so before we propose any support, we look at:</p>
        <ul className="mt-6 grid gap-2">
          {[
            "The person’s specific support needs",
            "Their preferences, abilities and hopes",
            "Where the support would be delivered",
            "The staffing and skills it would need",
            "Any risks and safeguarding considerations",
            "Which professionals should be involved",
            "Whether the arrangement is practical and sustainable",
          ].map((t) => (
            <li key={t} className="flex items-center gap-3 rounded-xl bg-mint-50 px-4 py-3 font-semibold text-ink-800">
              <Icon name="check" className="size-4 shrink-0 text-brand-600" strokeWidth={3} />
              {t}
            </li>
          ))}
        </ul>
        <Note className="mt-6">Only after looking at all of these can we propose support that is safe and right for the person.</Note>
      </SplitImage>

      <SplitImage image="dad-laugh" alt="A young man with Down’s syndrome laughing with his father" tone="sand">
        <h2 className="h-section">
          Families <em className="accent text-brand-600">matter.</em>
        </h2>
        <p className="lead mt-4">We understand how important reassurance and communication can be for families and representatives.</p>
        <ul className="mt-6 grid gap-3 text-ink-700">
          {[
            "Where appropriate and with the individual’s consent, we aim to involve those who know the person best",
            "We aim to work alongside individuals and, where appropriate, their families and professional networks to promote positive outcomes",
            "Communication arrangements are agreed, so families know what to expect",
            "Support is reviewed as the person’s needs and wishes change",
          ].map((t) => (
            <CheckItem key={t}>{t}</CheckItem>
          ))}
        </ul>
      </SplitImage>

      <FaqSection faqs={howWeWorkFaqs} title="Questions about *getting started.*" />
      <ContactSection eyebrow="How we work" title="Let’s Start *a Conversation.*" lead="Tell us what you are looking for, and we can discuss your circumstances, the type of support required and whether Helpers Avenue may be suitable." />
      <JsonLd data={breadcrumbLd([{ name: "How we work", path: "/how-we-work/" }])} />
    </>
  );
}
