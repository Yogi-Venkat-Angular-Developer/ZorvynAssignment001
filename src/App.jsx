import { useStore } from "./store/useStore";
import Login from "./pages/Login";
import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";

const App = () => {
  const { isLoggedIn, user } = useStore();

  if (!isLoggedIn) return <Login />;
  if (!user) return <Onboarding />;

  return <Dashboard />;
};

export default App;