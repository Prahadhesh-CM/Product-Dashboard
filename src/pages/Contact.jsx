import React, { useRef, useEffect } from "react";

const Contact = () => {
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current.focus();
  }, []);

  return (
    <div className="page">
      <h2>Contact Us</h2>
      <form>
        <input ref={inputRef} type="text" placeholder="Enter your message" />
        <button type="submit">Send</button>
      </form>
    </div>
  );
};

export default Contact;
