// 1. Import the component from its folder
import Navbar from './components/navbar'; 

function App() {
  return (
    <div>
      {/* 2. Place the tag inside the JSX */}
      <Navbar /> 

      {/* 3. Your page content goes below the Navbar */}
      <main className="pt-20"> 
        <h1 className="text-black">Welcome to the HRIS</h1>
      </main>
    </div>
  );
}

export default App;