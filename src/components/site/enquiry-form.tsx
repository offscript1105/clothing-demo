import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { Controller, useForm, type Control } from "react-hook-form";
import { Magnetic } from "@/components/motion/magnetic";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { PRODUCTS, sizesFor } from "@/data/products";
import { enquirySchema, type EnquiryInput } from "@/lib/enquiry-schema";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

const OTHER = "Something else";
const field =
  "peer w-full rounded-none border-0 border-b border-input bg-transparent px-0 text-base text-foreground shadow-none outline-hidden transition-colors duration-300 hover:border-foreground/60 focus:border-primary aria-invalid:border-destructive";
const floating =
  "pointer-events-none absolute left-0 origin-left transition-all duration-400 ease-lux";
const floated = "top-0 text-sm text-primary";
const resting = "top-7 text-base text-muted-foreground";

function Field({
  name,
  error,
  children,
  className,
}: {
  name: string;
  error: string | undefined;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="relative pt-4">{children}</div>
      <p
        id={`${name}-error`}
        role={error ? "alert" : undefined}
        className="min-h-6 pt-1.5 text-sm text-destructive"
      >
        {error}
      </p>
    </div>
  );
}

function FloatingSelect({
  control,
  name,
  label,
  options,
  error,
}: {
  control: Control<EnquiryInput>;
  name: "product" | "size";
  label: string;
  options: string[];
  error: string | undefined;
}) {
  const [open, setOpen] = useState(false);
  return (
    <Field name={name} error={error}>
      <Controller
        control={control}
        name={name}
        render={({ field: f }) => (
          <>
            <Select
              value={f.value}
              onValueChange={(v) => {
                // Radix reports an empty value when the form resets; that is not a choice.
                if (v) f.onChange(v);
              }}
              open={open}
              onOpenChange={setOpen}
            >
              <SelectTrigger
                ref={f.ref}
                aria-label={label}
                aria-invalid={!!error}
                aria-describedby={`${name}-error`}
                className={cn(field, "h-14 focus:ring-0")}
              >
                <SelectValue />
              </SelectTrigger>
              <SelectContent data-lenis-prevent className="max-h-72 rounded-sm">
                {options.map((o) => (
                  <SelectItem key={o} value={o} className="py-2.5">
                    {o}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <span aria-hidden className={cn(floating, f.value || open ? floated : resting)}>
              {label}
            </span>
          </>
        )}
      />
    </Field>
  );
}

function SuccessToast({ show }: { show: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div
      role="status"
      className="pointer-events-none fixed inset-x-4 top-24 z-70 flex justify-center"
    >
      <AnimatePresence>
        {show && (
          <motion.div
            initial={{ opacity: 0, y: -70, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            className="relative flex items-center gap-5 overflow-hidden bg-primary py-5 pr-8 pl-6 text-primary-foreground shadow-deep"
          >
            <svg
              viewBox="0 0 48 48"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.5}
              className="size-12 shrink-0"
              aria-hidden
            >
              <motion.circle
                cx="24"
                cy="24"
                r="21"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.7, delay: 0.15 }}
              />
              <motion.path
                d="M14 25 L21 32 L35 17"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.7 }}
              />
            </svg>
            <p>
              <span className="font-display block text-2xl leading-tight font-medium">
                Enquiry Sent!
              </span>{" "}
              We will call you back.
            </p>
            <motion.span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1 origin-left bg-primary-foreground"
              initial={{ scaleX: 1 }}
              animate={{ scaleX: 0 }}
              transition={{ duration: 6, ease: "linear" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>,
    document.body,
  );
}

export function EnquiryForm({ initialProduct }: { initialProduct?: string }) {
  const known = PRODUCTS.some((p) => p.name === initialProduct);
  const send = useServerFn(submitEnquiry);
  const [sent, setSent] = useState(false);
  const {
    register,
    control,
    handleSubmit,
    watch,
    reset,
    getValues,
    setValue,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      product: known ? (initialProduct ?? "") : "",
      size: "",
      message: "",
      website: "",
    },
  });
  const save = useMutation({
    mutationFn: send,
    onSuccess: ({ ok }) => {
      if (!ok) return;
      reset();
      setSent(true);
    },
  });

  useEffect(() => {
    if (!sent) return;
    const id = setTimeout(() => setSent(false), 6000);
    return () => clearTimeout(id);
  }, [sent]);

  const product = watch("product");
  const sizes = [...sizesFor(PRODUCTS.find((p) => p.name === product)?.category), "Not sure"];
  useEffect(() => {
    if (getValues("size") && !sizes.includes(getValues("size"))) setValue("size", "");
  });

  const failed = save.isError || save.data?.ok === false;
  const input = (name: "name" | "phone" | "email" | "message", label: string) => ({
    props: {
      id: name,
      placeholder: " ",
      "aria-invalid": !!errors[name],
      "aria-describedby": `${name}-error`,
      ...register(name),
    },
    label: (
      <label
        htmlFor={name}
        className={cn(
          floating,
          floated,
          "peer-placeholder-shown:top-7 peer-placeholder-shown:text-base peer-placeholder-shown:text-muted-foreground peer-focus:top-0 peer-focus:text-sm peer-focus:text-primary",
        )}
      >
        {label}
      </label>
    ),
  });
  const name = input("name", "Name");
  const phone = input("phone", "Phone Number");
  const email = input("email", "Email");
  const message = input("message", "Message");

  return (
    <>
      <form
        onSubmit={(e) => void handleSubmit((data) => save.mutate({ data }))(e)}
        noValidate
        className="grid gap-x-10 gap-y-3 sm:grid-cols-2"
      >
        <Field name="name" error={errors.name?.message}>
          <input {...name.props} type="text" autoComplete="name" className={cn(field, "h-14")} />
          {name.label}
        </Field>
        <Field name="phone" error={errors.phone?.message}>
          <input {...phone.props} type="tel" autoComplete="tel" className={cn(field, "h-14")} />
          {phone.label}
        </Field>
        <Field name="email" error={errors.email?.message} className="sm:col-span-2">
          <input {...email.props} type="email" autoComplete="email" className={cn(field, "h-14")} />
          {email.label}
        </Field>
        <FloatingSelect
          control={control}
          name="product"
          label="Product Interested In"
          options={[...PRODUCTS.map((p) => p.name), OTHER]}
          error={errors.product?.message}
        />
        <FloatingSelect
          control={control}
          name="size"
          label="Size"
          options={sizes}
          error={errors.size?.message}
        />
        <Field name="message" error={errors.message?.message} className="sm:col-span-2">
          <textarea
            {...message.props}
            rows={4}
            className={cn(field, "block resize-none pt-4 pb-3")}
          />
          {message.label}
        </Field>
        <input
          {...register("website")}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
        />
        <div className="sm:col-span-2">
          <Magnetic className="w-full sm:w-auto">
            <Button
              type="submit"
              variant="gold"
              size="xl"
              disabled={save.isPending}
              className="w-full sm:min-w-64"
            >
              {save.isPending ? "Sending" : "Send Enquiry"}
            </Button>
          </Magnetic>
          {failed && (
            <p role="alert" className="mt-4 text-destructive">
              Your enquiry did not go through. Please try again, or call {SITE.phoneDisplay}.
            </p>
          )}
        </div>
      </form>
      <SuccessToast show={sent} />
    </>
  );
}
