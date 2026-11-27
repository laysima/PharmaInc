import { Modal, ModalOverlay, ModalContent, ModalCloseButton } from "@chakra-ui/react";
import NextLink from "next/link";
import { FiLock } from "react-icons/fi";
import { btn } from "./ui/kit";

interface SignInModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** Shown when a logged-out visitor tries to add to cart. */
const IdModal = ({ isOpen, onClose }: SignInModalProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} isCentered>
      <ModalOverlay bg="rgba(5,35,26,0.45)" />
      <ModalContent mx={4} borderRadius="2rem" overflow="hidden">
        <ModalCloseButton top={4} right={4} />
        <div className="p-8 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-lime text-2xl text-brand-950">
            <FiLock aria-hidden />
          </span>
          <h2 className="mt-5 font-display text-2xl font-bold text-brand-950">Log in to continue</h2>
          <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">
            You need an account to add medicines to your cart, so our pharmacists can check your order.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-2">
            <NextLink href="/login" className={btn.primary} onClick={onClose}>
              Log in
            </NextLink>
            <NextLink href="/signup" className={btn.outline} onClick={onClose}>
              Create account
            </NextLink>
          </div>
        </div>
      </ModalContent>
    </Modal>
  );
};

export default IdModal;
