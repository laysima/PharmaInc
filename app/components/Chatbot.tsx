import React, { useEffect, useRef, useState } from 'react';
import { Drawer, DrawerOverlay, DrawerContent, useDisclosure, useToast } from '@chakra-ui/react';
import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { IoIosFemale, IoIosMale } from 'react-icons/io';
import {
  FiX,
  FiArrowLeft,
  FiArrowRight,
  FiCheck,
  FiAlertTriangle,
  FiSend,
  FiPhoneCall,
  FiRotateCcw,
} from 'react-icons/fi';
import NextLink from 'next/link';
import TermsOfService from './TermsOfService';
import { ParseInitialRequest, GetDiagnosis } from '../lib/api-client';
import { btn, field } from './ui/kit';
import LogoMark from './ui/LogoMark';

interface Evidence {
  id: string;
  choice_id: string;
}

interface Question {
  type: string;
  text: string;
  items: Array<{
    id: string;
    name: string;
    choices: Array<{
      id: string;
      label: string;
    }>;
  }>;
}

interface ChatbotProps {
  autoOpen?: boolean;
  showLaunchers?: boolean;
}

const stepTitles = ['Welcome', 'Before we start', 'About you', 'About you', 'Your symptoms', 'A few questions', 'Your result'];
const symptomIdeas = ['Headache', 'Fever', 'Cough', 'Sore throat', 'Stomach ache', 'Tiredness'];

function BotBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-end gap-2">
      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white ring-1 ring-brand-100">
        <LogoMark className="h-4 w-4" />
      </span>
      <div className="max-w-[85%] rounded-2xl rounded-bl-md bg-mint px-4 py-3 text-[15px] leading-relaxed text-brand-950">
        {children}
      </div>
    </div>
  );
}

function UserBubble({ children }: { children: React.ReactNode }) {
  return (
    <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-3 text-[15px] leading-relaxed text-white">
      {children}
    </div>
  );
}

function Typing() {
  return (
    <BotBubble>
      <span className="flex gap-1.5 py-1" aria-label="Assistant is thinking">
        <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 [animation-delay:150ms]" />
        <span className="h-2 w-2 animate-pulse rounded-full bg-brand-400 [animation-delay:300ms]" />
      </span>
    </BotBubble>
  );
}

const Chatbot = ({ autoOpen = false, showLaunchers = true }: ChatbotProps) => {
  const [age, setAge] = useState('');
  const [sex, setSex] = useState('');
  const [symptoms, setSymptoms] = useState('');
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [question, setQuestion] = useState<Question | null>(null);
  const [loading, setLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<string[]>([]);
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [step, setStep] = useState(0);
  const [termsAccepted, setTermsAccepted] = useState({
    termsOfService: false,
    privacyPolicy: false,
  });

  const { isOpen, onOpen, onClose } = useDisclosure();
  const { isOpen: isModalOpen, onOpen: openModal, onClose: closeModal } = useDisclosure();
  const btnRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const toast = useToast();

  useEffect(() => {
    if (autoOpen) onOpen();
  }, [autoOpen, onOpen]);

  // Keep the newest message in view during the interview.
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: 'smooth' });
  }, [chatHistory, loading, step]);

  function validateAge(age: string) {
    const ageInt = parseInt(age);
    return !isNaN(ageInt) && ageInt >= 18 && ageInt <= 120;
  }

  const startDiagnosis = async () => {
    setLoading(true);
    try {
      const response = await ParseInitialRequest({ age, sex, text: symptoms });

      const initialEvidence = response.mentions.map((mention: any) => ({
        id: mention.id,
        choice_id: 'present',
        source: 'initial',
      }));

      setEvidence(initialEvidence);
      await getDiagnosis(initialEvidence);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to start diagnosis',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
    setLoading(false);
  };

  const getDiagnosis = async (currentEvidence: Evidence[]) => {
    setLoading(true);
    try {
      const response = await GetDiagnosis({ age, sex, text: symptoms, evidence: currentEvidence });

      if (response.should_stop || (response.conditions && response.conditions[0].probability > 0.8)) {
        const topCondition = response.conditions[0];
        const diagnosisMessage = `Based on the information provided, the most likely condition is ${topCondition.name} (${(topCondition.probability * 100).toFixed(2)}% probability).`;
        setDiagnosis(diagnosisMessage);
        setChatHistory([...chatHistory, `Bot: ${diagnosisMessage}\n\nDisclaimer: This is not a substitute for professional medical advice. Please consult with a healthcare provider for an accurate diagnosis and appropriate treatment.`]);
        setQuestion(null);
        setStep(6); // Move to the final step
      } else if (response.question) {
        setQuestion(response.question);
        setChatHistory([...chatHistory, `Bot: ${response.question.text}`]);
        setStep(5); // Move to the interview step
      }
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to get diagnosis',
        status: 'error',
        duration: 3000,
        isClosable: true,
      });
    }
    setLoading(false);
  };

  const handleAnswer = async (itemId: string, choiceId: string) => {
    setLoading(true);
    const newEvidence = [...evidence, { id: itemId, choice_id: choiceId }];
    setEvidence(newEvidence);
    const question = chatHistory[chatHistory.length - 1].replace('Bot: ', '');
    setChatHistory([...chatHistory, `You: ${question} - ${choiceId === 'present' ? 'Yes' : choiceId === 'absent' ? 'No' : "Don't know"}`]);
    await getDiagnosis(newEvidence);
    setLoading(false);
  };

  const restart = () => {
    setAge('');
    setSex('');
    setSymptoms('');
    setEvidence([]);
    setQuestion(null);
    setChatHistory([]);
    setDiagnosis(null);
    setStep(0);
  };

  const termsOk = termsAccepted.termsOfService && termsAccepted.privacyPolicy;
  const ageOk = validateAge(age);

  // Each step must be complete before moving on.
  const canContinue = [true, termsOk, Boolean(sex), ageOk, symptoms.trim() !== '', false, false][step];

  const handleNext = () => {
    if (!canContinue) return;
    if (step === 4 && symptoms.trim() !== '') {
      startDiagnosis();
    }
    setStep((prevStep) => Math.min(prevStep + 1, 6));
  };

  const handleBack = () => {
    setStep((prevStep) => Math.max(prevStep - 1, 0));
  };

  const checkbox = (checked: boolean, onChange: (v: boolean) => void, label: React.ReactNode) => (
    <label className={`flex cursor-pointer items-start gap-3 rounded-2xl p-4 ring-1 transition-colors ${checked ? 'bg-mint ring-brand-300' : 'bg-white ring-brand-100'}`}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span
        aria-hidden
        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-brand-500 ${
          checked ? 'border-brand-600 bg-brand-600 text-white' : 'border-brand-200 bg-white'
        }`}
      >
        {checked && <FiCheck strokeWidth={3} />}
      </span>
      <span className="text-[15px] leading-relaxed text-brand-950">{label}</span>
    </label>
  );

  const pages: React.ReactNode[] = [
    // 0 — Welcome
    <div key="welcome">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-900 p-6 text-white">
        <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-lime/30" />
        <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-lime text-2xl text-brand-950">
          <HiOutlineChatBubbleLeftRight aria-hidden />
        </span>
        <h3 className="relative mt-5 font-display text-3xl font-bold leading-tight">Check your symptoms</h3>
        <p className="relative mt-2 text-white/80">
          Take a short symptom assessment. The information you give is safe and won&apos;t be shared.
        </p>
      </div>
      <p className="mt-6 text-[14px] font-semibold uppercase tracking-wider text-ink-soft">About this tool</p>
      <ul className="mt-3 space-y-2.5">
        {['Created and validated by doctors', 'Clinically validated with patient cases', 'Class I medical device in the EU'].map((t) => (
          <li key={t} className="flex items-center gap-3 text-[15px] text-brand-950">
            <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-600 text-[12px] text-white">
              <FiCheck aria-hidden strokeWidth={3} />
            </span>
            {t}
          </li>
        ))}
      </ul>
      <div className="mt-6 flex gap-3 rounded-2xl bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-900 ring-1 ring-amber-200">
        <FiAlertTriangle aria-hidden className="mt-0.5 shrink-0 text-lg text-amber-600" />
        <p>
          For information only — it does not replace professional medical advice. Always consult a qualified healthcare
          provider for medical decisions.
        </p>
      </div>
    </div>,

    // 1 — Terms
    <div key="terms">
      <h3 className="font-display text-2xl font-bold text-brand-950">Before we start</h3>
      <p className="mt-2 text-ink-soft">Please read and accept the following:</p>
      <ul className="mt-5 space-y-3">
        {[
          ['The result is not a diagnosis.', "It's only for your information and not a qualified medical opinion."],
          ['Do not use it in an emergency.', "Call your local emergency number right away when there's a health emergency."],
          ['Your data is safe.', "The information you give won't be shared or used to identify you."],
        ].map(([title, text]) => (
          <li key={title} className="rounded-2xl bg-mint p-4 text-[15px] leading-relaxed text-ink-soft">
            <strong className="text-brand-950">{title}</strong> {text}
          </li>
        ))}
      </ul>
      <div className="mt-6 space-y-3">
        {checkbox(
          termsAccepted.termsOfService,
          (v) => setTermsAccepted((prev) => ({ ...prev, termsOfService: v })),
          <>
            I have read and accept the{' '}
            <button type="button" onClick={openModal} className="font-semibold text-brand-700 underline">
              Terms of Service
            </button>
          </>
        )}
        {checkbox(
          termsAccepted.privacyPolicy,
          (v) => setTermsAccepted((prev) => ({ ...prev, privacyPolicy: v })),
          'I agree for my health information to be used for the interview.'
        )}
      </div>
      <TermsOfService isOpen={isModalOpen} onClose={closeModal} />
    </div>,

    // 2 — Sex
    <div key="sex">
      <BotBubble>What is your biological sex?</BotBubble>
      <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label="Biological sex">
        {[
          { value: 'male', label: 'Male', icon: IoIosMale },
          { value: 'female', label: 'Female', icon: IoIosFemale },
        ].map((o) => {
          const active = sex === o.value;
          return (
            <button
              key={o.value}
              type="button"
              onClick={() => setSex(o.value)}
              aria-pressed={active}
              className={`flex aspect-square flex-col items-center justify-center gap-3 rounded-[1.75rem] ring-2 transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] ${
                active ? 'bg-brand-600 text-white ring-brand-600' : 'bg-mint text-brand-950 ring-transparent hover:ring-brand-200'
              }`}
            >
              <o.icon aria-hidden className="text-5xl" />
              <span className="text-lg font-semibold">{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>,

    // 3 — Age
    <div key="age">
      <BotBubble>How old are you?</BotBubble>
      <div className="mt-6">
        <label htmlFor="bot-age" className={field.label}>
          Your age
        </label>
        <input
          id="bot-age"
          type="number"
          inputMode="numeric"
          min={18}
          max={120}
          placeholder="e.g. 34"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleNext()}
          aria-describedby="bot-age-help"
          aria-invalid={age !== '' && !ageOk}
          className={`${field.input} text-lg`}
        />
        <p id="bot-age-help" className={age !== '' && !ageOk ? field.error : field.help}>
          {age !== '' && !ageOk ? 'Please enter an age between 18 and 120.' : 'This tool is for adults aged 18 to 120.'}
        </p>
      </div>
    </div>,

    // 4 — Symptoms
    <div key="symptoms">
      <BotBubble>How are you feeling today? Describe your symptoms in your own words.</BotBubble>
      <div className="mt-6">
        <label htmlFor="bot-symptoms" className="sr-only">
          Describe your symptoms
        </label>
        <div className="rounded-3xl bg-mint p-2 ring-1 ring-brand-100 focus-within:ring-2 focus-within:ring-brand-500">
          <textarea
            id="bot-symptoms"
            rows={4}
            value={symptoms}
            onChange={(e) => setSymptoms(e.target.value)}
            placeholder="e.g. I've had a headache and a mild fever since yesterday"
            className="w-full resize-none bg-transparent px-3 py-2 text-ink placeholder:text-ink-soft/70 focus:outline-none"
          />
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleNext}
              disabled={!symptoms.trim()}
              aria-label="Send symptoms"
              className="grid h-11 w-11 place-items-center rounded-full bg-brand-600 text-white transition-[transform,background-color] duration-150 ease-out hover:bg-brand-700 active:scale-[0.95] disabled:opacity-40"
            >
              <FiSend aria-hidden />
            </button>
          </div>
        </div>
        <p className="mt-5 text-[14px] text-ink-soft">Or tap to add:</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {symptomIdeas.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSymptoms((prev) => (prev.trim() ? `${prev.trim()}, ${s.toLowerCase()}` : s))}
              className="h-10 rounded-full bg-white px-4 text-[14px] font-medium text-brand-800 ring-1 ring-brand-100 transition-colors hover:bg-brand-50"
            >
              + {s}
            </button>
          ))}
        </div>
      </div>
    </div>,

    // 5 — Interview
    <div key="interview" className="space-y-4">
      <UserBubble>{symptoms}</UserBubble>
      {/* The current question is drawn below with its answer buttons, so leave it out of the transcript. */}
      {(question && !loading && chatHistory[chatHistory.length - 1]?.startsWith('Bot: ') ? chatHistory.slice(0, -1) : chatHistory).map((line, i) =>
        line.startsWith('You: ') ? (
          <UserBubble key={i}>{line.replace(/^You: .* - /, '')}</UserBubble>
        ) : (
          <BotBubble key={i}>{line.replace('Bot: ', '')}</BotBubble>
        )
      )}
      {question && !loading && (
        <>
          <BotBubble>{question.text}</BotBubble>
          <div className="space-y-3 pl-10">
            {question.items.map((item) => (
              <div key={item.id} className="rounded-2xl bg-white p-4 ring-1 ring-brand-100">
                {question.items.length > 1 && <p className="mb-3 font-semibold text-brand-950">{item.name}</p>}
                <div className="flex flex-wrap gap-2">
                  {item.choices.map((choice) => (
                    <button
                      key={choice.id}
                      type="button"
                      onClick={() => handleAnswer(item.id, choice.id)}
                      className="h-11 rounded-full bg-mint px-5 text-[15px] font-semibold text-brand-800 transition-[transform,background-color] duration-150 ease-out hover:bg-brand-600 hover:text-white active:scale-[0.97]"
                    >
                      {choice.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </>
      )}
      {loading && <Typing />}
      {!loading && !question && (
        <>
          <BotBubble>Sorry — I couldn&apos;t check your symptoms just now. Please try again in a moment.</BotBubble>
          <div className="flex flex-wrap gap-2 pl-10">
            <button type="button" onClick={startDiagnosis} className={btn.primary}>
              <FiRotateCcw aria-hidden /> Try again
            </button>
            <button type="button" onClick={() => setStep(4)} className={btn.outline}>
              Edit symptoms
            </button>
          </div>
        </>
      )}
    </div>,

    // 6 — Result
    <div key="result">
      <div className="rounded-[2rem] bg-mint p-6">
        <span className="eyebrow bg-white">Your result</span>
        <p className="mt-4 font-display text-2xl font-bold leading-snug text-brand-950">{diagnosis}</p>
      </div>
      <div className="mt-4 flex gap-3 rounded-2xl bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-900 ring-1 ring-amber-200">
        <FiAlertTriangle aria-hidden className="mt-0.5 shrink-0 text-lg text-amber-600" />
        <p>
          This is not a substitute for professional medical advice. Please consult a healthcare provider for an accurate
          diagnosis and appropriate treatment.
        </p>
      </div>
      <div className="mt-6 grid gap-3">
        <NextLink href="/contact" onClick={onClose} className={`${btn.primary} h-14 text-[16px]`}>
          <FiPhoneCall aria-hidden /> Talk to a pharmacist
        </NextLink>
        <NextLink href="/shop" onClick={onClose} className={`${btn.outline} h-14 text-[16px]`}>
          Browse the pharmacy
        </NextLink>
        <button type="button" onClick={restart} className="flex h-11 items-center justify-center gap-2 text-[15px] font-semibold text-brand-700">
          <FiRotateCcw aria-hidden /> Start a new check
        </button>
      </div>
    </div>,
  ];

  const totalSteps = pages.length;
  const progressPercentage = ((step + 1) / totalSteps) * 100;
  const showNav = step <= 3;

  return (
    <>
      {showLaunchers && (
        <button
          ref={btnRef}
          onClick={onOpen}
          aria-label="Open health assistant"
          className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-brand-600 text-2xl text-white shadow-float"
        >
          <HiOutlineChatBubbleLeftRight aria-hidden />
        </button>
      )}
      <Drawer size="md" isOpen={isOpen} placement="right" onClose={onClose} finalFocusRef={btnRef}>
        <DrawerOverlay bg="rgba(5,35,26,0.45)" />
        <DrawerContent>
          <div className="flex h-full flex-col bg-white">
            {/* Header */}
            <div className="bg-brand-900 px-5 pb-5 pt-[calc(1.25rem+env(safe-area-inset-top))] text-white sm:px-6">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white">
                  <LogoMark className="h-6 w-6" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-display text-lg font-bold leading-tight">AI health assistant</p>
                  <p className="text-[13px] text-white/70">
                    Step {step + 1} of {totalSteps} · {stepTitles[step]}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close assistant"
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-xl text-white/85 transition-colors hover:bg-white/10"
                >
                  <FiX aria-hidden />
                </button>
              </div>
              <div
                className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/15"
                role="progressbar"
                aria-valuenow={Math.round(progressPercentage)}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label="Assessment progress"
              >
                <div className="h-full rounded-full bg-lime transition-[width] duration-300 ease-out" style={{ width: `${progressPercentage}%` }} />
              </div>
            </div>

            {/* Body */}
            <div ref={bodyRef} className="flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-6" aria-live="polite">
              {pages[step]}
            </div>

            {/* Footer */}
            <div className="border-t border-brand-100 px-5 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-4 sm:px-6">
              {showNav && (
                <div className="flex gap-3">
                  {step > 0 && (
                    <button type="button" onClick={handleBack} className={`${btn.outline} flex-1`}>
                      <FiArrowLeft aria-hidden /> Back
                    </button>
                  )}
                  <button type="button" onClick={handleNext} disabled={!canContinue} className={`${btn.primary} flex-[2]`}>
                    {step === 0 ? 'Start' : 'Continue'} <FiArrowRight aria-hidden />
                  </button>
                </div>
              )}
              {step === 4 && (
                <button type="button" onClick={handleBack} className="flex h-11 items-center gap-2 text-[15px] font-semibold text-brand-700">
                  <FiArrowLeft aria-hidden /> Back
                </button>
              )}
              <p className="mt-3 text-center text-[12px] text-ink-soft">
                Powered by{' '}
                <a href="https://infermedica.com/" target="_blank" rel="noreferrer" className="underline">
                  Infermedica
                </a>
              </p>
            </div>
          </div>
        </DrawerContent>
      </Drawer>
    </>
  );
};

export default Chatbot;
