import TempNav from "./components/TempNav";
import HomePage from "./pages/home/HomePage";
import AppHeader from "./components/AppHeader";

function App() {
  return (
    <div className="min-h-dvh md:flex">
      <TempNav />
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader />
        <main className="flex-1 pb-20 md:pb-0">
          <HomePage />
        </main>
      </div>
    </div>
  )
}

export default App;
