import { Drawer, DrawerOverlay, DrawerContent } from "@chakra-ui/react";
import { FiX } from "react-icons/fi";
import { btn } from "./ui/kit";

interface ServiceInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const sections: { title: string; body: string[] }[] = [
  {
    title: "1. Acceptance of Terms",
    body: [
      "By using our web app, you agree to these Terms. If you do not agree, you may not use our services. We may modify these Terms at any time, and such modifications will be effective immediately upon posting.",
    ],
  },
  {
    title: "2. Services Provided",
    body: [
      "PharmaInc provides online pharmacy services, including but not limited to:",
      "AI-driven health recommendations using the Infermedica API based on user-reported symptoms.",
      "Online consultations with healthcare professionals. Access to pharmaceutical products and services. 24/7 virtual assistance for health-related inquiries.",
    ],
  },
  {
    title: "3. Use of Infermedica API",
    body: [
      "Our web app utilizes the Infermedica API to offer AI-driven health recommendations. By using our services, you acknowledge and agree that:",
      "The recommendations provided by the AI are based on the information you input and are intended to offer general health advice, not a diagnosis. The AI-generated recommendations should not replace professional medical advice, diagnosis, or treatment. You should always seek the advice of a qualified healthcare professional with any questions you may have regarding a medical condition. We do not guarantee the accuracy, completeness, or usefulness of the AI-driven recommendations.",
    ],
  },
  {
    title: "4. User Responsibilities",
    body: [
      "As a user of our web app, you agree to:",
      "Provide accurate and complete information when using our services. Use the app for lawful purposes and not engage in any activity that would harm us or others. Acknowledge that the services provided are subject to the limitations and disclaimers outlined in these Terms.",
    ],
  },
  {
    title: "5. Privacy Policy",
    body: ["Your privacy is important to us. Please review our Privacy Policy to understand how we collect, use, and protect your information."],
  },
  {
    title: "6. Intellectual Property",
    body: [
      "All content and materials available on our web app, including but not limited to text, graphics, logos, and software, are the property of PharmaInc or its licensors and are protected by intellectual property laws.",
    ],
  },
  {
    title: "7. Limitation of Liability",
    body: [
      "To the maximum extent permitted by law:",
      "PharmaInc shall not be liable for any indirect, incidental, special, or consequential damages resulting from the use or inability to use our services. We do not assume any liability for the actions or inactions of healthcare professionals or the accuracy of the AI-driven recommendations. Our total liability for any claim arising out of or relating to our services shall not exceed the amount paid by you for the service in question.",
    ],
  },
  {
    title: "8. Dispute Resolution",
    body: [
      "Any disputes arising from or relating to these Terms or your use of our services will be resolved through binding arbitration in accordance with the rules of Medicine.",
    ],
  },
  {
    title: "9. Governing Law",
    body: ["These Terms shall be governed by and construed in accordance with the laws of Ghana, without regard to its conflict of law principles."],
  },
  {
    title: "10. Termination",
    body: ["We reserve the right to terminate your access to our web app for any reason, including but not limited to a breach of these Terms."],
  },
  {
    title: "11. Contact Us",
    body: ["If you have any questions about these Terms, please contact us at 0509246726."],
  },
];

const TermsOfService = ({ isOpen, onClose }: ServiceInModalProps) => {
  return (
    <Drawer isOpen={isOpen} onClose={onClose} size="lg">
      <DrawerOverlay bg="rgba(5,35,26,0.45)" />
      <DrawerContent>
        <div className="flex h-full flex-col bg-white">
          <div className="flex items-start justify-between gap-4 bg-mint px-6 pb-6 pt-[calc(1.5rem+env(safe-area-inset-top))] sm:px-8">
            <div>
              <h2 className="font-display text-3xl font-bold text-brand-950">Terms of Service</h2>
              <p className="mt-1 text-[14px] text-ink-soft">Last updated: 24 August 2024</p>
            </div>
            <button
              onClick={onClose}
              aria-label="Close terms"
              className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-xl text-brand-900 hover:bg-white"
            >
              <FiX aria-hidden />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
            <p className="text-[16px] leading-relaxed text-ink-soft">
              Welcome to PharmaInc. By accessing or using our web app, you agree to comply with and be bound by the
              following Terms of Service. Please read them carefully.
            </p>
            {sections.map((s) => (
              <section key={s.title} className="mt-7">
                <h3 className="font-display text-xl font-bold text-brand-950">{s.title}</h3>
                {s.body.map((para) => (
                  <p key={para} className="mt-2 text-[16px] leading-relaxed text-ink-soft">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
          <div className="border-t border-brand-100 px-6 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-8">
            <button onClick={onClose} className={`${btn.primary} w-full`}>
              Done
            </button>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
};

export default TermsOfService;
