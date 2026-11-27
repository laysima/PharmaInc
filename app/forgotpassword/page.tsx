"use client";
import React, { useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useToast, PinInput, PinInputField, HStack } from "@chakra-ui/react";
import { FiEye, FiEyeOff, FiArrowLeft } from "react-icons/fi";
import { SendOtp, VerifyOtp, ResetPassword } from "../lib/api-client";
import AuthShell from "../components/AuthShell";
import { btn, field } from "../components/ui/kit";

const steps = ["Email", "Code", "New password"];

const ForgotPassword = () => {
  const toast = useToast();
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [step, setStep] = useState(1);
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const onSubmitEmail = async () => {
    setLoading(true);
    try {
      const { success } = await SendOtp({ email });
      if (success) {
        toast({ title: "We've emailed you a code", status: "success", isClosable: true });
        setStep(2);
      }
    } catch (e: any) {
      toast({ title: e.message || "An error occurred", status: "error", isClosable: true });
    } finally {
      setLoading(false);
    }
  };

  const onSubmitOtp = async () => {
    setLoading(true);
    try {
      const { success } = await VerifyOtp({ email, code: otp });
      if (success) {
        toast({ title: "Code verified", status: "success", isClosable: true });
        setStep(3);
      }
    } catch (e: any) {
      toast({ title: e.message || "An error occurred", status: "error", isClosable: true });
    } finally {
      setLoading(false);
    }
  };

  const onSubmitNewPassword = async () => {
    if (newPassword !== confirmPassword) {
      toast({ title: "Passwords do not match", status: "error", isClosable: true });
      return;
    }
    setLoading(true);
    try {
      const { success } = await ResetPassword({ email, newPassword });
      if (success) {
        toast({ title: "Password reset successfully", status: "success", isClosable: true });
        router.push("/login");
      }
    } catch (e: any) {
      toast({ title: e.message || "An error occurred", status: "error", isClosable: true });
    } finally {
      setLoading(false);
    }
  };

  const copy = [
    { title: "Forgot your password?", subtitle: "Enter your email and we'll send you a 6-digit code." },
    { title: "Check your email", subtitle: `Enter the 6-digit code we sent to ${email || "your email"}.` },
    { title: "Set a new password", subtitle: "Choose a password with at least 6 characters." },
  ][step - 1];

  return (
    <AuthShell title={copy.title} subtitle={copy.subtitle} image="/images/man-phone-home.jpg">
      <ol className="mb-8 flex items-center gap-2" aria-label="Progress">
        {steps.map((label, i) => {
          const n = i + 1;
          const state = n < step ? "done" : n === step ? "current" : "todo";
          return (
            <li key={label} className="flex flex-1 items-center gap-2" aria-current={state === "current" ? "step" : undefined}>
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[13px] font-bold ${
                  state === "todo" ? "bg-mint text-ink-soft" : state === "current" ? "bg-brand-600 text-white" : "bg-lime text-brand-950"
                }`}
              >
                {n}
              </span>
              <span className={`hidden text-[13px] font-semibold sm:block ${state === "todo" ? "text-ink-soft" : "text-brand-950"}`}>{label}</span>
              {n < steps.length && <span aria-hidden className="h-0.5 flex-1 rounded-full bg-brand-100" />}
            </li>
          );
        })}
      </ol>

      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          if (step === 1) onSubmitEmail();
          else if (step === 2) onSubmitOtp();
          else onSubmitNewPassword();
        }}
        className="space-y-5"
      >
        {step === 1 && (
          <div>
            <label htmlFor="reset-email" className={field.label}>
              Email
            </label>
            <input
              id="reset-email"
              type="email"
              autoComplete="email"
              placeholder="you@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={field.input}
            />
          </div>
        )}

        {step === 2 && (
          <HStack gap={2} justify="space-between">
            <PinInput otp size="lg" value={otp} onChange={setOtp} onComplete={onSubmitOtp} focusBorderColor="brand.500">
              {Array.from({ length: 6 }).map((_, i) => (
                <PinInputField key={i} bg="#EEF6F0" borderColor="#D7EFDF" borderRadius="xl" h={14} w={{ base: 11, sm: 14 }} />
              ))}
            </PinInput>
          </HStack>
        )}

        {step === 3 && (
          <>
            <div>
              <label htmlFor="new-password" className={field.label}>
                New password
              </label>
              <div className="relative">
                <input
                  id="new-password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 6 characters"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className={`${field.input} pr-14`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-brand-50"
                >
                  {showPassword ? <FiEyeOff aria-hidden /> : <FiEye aria-hidden />}
                </button>
              </div>
            </div>
            <div>
              <label htmlFor="confirm-password" className={field.label}>
                Confirm new password
              </label>
              <input
                id="confirm-password"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className={field.input}
              />
            </div>
          </>
        )}

        <button type="submit" disabled={loading} className={`${btn.primary} h-14 w-full text-[16px]`}>
          {loading && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {step === 1 ? (loading ? "Sending…" : "Send code") : step === 2 ? (loading ? "Checking…" : "Verify code") : loading ? "Saving…" : "Reset password"}
        </button>

        {step === 2 && (
          <button type="button" onClick={() => setStep(1)} className="flex w-full items-center justify-center gap-2 text-[15px] font-semibold text-brand-700">
            <FiArrowLeft aria-hidden /> Use a different email
          </button>
        )}
      </form>

      <p className="mt-8 text-center text-[15px] text-ink-soft">
        Remembered it?{" "}
        <NextLink href="/login" className="inline-block py-3 font-semibold text-brand-700 hover:underline">
          Back to log in
        </NextLink>
      </p>
    </AuthShell>
  );
};

export default ForgotPassword;
