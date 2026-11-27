"use client";
import { useEffect, useState } from "react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useToast } from "@chakra-ui/react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getCookie } from "cookies-next";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { LoginSchema, LoginType } from "@/app/lib/schemas";
import { LoginUser } from "@/app/lib/api-client";
import AuthShell from "@/app/components/AuthShell";
import { btn, field } from "@/app/components/ui/kit";

const Login = () => {
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const toast = useToast();
  const router = useRouter();

  useEffect(() => {
    if (getCookie("user")) router.replace("/");
  }, [router]);

  const {
    control,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginType>({ resolver: zodResolver(LoginSchema) });

  const onSubmit = async (payload: LoginType) => {
    setLoading(true);
    try {
      const data = await LoginUser(payload);
      if (data) router.replace("/");
      toast({ title: "Welcome back!", status: "success", isClosable: true });
    } catch (e: any) {
      toast({ title: e.message, status: "error", isClosable: true });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome back" subtitle="Log in to order medicines and track your deliveries.">
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div>
          <label htmlFor="email" className={field.label}>
            Email
          </label>
          <Controller
            control={control}
            name="email"
            render={({ field: f }) => (
              <input
                id="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@email.com"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "email-error" : undefined}
                value={f.value ?? ""}
                onChange={(e) => f.onChange(e.target.value)}
                onBlur={f.onBlur}
                className={field.input}
              />
            )}
          />
          {errors.email && (
            <p id="email-error" role="alert" className={field.error}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between">
            <label htmlFor="password" className={field.label}>
              Password
            </label>
            <NextLink href="/forgotpassword" className="mb-2 text-[14px] font-semibold text-brand-700 hover:underline">
              Forgot password?
            </NextLink>
          </div>
          <div className="relative">
            <Controller
              control={control}
              name="password"
              render={({ field: f }) => (
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  autoComplete="current-password"
                  placeholder="Your password"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? "password-error" : undefined}
                  value={f.value ?? ""}
                  onChange={(e) => f.onChange(e.target.value)}
                  onBlur={f.onBlur}
                  className={`${field.input} pr-14`}
                />
              )}
            />
            <button
              type="button"
              onClick={() => setShow((s) => !s)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute right-1 top-1/2 grid h-10 w-10 -translate-y-1/2 place-items-center rounded-full text-ink-soft hover:bg-brand-50"
            >
              {show ? <FiEyeOff aria-hidden /> : <FiEye aria-hidden />}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" role="alert" className={field.error}>
              {errors.password.message}
            </p>
          )}
        </div>

        <button type="submit" disabled={loading} className={`${btn.primary} h-14 w-full text-[16px]`}>
          {loading && <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />}
          {loading ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-8 text-center text-[15px] text-ink-soft">
        New to PharmaInc?{" "}
        <NextLink href="/signup" className="inline-block py-3 font-semibold text-brand-700 hover:underline">
          Create an account
        </NextLink>
      </p>
    </AuthShell>
  );
};

export default Login;
