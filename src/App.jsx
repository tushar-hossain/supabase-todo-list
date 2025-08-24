import { useEffect, useState } from "react";
import Auth from "./Auth";
import TodoTask from "./TodoTask";
import { supabase } from "./supabase.client";

function App() {
  const [session, setSession] = useState(null);

  const fetchSession = async () => {
    const currentSession = await supabase.auth.getSession();
    setSession(currentSession.data.session);
  };

  useEffect(() => {
    fetchSession();

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setSession(session);
      }
    );

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  console.log(session);

  return (
    <>
      <h1 className="text-2xl font-bold mb-10">Todo Taks CRUD</h1>
      <Auth />
      {session && (
        <>
          <button
            className="mb-3 bg-blue-300 px-3 py-2 rounded-md hover:text-white cursor-pointer"
            onClick={async () => {
              await supabase.auth.signOut();
            }}
          >
            Sign Out
          </button>

          <TodoTask />
        </>
      )}
    </>
  );
}

export default App;
