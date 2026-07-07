import { createContext, useContext, useMemo, useState } from "react";

const defaultDetails = {
  name: "",
  registerNumber: "",
  department: "",
  email: "",
  phone: "",
};

const LetterContext = createContext(null);

export function LetterProvider({ children }) {
  const [details, setDetails] = useState(defaultDetails);
  const [letter, setLetter] = useState("");
  const [submission, setSubmission] = useState(null);

  const resetAll = () => {
    setDetails(defaultDetails);
    setLetter("");
    setSubmission(null);
  };

  const value = useMemo(
    () => ({ details, setDetails, letter, setLetter, submission, setSubmission, resetAll }),
    [details, letter, submission]
  );

  return <LetterContext.Provider value={value}>{children}</LetterContext.Provider>;
}

export function useLetterContext() {
  const context = useContext(LetterContext);
  if (!context) {
    throw new Error("useLetterContext must be used inside LetterProvider");
  }
  return context;
}
