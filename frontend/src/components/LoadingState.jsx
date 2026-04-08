function LoadingState({ text = "Loading..." }) {
  return (
    <div className="flex items-center justify-center rounded-2xl border border-slate-200 bg-white p-8 text-slate-600">
      {text}
    </div>
  );
}

export default LoadingState;
