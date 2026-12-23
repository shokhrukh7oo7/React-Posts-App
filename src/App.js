import { Routes, Route } from "react-router-dom";
import { Main, Login, Register, Navbar } from "./pages";

import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { supabase } from "./lib/supabaseClient";
import { setAuthSession } from "./slice/auth";

const App = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      dispatch(setAuthSession({ session: data.session }));
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      dispatch(setAuthSession({ session }));
    });

    return () => subscription.unsubscribe();
  }, [dispatch]);

  return (
    <div className="container">
      <Navbar />

      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
};

export default App;
