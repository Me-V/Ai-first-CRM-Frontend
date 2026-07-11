export default function Navbar() {
  return (
    <header className="bg-blue-600 shadow-lg">
      <div className="max-w-7xl mx-auto px-8 py-5 flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-white">
            AI First CRM
          </h1>

          <p className="text-blue-100">
            Healthcare Professional Interaction Module
          </p>
        </div>

        <div className="text-white text-right">
          <p className="font-semibold">
            AI CRM Assistant
          </p>

          <p className="text-sm text-blue-100">
            Powered by LangGraph + Groq
          </p>
        </div>
      </div>
    </header>
  );
}