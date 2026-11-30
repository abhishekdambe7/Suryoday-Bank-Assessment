function ErrorMessage({ children }) {
  if (!children) {
    return null;
  }

  return (
    <p
      className="rounded-xl bg-red-50 px-3.5 py-3 text-[13px] text-red-800 dark:bg-red-950/60 dark:text-red-200"
      role="alert"
    >
      {children}
    </p>
  );
}

export default ErrorMessage;
