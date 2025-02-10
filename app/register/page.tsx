import { RegisterForm } from "../register/form";

const LoginPage = () => {
  return (
    <div className="flex items-center justify-center h-screen bg-[#F2F2F2]">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h1 className="text-4xl font-bold text-[#F2B705] text-center mb-4">Milo</h1>
        <p className="text-center text-gray-700 mb-6">Sign in to continue</p>
        <form className="space-y-4">
          <div>
            <label className="block text-gray-700">Email</label>
            <input
              type="email"
              placeholder="joedoe@example.com"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F2C641]"
            />
          </div>
          <div>
            <label className="block text-gray-700">Password</label>
            <input
              type="password"
              placeholder="********"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F2C641]"
            />
          </div>
          <button
            type="submit"
            className="w-full bg-black text-[#F2B705] py-2 rounded-lg font-semibold hover:bg-gray-900"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
