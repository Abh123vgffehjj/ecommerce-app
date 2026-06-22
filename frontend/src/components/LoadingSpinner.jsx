const LoadingSpinner = ({ size = 32, fullScreen = false, label = 'Loading...' }) => {
  const spinner = (
    <div className="flex flex-col items-center justify-center gap-3 py-10 text-slate-500 dark:text-slate-400">
      <div
        className="animate-spin rounded-full border-4 border-slate-200 border-t-brand-600 dark:border-slate-700"
        style={{ width: size, height: size }}
      />
      <span className="text-sm">{label}</span>
    </div>
  );

  if (fullScreen) {
    return <div className="grid min-h-[60vh] place-items-center">{spinner}</div>;
  }
  return spinner;
};

export default LoadingSpinner;
