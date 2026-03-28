export function AIAvatar() {
  return (
    <div className="flex items-center gap-4">

      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center animate-pulse">

        🤖

      </div>

      <div>
        <p className="text-white font-semibold">AI Interviewer</p>
        <p className="text-xs text-gray-400">Powered by VoxPrep AI</p>
      </div>

    </div>
  );
}