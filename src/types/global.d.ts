declare global {
  interface Window {
    /**
     * Google Analytics, present only when NEXT_PUBLIC_GA_MEASUREMENT_ID is
     * set. Every call site checks for it first.
     *
     * The JivoChat globals that used to be declared here went with the
     * widget: the site answers its own enquiries now.
     */
    gtag?: (...args: unknown[]) => void;
  }
}

export {};
