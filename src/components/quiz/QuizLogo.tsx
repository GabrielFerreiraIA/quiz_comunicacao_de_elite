const LOGO_URL =
  'https://res.cloudinary.com/duzntztaw/image/upload/v1779186432/Logo_Quiz_fovsev.webp';

export function QuizLogo() {
  return (
    <div className="flex items-center justify-center mb-4 mt-1">
      <img
        src={LOGO_URL}
        alt="Quiz Comunicação De Elite"
        className="w-28 h-auto"
      />
    </div>
  );
}
