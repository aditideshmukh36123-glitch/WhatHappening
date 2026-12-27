interface FooterProps {
  onOpenSubmitModal: () => void;
  onOpenContactModal: () => void;
  onOpenSignInModal: () => void;
}

export function Footer({
  onOpenSubmitModal,
  onOpenContactModal,
  onOpenSignInModal,
}: FooterProps) {
  return (
    <footer className="border-t border-[#39464C] bg-[#151F27] text-[#A4B2B6]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-5 sm:px-8 py-9 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <a href="#top" className="text-sm font-semibold tracking-[-0.02em] text-[#F1F2EC]">
            What&apos;s Happening?
          </a>
          <span className="text-xs text-[#A4B2B6]">© {new Date().getFullYear()}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 text-xs">
          <a href="#discover" className="transition-colors hover:text-[#F1F2EC]">
            Discover
          </a>
          <button
            type="button"
            onClick={onOpenSubmitModal}
            className="transition-colors hover:text-[#F1F2EC] cursor-pointer"
          >
            Submit Event
          </button>
          <button
            type="button"
            onClick={onOpenContactModal}
            className="transition-colors hover:text-[#F1F2EC] cursor-pointer"
          >
            Contact
          </button>
          <button
            type="button"
            onClick={onOpenSignInModal}
            className="transition-colors hover:text-[#F1F2EC] cursor-pointer"
          >
            Sign in
          </button>
        </nav>
      </div>
    </footer>
  );
}
