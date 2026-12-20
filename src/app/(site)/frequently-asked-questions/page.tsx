import { coreFaqLinks, coreFaqs } from "@/content/faqs";
import { faqIntro } from "@/content/home";
import { ContactSection, FaqSection, PageHero } from "@/components/sections";
import { breadcrumbLd, JsonLd, pageMeta } from "@/lib/seo";
import { img } from "@/lib/utils";

export const metadata = pageMeta({
  title: "Supported Living and Complex Care FAQs",
  description:
    "Clear answers about supported living, complex care, accommodation, funding, CQC registration and how to begin a referral with Helpers Avenue in Norfolk.",
  path: "/frequently-asked-questions/",
  image: img("contact-chat"),
});

export default function Faqs() {
  return (
    <>
      <PageHero
        image="contact-chat"
        focus="30% 30%"
        alt="A smiling man chatting with a Helpers Avenue team member across a table in a bright room"
        h1="Frequently Asked Questions"
        tagline={faqIntro.title}
        lead={faqIntro.lead}
        cta="Ask us a question"
        crumb="FAQs"
      />
      <FaqSection faqs={coreFaqs} eyebrow={faqIntro.eyebrow} title="All *questions.*" links={coreFaqLinks} more={false} />
      <ContactSection
        eyebrow="Still have a question?"
        title="Let’s Start *a Conversation.*"
        lead="If your question is not answered here, contact our team by telephone, email or through the enquiry form."
      />
      <JsonLd data={breadcrumbLd([{ name: "FAQs", path: "/frequently-asked-questions/" }])} />
    </>
  );
}
