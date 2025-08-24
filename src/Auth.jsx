import React, { useState } from "react";
import { supabase } from "./supabase.client";

const Auth = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handelFormSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;
    const userInfo = { email, password };

    console.log(userInfo);

    if (isLoggedIn) {
      const { error: signError } = await supabase.auth.signUp(userInfo);
      if (signError) {
        console.log("error signUp: ", signError.message);
        return;
      }
    } else {
      const { error: signInPassword } = await supabase.auth.signInWithPassword(
        userInfo
      );
      if (signInPassword) {
        console.log("error signIn with password: ", signInPassword.message);
        return;
      }
    }

    // login authentication supabase
    // if (signIn) {
    //   const { error } = await supabase.auth.signUp(userInfo);
    //   if (error) {
    //     console.log("error signUp: ", error.message);
    //   }
    // } else {
    //   const { error } = await supabase.auth.signInWithPassword(userInfo);
    //   if (error) {
    //     console.log("error signIn with password: ", error.message);
    //   }
    // }
  };

  return (
    <div className="bg-blue-200 space-y-2 mb-10 p-4 rounded-lg w-fit flex items-center justify-center flex-col mx-auto">
      <form onSubmit={handelFormSubmit}>
        <div>
          <label htmlFor="email">Email: </label>
          <input
            className="input w-full border rounded-lg p-3"
            type="email"
            name="email"
            placeholder="Email"
          />
        </div>
        {/* password */}
        <div>
          <label htmlFor="password">Password: </label>
          <input
            className="input w-full border rounded-lg p-3"
            type="password"
            name="password"
            placeholder="Password"
          />
        </div>

        <input
          className="w-full bg-blue-500 p-2 rounded-lg hover:bg-blue-400 cursor-pointer mt-2 hover:text-white"
          type="submit"
          value={"SignIn"}
        />
      </form>

      <button
        onClick={() => {
          setIsLoggedIn(!isLoggedIn);
        }}
        style={{ padding: "0.5rem 1rem" }}
      >
        {isLoggedIn ? "Sign Out" : "Sign In"}
      </button>
    </div>
  );
};

export default Auth;
