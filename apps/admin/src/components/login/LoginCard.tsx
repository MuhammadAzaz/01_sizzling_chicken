import LoginForm from "./LoginForm";

export default function LoginCard() {
  return (
    <div className="max-w-md w-full bg-white shadow-md rounded-lg p-6">
      <h2 className="text-2xl font-bold text-center mb-6">Admin Login</h2>
      <LoginForm />
    </div>
  );
}