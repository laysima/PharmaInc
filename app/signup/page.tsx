"use client";
import { useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@chakra-ui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { SignupSchema, SignupType } from "@/app/lib/schemas";
import { SignInUser } from "@/app/lib/api-client";
import AuthShell from "@/app/components/AuthShell";
import { btn, field } from "@/app/components/ui/kit";

type FieldName = keyof SignupType;

const fields: { name: FieldName; label: string; type: string; autoComplete: string; placeholder: string }[] = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name", placeholder: "Ama Mensah" },
  { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "you@email.com" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password", placeholder: "At least 6 characters" },
  { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password", placeholder: "Repeat your password" },
];

const Signup = () => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const toast = useToast();

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupType>({ resolver: zodResolver(SignupSchema) });

  const onSubmit = async (payload: SignupType) => {
    setLoading(true);
    try {
      await SignInUser(payload).then(() => {
        router.push("/login");
      });
      toast({ title: "Account created — please log in", status: "success", isClosable: true });
    } catch (e: any) {
      toast({ title: e.message, status: "error", isClosable: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell
      title="Create your account"
      subtitle="Join PharmaInc to order medicines and get same-day delivery."
      image="/images/family-counter.jpg"
    >
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        {fields.map((fd) => {
          const isPassword = fd.type === "password";
          const error = errors[fd.name];
          return (
            <div key={fd.name}>
              <label htmlFor={fd.name} className={field.label}>
                {fd.label}
              </label>
              <div className="relative">
                <Controller
                  control={control}
                  name={fd.name}
                  render={({ field: f }) => (
                    <input
                      id={fd.name}
                      type={isPassword && show ? "text" : fd.type}
                      autoComplete={fd.autoComplete}
                      placeholder={fd.placeholder}
                      aria-invalid={!!error}
                      aria-describedby={error ? `${fd.name}-error` : undefined}
                      value={f.value ?? ""}
                      onChange={(e) => f.onChange(e.target.value)}
                      onBlur={f.onBlur}
                      className={`${field.input} ${isPassword ? "pr-14" : ""}`}
                    />
                  )}
                />
                {isPassword && (
                  <button
                    type="button"
                    onClick={() => setShow((s) => !s)}
                    aria-label={show ? "Hide passwords" : "Show passwords"}
                    className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-brand-50"
                  >
                    {show ? <FiEyeOff aria-hidden /> : <FiEye aria-hidden />}
                  </button>
                )}
              </div>
              {error && (
                <p id={`${fd.name}-error`} role="alert" className={field.error}>
                  {error.message}
                </p>
              )}
            </div>
          );
        })}

        <button type="submit" disabled={loading} className={`${btn.primary} h-14 w-full text-[16px]`}>
          {loading && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-8 text-center text-[15px] text-ink-soft">
        Already have an account?{" "}
        <NextLink href="/login" className="inline-block py-3 font-semibold text-brand-700 hover:underline">
          Log in
        </NextLink>
      </p>
    </AuthShell>
  );
};

export default Signup;
