import React from "react";
import { Container } from "react-bootstrap";

// The frosted-glass panel that holds the content of the quiz, match and chart pages.
// It matches the NavBar, and the sakura background shows through it.
const PageContainer: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <Container
      className="d-flex align-items-center justify-content-center flex-column rounded-4 my-4 p-2 p-sm-4"
      style={{
        background: "rgba(255, 255, 255, 0.75)",
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
        border: "1px solid rgba(255, 255, 255, 0.6)",
      }}
    >
      {children}
    </Container>
  );
};

export default PageContainer;
