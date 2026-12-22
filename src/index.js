import { SnackbarProvider } from "notistack";
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./index.css";
import { Championship } from "./pages/championship";
import Home from "./pages/home";
import Login from "./pages/login";
import reportWebVitals from "./reportWebVitals";
import { initializeApp } from "firebase/app";
import { Game } from "./pages/game";
import Coach from "./pages/coach";
import CoachChampionship from "./pages/coach/championship";
import Player from "./pages/player";
import { TableGame } from "./pages/tableGame";
import RecoverPassword from "./pages/recoverPassword";
import Sign from "./pages/sign";
import { QueryClient, QueryClientProvider } from "react-query";
import InviteTeam from "./pages/inviteTeam";
import PlayerEdit from "./pages/player/edit";
import CoachEdit from "./pages/coach/edit";
import { ForbiddenListener, RequireRole } from "./components/requireRole";
const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY,
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID,
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGE_SENDER_ID,
  appId: process.env.REACT_APP_FIREBASE_APP_ID,
  measurementId: process.env.REACT_APP_FIREBASE_MEASUREMENT_ID,
};

const app = initializeApp(firebaseConfig);
const queryClient = new QueryClient()
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <SnackbarProvider>
        <Router>
          <ForbiddenListener />
          <Routes>
            <Route exact path="/" element={<Login />} />
            <Route exact path="/admin" element={<RequireRole roles={["admin"]}><Home /></RequireRole>} />
            <Route exact path="/championship" element={<RequireRole roles={["admin"]}><Championship /></RequireRole>} />
            <Route exact path="/game" element={<RequireRole roles={["admin"]}><Game /></RequireRole>} />
            <Route exact path="/player" element={<RequireRole roles={["player"]}><Player /></RequireRole>} />
            <Route exact path="/player/edit" element={<RequireRole roles={["player"]}><PlayerEdit /></RequireRole>} />
            <Route exact path="/coach" element={<RequireRole roles={["coach"]}><Coach /></RequireRole>} />
            <Route exact path="/coach/championship" element={<RequireRole roles={["coach"]}><CoachChampionship /></RequireRole>} />
            <Route exact path="/coach/edit" element={<RequireRole roles={["coach"]}><CoachEdit /></RequireRole>} />
            <Route exact path="/table-game" element={<RequireRole roles={["admin"]}><TableGame /></RequireRole>} />
            <Route exact path="/recover-password" element={<RecoverPassword />} />
            <Route exact path="/invite-team" element={<InviteTeam />} />
            <Route exact path="/sign" element={<Sign />} />
          </Routes>
        </Router>
      </SnackbarProvider>
    </QueryClientProvider>
  </React.StrictMode>
);

reportWebVitals();
